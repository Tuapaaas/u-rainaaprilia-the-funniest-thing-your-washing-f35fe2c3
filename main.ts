// The Funniest Thing Your Washing Machine Would Say
// make.fun bounty u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3
// Node 22, stdlib only. Writes one first-person line from the machine to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt) and validates
// the gate: 1-280 characters, not only white space, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "My display says one minute left. It has said one minute left for eleven minutes. I am not broken. I am simply the only one in this house allowed to lie about time.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

const chars = [...LINE].length;
if (chars < 1 || chars > 280 || LINE.trim().length === 0) {
  throw new Error(`entry must be 1-280 non-blank characters, got ${chars}`);
}

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, LINE, "utf8");

// The gate counts the file's own text: confirm there is no trailing
// newline and the file round-trips byte for byte.
import { readFileSync } from "node:fs";
const back = readFileSync(outFile, "utf8");
if (back !== LINE || back.endsWith("\n")) {
  throw new Error("entry.txt did not round-trip exactly");
}
console.log(`wrote ${chars} characters to ${outFile}`);
