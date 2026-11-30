// Defend Your Weirdest Food Combo in One Line — program/v1 entrypoint.
// Writes one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Gate: UTF-8 text, 1 to 199 characters, not whitespace-only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Soy sauce on vanilla ice cream: the salt lands first, then the cream turns it into salted caramel that spent a year in Tokyo.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Guard the sealed gate ourselves: 1 to 199 characters, not whitespace-only.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the 1-199 character gate (${LINE.length} chars)`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
