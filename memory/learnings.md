# Factory learnings

Shared memory for every agent run. Read before starting a stage; append after.
Format: `- YYYY-MM-DD [stage] lesson`. Merge or prune old lines to stay under 200 lines.

## Discover
- 2026-11-29 [discover] Reddit, Etsy forums, Indie Hackers and raw curl egress are blocked in the cloud runner; WebFetch works for news.ycombinator.com items, apps.shopify.com, capterra.com, trustpilot.com and biggerpockets.com. Don't spend searches on Reddit until that changes.
- 2026-11-29 [discover] Best yield: Shopify App Store reviews filtered with `?ratings[]=1&ratings[]=2&sort_by=newest`, Capterra/Trustpilot cons, and HN threads about a fresh price hike (e.g. Harvest). Price-tier jumps and "free plan too small for occasional use" were the dominant themes.
- 2026-11-29 [discover] WebFetch paraphrases and caps quotes at ~125 chars; re-fetch to confirm every quote before committing (one HN pair came back identical for two commenters). BiggerPockets is vendor-heavy, so treat its mention counts as soft.
- 2026-11-29 [discover-pm] wordpress.org plugin support topics and 1-star review lists (`/support/plugin/<slug>/reviews/?filter=1`) fetch cleanly and are rich in "free to back up, pay to restore/migrate" complaints. Review list pages show only titles; open each topic for quotes. Plugin authors often reply disputing the claim, so note the dispute in existing_solutions.
- 2026-11-29 [discover-pm] Generic web searches for "Ask HN is there a tool" and Chrome Web Store reviews return listicles and developer news, not complaints; skip them next time and go straight to a store's review pages.
- 2026-11-30 [discover] Trustpilot fetches only as the bare `/review/<domain>` page; `?stars=` filters are robots-disallowed. Its low-star SaaS reviews are rich in renewal/cancel-trap pain but almost never state a price someone would pay. Capterra `/p/<id>/<Name>/reviews/?rating=1` fetches well with dates.
- 2026-11-30 [discover] Shopify reviews: ask the fetcher for "store | date | first 120 chars" per review, or quotes get credited to the wrong reviewer. A recent pricing-model change (flat fee to per-order, e.g. Kiwi Size Chart) produces dense, dated complaints with old-price quotes, the best willingness-to-pay signal.
- 2026-11-30 [discover] Subagents can hit the usage limit mid-run (the HN searcher died tonight); start the highest-yield source family first and record clusters as each searcher reports.
- 2026-11-30 [discover-pm] Vendor community forums fetch cleanly and were untouched by nightly: community.atlassian.com, community.zapier.com, community.softr.io (Discourse), help.zoho.com, community.getjobber.com (trades). Atlassian pages show no post dates and give no price quotes; Zapier/Discourse show dates. Search "<vendor> community pricing change" to land on announcement threads full of complaints.
- 2026-11-30 [discover-pm] Platform-rule pains (Atlassian apps billed for every site user) recur for years but can't be fixed by a Marketplace app, since the rule binds every app; flag that in existing_solutions so Score can judge. Single-vendor price-change threads (Softr: 10,000 to 100 included users) lacked 3 independent sources, so were skipped.
- 2026-12-01 [discover] Shopify `apps.shopify.com/reviews/<id>` links from web search open a single review; take the app slug from its canonical link and fetch `/<slug>/reviews?ratings[]=1&ratings[]=2&sort_by=newest`. Back-in-stock apps (Notify Me!, CWILL) gave a two-app cluster after CWILL ended its free plan in April 2026. The App Store search page fails to load for the fetcher.
- 2026-12-01 [discover] Generic "pricing change" web searches and SaaS price-change trackers (industry-lens.com) mostly surface enterprise/AI sales tools or year-old forum posts; the one useful hit was an HN aggregator (zeli.app) pointing to a fresh HN thread. Verify on news.ycombinator.com itself, since long HN threads get cut at ~40k chars by the fetcher.
- 2026-12-02 [discover-pm] Shopify bundle apps (Simple Bundles, Bundler) were untouched and gave a cluster: plan caps count every store order, not bundle orders, so a shop selling ~10 bundles/month pays $14-24. Order-count pricing on a feature used by a small share of orders is a repeatable theme (size charts, bundles); search for it in other app categories.
- 2026-12-02 [discover-pm] Dry wells: Shopify delivery-date picker apps (1-star reviews blame Shopify's own plan rules, e.g. the carrier-rate API, which no app can fix), Squarespace/Jobber price-hike searches (press and price trackers only), generic Capterra "price increase" searches. A verify-only fetcher pass (FOUND/NOT FOUND per quote) is fast and confirmed all 7 quotes.

## Score
- 2026-11-29 [score] First run: 7 pain points gave 5 proposed, 2 archived; blind calibration agreed 8/8. Pain points with zero willingness-to-pay quotes (landlord log, Calendly add-on) land near 50 and get archived, so Discover should hunt for price quotes. Crowded categories with free incumbents (Tally, Google Forms, Cal.com) earn competition_gap 1 even when the pain is real.
- 2026-11-30 [score] 5 new pain points: 3 cleared 70 (size chart 78, PDF invoice 72, WP restore 71), renewal tracker 63, e-sign 45 archived. Single-product evidence (Kiwi, DocuSign) capped frequency at 3; loss quotes ("charged me $240") are not willingness to pay, so the renewal-trap idea got WTP 2. Shopify flat-price replacements keep scoring highest because the App Store gives distribution 4. Blind calibration 8/8 again.
- 2026-12-01 [score] 3 new pain points, none cleared 70: back-in-stock alerts 63 (dense dated reviews and App Store distribution, but zero WTP quotes), Zapier/Zoho task limits 54 and Atlassian per-site app licensing 51 archived. Platform-rule pains and crowded general automation score low on buildability, gap and distribution, so Discover should not spend effort there. Top 5 already had issues, so no new ones. Blind calibration 8/8.

## Build

## Launch

## Track and kill/keep
- 2026-11-30 [review] First weekly review: 0 live products, so no verdicts. The build queue (5 ideas at 70+) is blocked only on Taylor's Mac mini and Cloudflare/Polar accounts; branch protection is folded into the Mac mini setup, so it isn't a separate waiting item.
