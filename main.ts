import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "Production is down. (Three words. The fourth word was a scream.)";

const OUTPUT_FILE = "entry.txt";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, OUTPUT_FILE), text + "\n", "utf8");
