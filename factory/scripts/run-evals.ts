// Known-good checks. Exits 1 if any fail.
// 1. Rubric check: human ratings in the golden set land in the expected band.
// 2. Agent agreement: if evals/agent-runs/latest.yaml exists (written by the Score stage
//    rating the golden summaries blind), its bands must agree with the labels >= 80%.
// 3. Kill-rule replay: every case in kill-cases.yaml gets its expected verdict.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { RatingsSchema, LedgerEntrySchema, type Ratings } from "../schemas/index.js";
import { triage } from "../scoring/rubric.js";
import { verdict } from "../rules/kill-or-keep.js";
import { loadConfig, readYaml, ROOT } from "../lib/io.js";

const cfg = loadConfig();
const bandOf = (t: string) => (t === "build-candidate" ? "build" : t);
let failed = 0;
const fail = (msg: string) => { failed++; console.error("FAIL " + msg); };

interface GoldenCase { id: string; summary: string; band: string; regulated?: boolean; ratings: Ratings }
const golden = readYaml<GoldenCase[]>(join(ROOT, "evals/scoring-golden.yaml"));
for (const c of golden) {
  const got = bandOf(triage({ ratings: RatingsSchema.parse(c.ratings), regulated: !!c.regulated }, cfg.scoring.build_threshold));
  if (got !== c.band) fail(`rubric: ${c.id} expected ${c.band}, got ${got}`);
}
console.log(`rubric: ${golden.length} golden cases checked`);

const agentPath = join(ROOT, "evals/agent-runs/latest.yaml");
if (existsSync(agentPath)) {
  const runs = readYaml<{ id: string; ratings: Ratings; regulated?: boolean }[]>(agentPath);
  let agree = 0;
  for (const r of runs) {
    const label = golden.find((g) => g.id === r.id);
    if (!label) continue;
    const got = bandOf(triage({ ratings: RatingsSchema.parse(r.ratings), regulated: !!r.regulated }, cfg.scoring.build_threshold));
    if (got === label.band) agree++;
    else console.warn(`agent disagrees on ${r.id}: label ${label.band}, agent ${got}`);
  }
  const rate = runs.length ? agree / runs.length : 0;
  console.log(`agent agreement: ${(rate * 100).toFixed(0)}% (${agree}/${runs.length})`);
  if (rate < 0.8) fail(`agent agreement below 80%`);
} else {
  console.log("agent agreement: no agent run yet (skipped)");
}

interface KillCase { name: string; expect: string; row: unknown }
const kills = readYaml<KillCase[]>(join(ROOT, "evals/kill-cases.yaml"));
for (const k of kills) {
  const v = verdict(LedgerEntrySchema.parse(k.row), cfg.kill_rules);
  if (v.action !== k.expect) fail(`kill replay: "${k.name}" expected ${k.expect}, got ${v.action} (${v.reason})`);
}
console.log(`kill replay: ${kills.length} cases checked`);

console.log(failed ? `evals: ${failed} failed` : "evals: all passed");
process.exit(failed ? 1 : 0);
