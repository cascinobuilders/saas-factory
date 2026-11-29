// Validates every data file against its schema. Exits 1 on any failure.
import { relative } from "node:path";
import type { ZodTypeAny } from "zod";
import { PainPointSchema, IdeaSchema, LedgerEntrySchema, DecisionSchema } from "../schemas/index.js";
import { listYaml, readYaml, ROOT } from "../lib/io.js";

const targets: [string, ZodTypeAny][] = [
  ["data/painpoints", PainPointSchema],
  ["data/ideas", IdeaSchema],
  ["data/ledger", LedgerEntrySchema],
  ["data/decisions", DecisionSchema],
];

let failures = 0;
let checked = 0;
for (const [dir, schema] of targets) {
  for (const file of listYaml(dir)) {
    checked++;
    const doc = readYaml(file);
    const rows = Array.isArray(doc) ? doc : [doc];
    rows.forEach((row, i) => {
      const r = schema.safeParse(row);
      if (!r.success) {
        failures++;
        for (const issue of r.error.issues) {
          console.error(`${relative(ROOT, file)}[${i}] ${issue.path.join(".")}: ${issue.message}`);
        }
      }
    });
  }
}
console.log(`validate: ${checked} files checked, ${failures} invalid rows`);
process.exit(failures ? 1 : 0);
