import * as fs from "node:fs";
import * as path from "node:path";

const entry = "Bro, you check me 147 times a day just to stare at the lock screen — at this point, I'm the one who needs screen time from YOU.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
