import { describe, expect, it } from "vitest";
import { join } from "node:path";
import { PainPointSchema, IdeaSchema } from "../factory/schemas/index.js";
import { readYaml, ROOT } from "../factory/lib/io.js";

describe("schemas", () => {
  it("accepts the example pain point", () => {
    const pp = readYaml(join(ROOT, "data/painpoints/_example.yaml"));
    expect(PainPointSchema.safeParse(pp).success).toBe(true);
  });
  it("rejects a pain point with fewer than 3 sources", () => {
    const pp = readYaml<Record<string, unknown[]>>(join(ROOT, "data/painpoints/_example.yaml"));
    const r = PainPointSchema.safeParse({ ...pp, sources: pp.sources!.slice(0, 2) });
    expect(r.success).toBe(false);
  });
  it("accepts the example idea", () => {
    const idea = readYaml(join(ROOT, "data/ideas/_example.yaml"));
    expect(IdeaSchema.safeParse(idea).success).toBe(true);
  });
  it("rejects a rating above 5", () => {
    const idea = readYaml<Record<string, Record<string, number>>>(join(ROOT, "data/ideas/_example.yaml"));
    const r = IdeaSchema.safeParse({ ...idea, ratings: { ...idea.ratings, frequency: 9 } });
    expect(r.success).toBe(false);
  });
});
