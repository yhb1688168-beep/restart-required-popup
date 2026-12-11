// Restart Required — The Honest Popup
// Writes the one-line entry to entry.txt in MAKEFUN_OUTPUT_DIR (or /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Restart required to install an update that changes one icon. We waited until your 40 unsaved tabs, unsaved doc, and 99% upload aligned. [Restart now] [Remind me mid-presentation]";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
