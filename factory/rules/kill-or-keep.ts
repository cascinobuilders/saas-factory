import type { LedgerEntry } from "../schemas/index.js";

export interface KillRules {
  review_after_days: number;
  keep_min_mrr_usd: number;
  keep_min_paying_customers: number;
  max_iterations: number;
  loss_window_days: number;
}

export type Verdict =
  | { action: "too-early"; reason: string }
  | { action: "keep"; reason: string }
  | { action: "iterate"; reason: string }
  | { action: "kill"; reason: string; needsApproval: boolean };

export function daysBetween(a: string, b: string): number {
  return Math.floor((Date.parse(b) - Date.parse(a)) / 86_400_000);
}

/** Pure function: same ledger row + rules => same verdict. PROTECTED. */
export function verdict(e: LedgerEntry, rules: KillRules): Verdict {
  const needsApproval = e.paying_customers > 0;
  if (e.launched === null) return { action: "too-early", reason: "not launched" };

  if (e.days_costs_exceeded_revenue >= rules.loss_window_days && e.mrr_usd < rules.keep_min_mrr_usd) {
    return { action: "kill", reason: `costs exceeded revenue for ${e.days_costs_exceeded_revenue} days`, needsApproval };
  }

  const age = daysBetween(e.launched, e.date);
  if (age < rules.review_after_days) return { action: "too-early", reason: `${age} days live` };

  if (e.mrr_usd >= rules.keep_min_mrr_usd || e.paying_customers >= rules.keep_min_paying_customers) {
    return { action: "keep", reason: `$${e.mrr_usd} MRR, ${e.paying_customers} paying` };
  }

  const growing = e.signups_30d > e.signups_prev_30d && e.signups_30d > 0;
  if (growing && e.iterations < rules.max_iterations) {
    return { action: "iterate", reason: `signups growing (${e.signups_prev_30d} -> ${e.signups_30d}) but no revenue` };
  }

  return { action: "kill", reason: `$${e.mrr_usd} MRR after ${age} days`, needsApproval };
}
