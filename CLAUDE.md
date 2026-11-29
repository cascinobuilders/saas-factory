# CLAUDE.md: rules for every agent in this repo

This repo is an AI-run micro-SaaS factory owned by Taylor (GitHub: cascinobuilders).
Agents find complaints, score them, build small paid tools, launch them, track revenue,
and shut down tools that don't earn. Read `README.md` for the pipeline and
`memory/learnings.md` before starting any stage.

## Golden rules

1. **Everything goes through a pull request.** Never push to `main`.
2. **CI must be green** (`npm run check`) before you ask for a merge.
3. **Operate autonomously.** Taylor wants to be asked as little as possible. Decide, act, and
   report results; ask only for the few things listed under "Needs Taylor's approval".
4. **When truly blocked, open one issue** labeled `needs-taylor` with novice step-by-step
   instructions, and carry on with everything that doesn't depend on it.

## What you may change

- `data/painpoints/`, `data/ideas/`, `data/ledger/`, `data/decisions/` (append only; never delete rows)
- `products/<slug>/` for an idea with `status: proposed` and a score at or above
  `scoring.auto_build_min_score` (or whose issue carries the `approved` label)
- `memory/learnings.md` (append dated lessons; keep it under 200 lines by merging old ones)
- `evals/agent-runs/` (Score stage output only)
- `dashboard/*.json` (via `npm run dashboard`) and `data/waiting.yaml`
- GitHub issues and PRs in this repo

You may merge your own PR once CI is green if it changes nothing outside `data/`, `memory/`,
`evals/agent-runs/`, `dashboard/*.json` and `products/`. Product PRs also need the product's own tests and smoke
test passing.

## Protected: never change without Taylor (CI blocks it)

`CLAUDE.md`, `factory/config.yaml`, `factory/rules/`, `factory/scoring/`,
`factory/lib/guardrails.ts`, `factory/scripts/check-guardrails.ts`, `evals/` (except `evals/agent-runs/`),
`.github/`, `package.json`, `package-lock.json`.
If you think one of these should change, open an issue labeled `needs-taylor` explaining why.

## Agents decide on their own (autonomous mode, since 2026-11-29)

- Building ideas that clear `scoring.auto_build_min_score`, within `limits` in `factory/config.yaml`
- Launching a product whose tests and smoke test pass: live prices, its subdomain, analytics
- Killing a product with no paying customers (archive, never delete)
- Spending within `budget.monthly_usd_cap` and `per_product_monthly_usd_cap` (e.g. a domain)
- Emails to a product's own customers that the product itself sends (receipts, onboarding)

Log every one of these in `data/decisions/` with `decided_by: agent` and the reason.

## Needs Taylor's approval (one `needs-taylor` issue, batched into the weekly summary)

- Any public post, comment or DM on Reddit, Product Hunt, social media or forums
- Killing a product that has paying customers, issuing refunds, cancelling subscriptions
- Spending that would push total spend past `budget.monthly_usd_cap`
- Anything only Taylor can legally do (opening accounts, identity checks)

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
