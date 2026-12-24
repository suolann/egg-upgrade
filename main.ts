import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), "Fry one egg in chili crisp until the edges lace and crackle, slide it over hot rice, and let the runny yolk become the sauce \u2014 breakfast in five minutes." + "\n");
