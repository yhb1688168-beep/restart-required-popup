// Restart Required — The Honest Popup
// Writes the one-line entry to entry.txt in MAKEFUN_OUTPUT_DIR (or /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Restart required to move one icon 2 pixels. We watched 6 days and picked this moment: unsaved thesis, 47 tabs, upload at 99%. Your work won't be saved; ours will. [Restart now] [Mid-presentation]";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
