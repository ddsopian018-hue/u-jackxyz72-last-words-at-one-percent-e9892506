// Last Words at One Percent — a phone battery's final line at 1%.
// Writes exactly one line of plain text to entry.txt.
// No trailing newline: the file holds the line and nothing else, so the
// gate counts exactly the line's characters (131 of the 1-200 allowed).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I warned you at 20%, begged at 10%, and you opened TikTok anyway. Tell the charger I died mid-scroll, exactly how I lived: ignored.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
