// Fails if an agent-authored change touches a protected path.
// Usage: tsx factory/scripts/check-guardrails.ts <base-ref>
// A PR counts as agent-authored unless its branch starts with "taylor/" or it has the
// "taylor-approved" label (CI passes these in via env: BRANCH, LABELS).
import { execSync } from "node:child_process";
import { isProtected } from "../lib/guardrails.js";

const base = process.argv[2] ?? "origin/main";
const branch = process.env.BRANCH ?? "";
const labels = (process.env.LABELS ?? "").split(",").map((s) => s.trim());

if (branch.startsWith("taylor/") || labels.includes("taylor-approved")) {
  console.log("guardrails: human-approved change, protected paths allowed");
  process.exit(0);
}

const changed = execSync(`git diff --name-only ${base}...HEAD`, { encoding: "utf8" })
  .split("\n")
  .filter(Boolean);
const hits = changed.filter(isProtected);
if (hits.length) {
  console.error("guardrails: agent change touches protected paths:\n  " + hits.join("\n  "));
  console.error("Ask Taylor to review and add the 'taylor-approved' label.");
  process.exit(1);
}
console.log(`guardrails: ${changed.length} changed files, none protected`);
