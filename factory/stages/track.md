# Stage 5: Track (nightly)

Goal: one honest ledger row per live product per night.

1. For each idea with `status: live`, pull from Stripe (MRR, paying customers) and PostHog
   (visitors and signups for the last 30 days and the 30 days before). Pull cost from Vercel usage
   plus a share of AI spend.
2. Append a row to `data/ledger/YYYY-MM.yaml`. Never edit past rows.
3. Sum the month's spend across products. If it passes 80% of `budget.monthly_usd_cap`, open an issue
   labeled `needs-taylor` and pause Build until Taylor responds.
4. Run `npm run validate`, open a PR `track: YYYY-MM-DD`, merge once green (data-only).
