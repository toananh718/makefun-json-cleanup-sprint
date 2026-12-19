// JSON Cleanup Sprint: writes the Node.js solution program to entry.txt.
// The solution keeps the first record per id in one Map pass, then sorts
// survivors by ascending numeric id and prints exactly the JSON array.
import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SOLUTION = `import { readFileSync } from "node:fs";

// Read the whole input: it is always a valid JSON array of objects.
const records = JSON.parse(readFileSync(0, "utf8"));

// One pass: the first record seen for each id wins; later duplicates,
// even with different fields, are dropped.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Sort survivors by ascending numeric id. Comparing with < and >
// instead of subtracting keeps the order exact for every safe-integer
// id, including large negatives, and never coerces ids to strings.
const result = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0
);

// Records were never rebuilt, so every original field is preserved.
process.stdout.write(JSON.stringify(result));
`;

// Gate check: the entry text must be 1-1000 characters.
if (SOLUTION.length < 1 || SOLUTION.length > 1000) {
  throw new Error(`solution is ${SOLUTION.length} chars, outside 1-1000`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const tmpPath = join(outDir, "entry.txt.tmp");
writeFileSync(tmpPath, SOLUTION);
renameSync(tmpPath, join(outDir, "entry.txt"));
