// Prints a verdict for the latest ledger row of each product.
import { LedgerEntrySchema, type LedgerEntry } from "../schemas/index.js";
import { verdict } from "../rules/kill-or-keep.js";
import { listYaml, loadConfig, readYaml } from "../lib/io.js";

const cfg = loadConfig();
const latest = new Map<string, LedgerEntry>();
for (const file of listYaml("data/ledger", { includeExamples: false })) {
  const doc = readYaml(file);
  for (const raw of Array.isArray(doc) ? doc : [doc]) {
    const e = LedgerEntrySchema.parse(raw);
    const prev = latest.get(e.product);
    if (!prev || e.date > prev.date) latest.set(e.product, e);
  }
}
const out = [...latest.values()].map((e) => ({ product: e.product, ...verdict(e, cfg.kill_rules) }));
console.log(JSON.stringify(out, null, 2));
