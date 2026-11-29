import { describe, expect, it } from "vitest";
import { WEIGHTS, rank, scoreRatings, triage } from "../factory/scoring/rubric.js";

const max = { frequency: 5, intensity: 5, willingness_to_pay: 5, buildability: 5, competition_gap: 5, distribution: 5, low_risk: 5 };
const zero = { frequency: 0, intensity: 0, willingness_to_pay: 0, buildability: 0, competition_gap: 0, distribution: 0, low_risk: 0 };

describe("rubric", () => {
  it("weights sum to 100", () => {
    expect(Object.values(WEIGHTS).reduce((a, b) => a + b, 0)).toBe(100);
  });
  it("scores 0 to 100", () => {
    expect(scoreRatings(max)).toBe(100);
    expect(scoreRatings(zero)).toBe(0);
  });
  it("weights willingness to pay highest", () => {
    const wtp = scoreRatings({ ...zero, willingness_to_pay: 5 });
    const freq = scoreRatings({ ...zero, frequency: 5 });
    expect(wtp).toBeGreaterThan(freq);
  });
  it("blocks regulated ideas regardless of score", () => {
    expect(triage({ ratings: max, regulated: true }, 60)).toBe("blocked");
  });
  it("archives below threshold", () => {
    expect(triage({ ratings: { ...zero, frequency: 5 }, regulated: false }, 60)).toBe("archive");
    expect(triage({ ratings: max, regulated: false }, 60)).toBe("build-candidate");
  });
  it("ranks highest first and drops regulated", () => {
    const ideas = [
      { id: "low", ratings: zero, regulated: false },
      { id: "reg", ratings: max, regulated: true },
      { id: "high", ratings: max, regulated: false },
    ];
    expect(rank(ideas).map((i) => i.id)).toEqual(["high", "low"]);
  });
});
