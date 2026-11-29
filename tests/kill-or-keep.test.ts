import { describe, expect, it } from "vitest";
import { verdict, type KillRules } from "../factory/rules/kill-or-keep.js";
import type { LedgerEntry } from "../factory/schemas/index.js";

const rules: KillRules = { review_after_days: 30, keep_min_mrr_usd: 50, keep_min_paying_customers: 3, max_iterations: 1, loss_window_days: 60 };
const base: LedgerEntry = {
  product: "p", date: "2027-01-10", launched: "2026-12-01", visitors_30d: 100, signups_30d: 5, signups_prev_30d: 5,
  paying_customers: 0, mrr_usd: 0, cost_usd_30d: 20, days_costs_exceeded_revenue: 0, iterations: 0,
};

describe("kill-or-keep", () => {
  it("never judges an unlaunched product", () => {
    expect(verdict({ ...base, launched: null }, rules).action).toBe("too-early");
  });
  it("waits until the review window", () => {
    expect(verdict({ ...base, date: "2026-12-15" }, rules).action).toBe("too-early");
  });
  it("keeps on MRR at the threshold", () => {
    expect(verdict({ ...base, mrr_usd: 50, paying_customers: 1 }, rules).action).toBe("keep");
  });
  it("keeps on paying customers at the threshold", () => {
    expect(verdict({ ...base, mrr_usd: 15, paying_customers: 3 }, rules).action).toBe("keep");
  });
  it("iterates once when signups grow", () => {
    expect(verdict({ ...base, signups_30d: 20, signups_prev_30d: 5 }, rules).action).toBe("iterate");
    expect(verdict({ ...base, signups_30d: 20, signups_prev_30d: 5, iterations: 1 }, rules).action).toBe("kill");
  });
  it("needs approval to kill a product with paying customers", () => {
    const v = verdict({ ...base, paying_customers: 1, mrr_usd: 9 }, rules);
    expect(v).toMatchObject({ action: "kill", needsApproval: true });
    const v2 = verdict(base, rules);
    expect(v2).toMatchObject({ action: "kill", needsApproval: false });
  });
  it("kills a long-running loss even before review", () => {
    const v = verdict({ ...base, date: "2026-12-20", days_costs_exceeded_revenue: 60 }, rules);
    expect(v.action).toBe("kill");
  });
});
