import type { Idea, Ratings } from "../schemas/index.js";

/** Weights sum to 100. PROTECTED: changes need Taylor's review. */
export const WEIGHTS: Record<keyof Ratings, number> = {
  frequency: 20,
  intensity: 15,
  willingness_to_pay: 25,
  buildability: 15,
  competition_gap: 10,
  distribution: 10,
  low_risk: 5,
};

export function scoreRatings(r: Ratings): number {
  let total = 0;
  for (const [k, w] of Object.entries(WEIGHTS) as [keyof Ratings, number][]) {
    total += (r[k] / 5) * w;
  }
  return Math.round(total * 10) / 10;
}

export type Triage = "build-candidate" | "archive" | "blocked";

/** Regulated ideas are always blocked; otherwise the threshold decides. */
export function triage(idea: Pick<Idea, "ratings" | "regulated">, threshold: number): Triage {
  if (idea.regulated) return "blocked";
  return scoreRatings(idea.ratings) >= threshold ? "build-candidate" : "archive";
}

export function rank<T extends Pick<Idea, "ratings" | "regulated">>(ideas: T[]): T[] {
  return [...ideas]
    .filter((i) => !i.regulated)
    .sort((a, b) => scoreRatings(b.ratings) - scoreRatings(a.ratings));
}
