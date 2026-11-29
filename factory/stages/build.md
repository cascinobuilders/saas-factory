# Stage 3: Build (nightly, only for approved ideas)

Goal: ship a small, working, tested product in test mode.

1. Read `CLAUDE.md` and `memory/learnings.md` (Build section especially).
2. Find issues labeled `idea` + `approved` with no `building` label. Respect
   `limits.max_products_in_build` in `factory/config.yaml`. Add the `building` label.
3. Copy `products/_template/` to `products/<slug>/`. Build only what the pitch needs:
   one core feature, a landing page that states the problem in the users' own words, pricing,
   Stripe checkout (TEST mode), PostHog events for visit, signup and checkout.
4. Write tests for the core feature and keep the template's smoke test passing.
5. Deploy a Vercel preview. Put the preview link in the issue.
6. Open a PR `build: <slug>`. Do not merge. Comment on the idea issue that it is ready for launch review
   and add `needs-taylor`. Append build lessons to `memory/learnings.md`.

Stop and ask (issue comment + `needs-taylor`) if the build needs a paid API, a login to a third-party
service, or more than 2 agent-days of work.
