# Stage 3: Build (nightly)

Goal: ship a small, working, tested product, without waiting for anyone.

1. Read `CLAUDE.md` and `memory/learnings.md` (Build section especially).
2. Pick ideas with `status: proposed` and `score >= scoring.auto_build_min_score` (or an issue labeled
   `approved`), highest score first. Respect `limits.max_products_in_build` and `limits.max_live_products`
   in `factory/config.yaml`. Set the idea `status: building`, add the `building` label to its issue,
   and log the decision in `data/decisions/` (`decided_by: agent`).
3. Copy `products/_template/` to `products/<slug>/`. Build only what the pitch needs:
   one core feature, a landing page that states the problem in the users' own words, pricing,
   checkout in test mode, analytics events for visit, signup and checkout.
4. Write tests for the core feature and keep the template's smoke test passing.
5. Deploy a preview and open a PR `build: <slug>`. Merge it yourself once CI and the smoke test are green.
   Then run the Launch stage (`factory/stages/launch.md`) for it.
6. Append build lessons to `memory/learnings.md`.

If a build needs a paid API, would push spend past the budget cap, or needs an account only Taylor can
open, skip that idea, note why in its issue, and move to the next one.
