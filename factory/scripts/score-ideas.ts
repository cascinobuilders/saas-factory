// Recomputes score for every idea from its ratings and prints the ranked list.
// The Score agent writes ratings + rationale; this script (not the agent) sets the number.
import { readFileSync, writeFileSync } from "node:fs";
import { relative } from "node:path";
import { parseDocument } from "yaml";
import { IdeaSchema } from "../schemas/index.js";
import { scoreRatings, triage } from "../scoring/rubric.js";
import { listYaml, loadConfig, ROOT } from "../lib/io.js";

const cfg = loadConfig();
const rows: { id: string; score: number; status: string }[] = [];
for (const file of listYaml("data/ideas", { includeExamples: false })) {
  const doc = parseDocument(readFileSync(file, "utf8"));
  const idea = IdeaSchema.parse(doc.toJS());
  const score = scoreRatings(idea.ratings);
  doc.set("score", score);
  if (idea.status === "new") {
    const t = triage(idea, cfg.scoring.build_threshold);
    doc.set("status", t === "build-candidate" ? "proposed" : "archived");
  }
  writeFileSync(file, doc.toString());
  rows.push({ id: idea.id, score, status: String(doc.get("status")) });
  console.error(`scored ${relative(ROOT, file)}`);
}
rows.sort((a, b) => b.score - a.score);
console.table(rows);
