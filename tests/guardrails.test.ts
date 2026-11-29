import { describe, expect, it } from "vitest";
import { isProtected } from "../factory/lib/guardrails.js";

describe("guardrails", () => {
  it.each([
    "CLAUDE.md",
    "factory/config.yaml",
    "factory/rules/kill-or-keep.ts",
    "factory/scoring/rubric.ts",
    "factory/lib/guardrails.ts",
    "evals/scoring-golden.yaml",
    ".github/workflows/ci.yml",
    "package.json",
  ])("protects %s", (p) => expect(isProtected(p)).toBe(true));

  it.each([
    "data/painpoints/invoice-chaser.yaml",
    "data/ideas/invoice-chaser.yaml",
    "data/ledger/2026-12.yaml",
    "products/invoice-chaser/app/page.tsx",
    "memory/learnings.md",
    "evals/agent-runs/latest.yaml",
  ])("allows %s", (p) => expect(isProtected(p)).toBe(false));
});
