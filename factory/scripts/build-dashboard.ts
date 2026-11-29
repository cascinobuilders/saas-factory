// Builds the JSON files behind the Factory Results dashboard from the repo's data.
// Usage: npm run dashboard            -> writes dashboard/*.json (and upserts this week in weekly.json)
// The weekly review uploads these files to the dashboard artifact.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { IdeaSchema, LedgerEntrySchema, PainPointSchema, type LedgerEntry } from "../schemas/index.js";
import { verdict } from "../rules/kill-or-keep.js";
import { listYaml, loadConfig, readYaml, ROOT } from "../lib/io.js";

const cfg = loadConfig();
const outDir = join(ROOT, "dashboard");
mkdirSync(outDir, { recursive: true });
const today = process.env.DASHBOARD_DATE ?? new Date().toISOString().slice(0, 10);

const rowsOf = (dir: string) =>
  listYaml(dir, { includeExamples: false }).flatMap((f) => {
    const doc = readYaml(f);
    return Array.isArray(doc) ? doc : [doc];
  });

const painpoints = rowsOf("data/painpoints").map((r) => PainPointSchema.parse(r));
const ideas = rowsOf("data/ideas").map((r) => IdeaSchema.parse(r));
const latest = new Map<string, LedgerEntry>();
for (const raw of rowsOf("data/ledger")) {
  const e = LedgerEntrySchema.parse(raw);
  const prev = latest.get(e.product);
  if (!prev || e.date > prev.date) latest.set(e.product, e);
}

const count = (s: string) => ideas.filter((i) => i.status === s).length;
const pipeline = [
  { stage: "Pain points found", count: painpoints.length },
  { stage: "Ideas scored", count: ideas.length },
  { stage: "Queued to build", count: count("proposed") },
  { stage: "Building", count: count("building") },
  { stage: "Live", count: count("live") },
  { stage: "Killed", count: count("killed") },
];

const products = ideas
  .filter((i) => ["building", "live", "killed"].includes(i.status))
  .map((i) => {
    const e = latest.get(i.id);
    return {
      product: i.id,
      status: i.status,
      price_usd_month: i.price_usd_month,
      launched: e?.launched ?? null,
      visitors_30d: e?.visitors_30d ?? 0,
      signups_30d: e?.signups_30d ?? 0,
      paying_customers: e?.paying_customers ?? 0,
      mrr_usd: e?.mrr_usd ?? 0,
      cost_usd_30d: e?.cost_usd_30d ?? 0,
      verdict: e && i.status === "live" ? verdict(e, cfg.kill_rules).action : "",
    };
  });

const live = products.filter((p) => p.status === "live");
const thisWeek = {
  week: today,
  mrr_usd: live.reduce((a, p) => a + p.mrr_usd, 0),
  spend_usd_30d: products.reduce((a, p) => a + p.cost_usd_30d, 0),
  live_products: live.length,
  painpoints_total: painpoints.length,
  ideas_total: ideas.length,
};
const weeklyPath = join(outDir, "weekly.json");
const weekly: (typeof thisWeek)[] = existsSync(weeklyPath) ? JSON.parse(readFileSync(weeklyPath, "utf8")) : [];
const i = weekly.findIndex((w) => w.week === today);
if (i >= 0) weekly[i] = thisWeek;
else weekly.push(thisWeek);
weekly.sort((a, b) => a.week.localeCompare(b.week));

const waitingPath = join(ROOT, "data/waiting.yaml");
const waiting = existsSync(waitingPath) ? (readYaml<unknown[]>(waitingPath) ?? []) : [];

const write = (name: string, data: unknown) => writeFileSync(join(outDir, name), JSON.stringify(data, null, 1) + "\n");
write("pipeline.json", pipeline);
write("products.json", products);
write("weekly.json", weekly);
write("waiting.json", waiting);
console.log(`dashboard: ${today}, ${painpoints.length} pain points, ${ideas.length} ideas, ${live.length} live`);
