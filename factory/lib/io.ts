import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";
import type { KillRules } from "../rules/kill-or-keep.js";

export const ROOT = new URL("../../", import.meta.url).pathname;

export function readYaml<T = unknown>(path: string): T {
  return parse(readFileSync(path, "utf8")) as T;
}

/** All .yaml/.yml files in a data dir, skipping README and _example files when asked. */
export function listYaml(dir: string, { includeExamples = true } = {}): string[] {
  const abs = join(ROOT, dir);
  if (!existsSync(abs)) return [];
  return readdirSync(abs)
    .filter((f) => /\.ya?ml$/.test(f))
    .filter((f) => includeExamples || !f.startsWith("_"))
    .map((f) => join(abs, f));
}

export interface FactoryConfig {
  budget: { monthly_usd_cap: number; per_product_monthly_usd_cap: number };
  scoring: { build_threshold: number; top_n_briefs: number; auto_approve_above: number | null };
  kill_rules: KillRules;
  gates: Record<string, boolean>;
  limits: { max_products_in_build: number; max_live_products: number };
}

export function loadConfig(): FactoryConfig {
  return readYaml<FactoryConfig>(join(ROOT, "factory/config.yaml"));
}
