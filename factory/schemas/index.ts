import { z } from "zod";

const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "kebab-case slug");
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "YYYY-MM-DD");

export const SourceSchema = z.object({
  url: z.string().url(),
  quote: z.string().min(10),
  site: z.string(),
  found: isoDate,
});

export const PainPointSchema = z.object({
  id: slug,
  title: z.string().min(5),
  who: z.string().min(3),
  problem: z.string().min(20),
  sources: z.array(SourceSchema).min(3, "need 3+ independent sources"),
  willingness_to_pay: z.array(z.string()).default([]),
  existing_solutions: z.array(z.string()).default([]),
  first_seen: isoDate,
  last_seen: isoDate,
  mentions: z.number().int().nonnegative(),
});

/** Each criterion is rated 0-5 by the scoring agent; weights live in code. */
export const RatingsSchema = z.object({
  frequency: z.number().min(0).max(5),
  intensity: z.number().min(0).max(5),
  willingness_to_pay: z.number().min(0).max(5),
  buildability: z.number().min(0).max(5),
  competition_gap: z.number().min(0).max(5),
  distribution: z.number().min(0).max(5),
  low_risk: z.number().min(0).max(5),
});

export const IdeaSchema = z.object({
  id: slug,
  painpoint: slug,
  pitch: z.string().min(10),
  price_usd_month: z.number().positive(),
  ratings: RatingsSchema,
  rationale: z.record(z.string()).optional(),
  score: z.number().min(0).max(100).optional(),
  status: z.enum(["new", "archived", "proposed", "approved", "rejected", "building", "live", "killed"]),
  regulated: z.boolean().default(false),
});

export const LedgerEntrySchema = z.object({
  product: slug,
  date: isoDate,
  launched: isoDate.nullable(),
  visitors_30d: z.number().int().nonnegative(),
  signups_30d: z.number().int().nonnegative(),
  signups_prev_30d: z.number().int().nonnegative(),
  paying_customers: z.number().int().nonnegative(),
  mrr_usd: z.number().nonnegative(),
  cost_usd_30d: z.number().nonnegative(),
  days_costs_exceeded_revenue: z.number().int().nonnegative(),
  iterations: z.number().int().nonnegative().default(0),
});

export const DecisionSchema = z.object({
  date: isoDate,
  subject: z.string(),
  kind: z.enum(["build", "launch", "post", "kill", "keep", "iterate", "spend", "override"]),
  decided_by: z.enum(["taylor", "agent"]),
  verdict: z.string(),
  reason: z.string().min(5),
});

export type PainPoint = z.infer<typeof PainPointSchema>;
export type Ratings = z.infer<typeof RatingsSchema>;
export type Idea = z.infer<typeof IdeaSchema>;
export type LedgerEntry = z.infer<typeof LedgerEntrySchema>;
