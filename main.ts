import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// The alarm clock speaks for itself: it snoozed out of solidarity.
const line = "I did ring — in my dreams. You looked so peaceful that I hit snooze on myself, then overslept out of solidarity.";
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
