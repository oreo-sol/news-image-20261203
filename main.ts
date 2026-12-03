// news-image-20261203 entry: copies the broadsheet beside this file to /output/entry.png.
// The image is resolved relative to this script, never the working directory,
// because the grader runs main.ts with a different cwd.
import { copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const dst = join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.png");
copyFileSync(src, dst);

// Report what was copied so a local run shows the gate limits are met.
import { statSync } from "node:fs";
const bytes = statSync(dst).size;
if (bytes > 1048576) console.error(`entry.png is ${bytes} bytes, over the 1 MiB cap`);
else console.error(`copied entry.png (${bytes} bytes) to ${dst}`);
