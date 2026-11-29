# Stage 2: Score (nightly, after Discover)

Goal: turn new pain points into rated ideas and put the best in front of Taylor.

1. Read `CLAUDE.md` and `memory/learnings.md`.
2. For each pain point with no idea yet, write `data/ideas/<slug>.yaml` with `status: new`:
   a one-line pitch, a monthly price, and a 0 to 5 rating plus one-line rationale for each criterion.
   Rate from evidence in the pain point only. Do not set `score`; the script does.
3. Run `npm run score`. It sets `score` and moves ideas to `proposed` or `archived`.
4. Calibration: rate each case in `evals/scoring-golden.yaml` from its `summary` only, without looking at
   its labels, and write the result to `evals/agent-runs/latest.yaml` (`id`, `ratings`, `regulated`).
   Run `npm run eval`. If agreement is below 80%, note why in `memory/learnings.md` and re-rate.
5. For the top `scoring.top_n_briefs` proposed ideas that have no issue yet, open a GitHub issue each:
   title `<slug> (score N)`, body = pitch, price, the evidence links, the build plan in 5 bullets,
   and the main risk. Label it `idea` only. This is a record, not a question: ideas at or above
   `scoring.auto_build_min_score` get built automatically by the Build stage.
6. Open a PR titled `score: YYYY-MM-DD` and merge it yourself once CI is green (data-only).
