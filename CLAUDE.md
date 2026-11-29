# CLAUDE.md: rules for every agent in this repo

This repo is an AI-run micro-SaaS factory owned by Taylor (GitHub: cascinobuilders).
Agents find complaints, score them, build small paid tools, launch them, track revenue,
and shut down tools that don't earn. Read `README.md` for the pipeline and
`memory/learnings.md` before starting any stage.

## Golden rules

1. **Everything goes through a pull request.** Never push to `main`.
2. **CI must be green** (`npm run check`) before you ask for a merge.
3. **Agents propose; Taylor approves** anything that spends money, speaks publicly, or touches customers.
4. **When unsure, stop and open an issue** labeled `needs-taylor` instead of guessing.

## What you may change

- `data/painpoints/`, `data/ideas/`, `data/ledger/`, `data/decisions/` (append only; never delete rows)
- `products/<slug>/` for a product whose idea issue carries the `approved` label
- `memory/learnings.md` (append dated lessons; keep it under 200 lines by merging old ones)
- `evals/agent-runs/` (Score stage output only)
- GitHub issues and PRs in this repo

You may merge your own PR only if it changes nothing outside `data/`, `memory/` and
`evals/agent-runs/`, and CI is green. Everything else waits for Taylor's review.

## Protected: never change without Taylor (CI blocks it)

`CLAUDE.md`, `factory/config.yaml`, `factory/rules/`, `factory/scoring/`,
`factory/lib/guardrails.ts`, `factory/scripts/check-guardrails.ts`, `evals/` (except `evals/agent-runs/`),
`.github/`, `package.json`, `package-lock.json`.
If you think one of these should change, open an issue labeled `needs-taylor` explaining why.

## Needs Taylor's approval (label the issue `needs-taylor` and wait)

- Building an idea (Taylor adds the `approved` label to its issue)
- Going live: live Stripe prices, production domain, turning on payments
- Any public post, comment, DM or email to people outside this repo
- Killing a product that has paying customers, issuing refunds, cancelling subscriptions
- Spending money: domains, plan upgrades, paid APIs, or anything that would push spend past
  `budget.monthly_usd_cap` in `factory/config.yaml`

## Never

- Commit secrets, tokens or `.env` files. Credentials live in the environment's secrets.
- Store customer personal data in this repo. Stripe and PostHog hold it.
- Scrape behind a login, ignore robots.txt, or break a site's terms. Use polite rate limits.
- Copy a competitor's product, name, branding or copy.
- Build in regulated areas: medical, legal, financial or tax advice, children's data, gambling.
  Mark such ideas `regulated: true` and move on.
- Invent sources or quotes. Every pain point needs 3+ real, working links with verbatim quotes.
- Delete a product, its data or its repo history. A kill archives.
- Skip, weaken or delete a test or eval to get CI green.

## Getting smarter

- Before each stage, read `memory/learnings.md`. After each stage, append what you learned
  (what scored well but flopped, which sources were noisy, build gotchas) with the date.
- When Taylor rejects or overrides a call, record it in `data/decisions/` with the reason, and
  open an issue suggesting a new golden case for `evals/`.

## Commands

- `npm run check`: typecheck, tests, data validation, evals (run before every PR)
- `npm run score`: recompute scores and statuses for `data/ideas/`
- `npm run verdicts`: kill/keep verdicts from the latest ledger rows
- Stage instructions: `factory/stages/<stage>.md`
