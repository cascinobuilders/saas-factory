# Stage 1: Discover (nightly)

Goal: add or update pain-point records with real evidence that people have a problem and would pay.

1. Read `CLAUDE.md` and `memory/learnings.md`.
2. Search the web for complaints from the last 30 days. Rotate sources each night:
   Reddit (r/smallbusiness, r/freelance, r/Entrepreneur, r/SaaS, niche hobby and trade subs),
   app store and Chrome Web Store reviews, G2/Capterra reviews of popular tools, Hacker News "Ask HN".
   Look for phrases like "I'd pay for", "is there a tool", "why is there no", "I hate that X".
3. Cluster complaints by problem. For each cluster with 3+ independent sources, write or update
   `data/painpoints/<slug>.yaml` (see `_example.yaml`). Quotes must be verbatim; links must work.
   Update `last_seen` and `mentions` on existing records rather than creating duplicates.
4. Skip regulated areas (see `CLAUDE.md`). Skip anything needing a login to read.
5. Run `npm run validate`. Append 1 to 3 lessons to `memory/learnings.md` under Discover.
6. Open a PR titled `discover: YYYY-MM-DD` and merge it yourself once CI is green (data-only).

Budget: stop after 40 searches or 30 minutes.
