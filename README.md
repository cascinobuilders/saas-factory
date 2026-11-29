# saas-factory

An AI-run micro-SaaS factory. Agents scan Reddit and review sites for complaints, build small
paid tools that fix them, and drop any tool that doesn't earn. Taylor approves builds, launches,
public posts, and kills that touch paying customers. Everything else runs on its own.

Plan: https://claude.ai/artifact/Lp72wijgiYSbcek17Bzotu

## Pipeline

| Stage | Schedule | Instructions | Taylor's part |
| --- | --- | --- | --- |
| 1. Discover | Nightly | `factory/stages/discover.md` | None |
| 2. Score | Nightly | `factory/stages/score.md` | Add `approved` to idea issues worth building |
| 3. Build | Nightly | `factory/stages/build.md` | Review the preview, merge the PR |
| 4. Launch | On approval | `factory/stages/launch.md` | Add `launch-approved`; OK any public post |
| 5. Track | Nightly | `factory/stages/track.md` | None |
| 6. Kill or keep | Weekly | `factory/stages/review.md` | OK kills that affect paying customers |

Agents read and write plain files, so every decision is a reviewable commit:

- `data/painpoints/` complaints with 3+ quoted sources
- `data/ideas/` rated ideas; `npm run score` turns ratings into a 0 to 100 score
- `data/ledger/` nightly revenue and cost per product
- `data/decisions/` every approval, kill and override with its reason
- `memory/learnings.md` lessons agents read before each run, so the factory improves over time
- `products/<slug>/` one folder per tool

## Safety

`CLAUDE.md` holds the agent rules. CI runs typecheck, tests, schema validation, evals and a
guardrail check that fails any agent PR touching protected paths (rules, scoring, evals, CI, config).
Settings like the budget cap and kill thresholds live in `factory/config.yaml`.

## Develop

```
npm install
npm run check
```
