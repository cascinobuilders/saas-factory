# Stage 4: Launch (when Taylor approves)

Trigger: Taylor merges the `build: <slug>` PR and adds `launch-approved` to the idea issue.

1. Create the live Stripe product and price (live mode is allowed only with `launch-approved`).
2. Point `<slug>.<FACTORY_DOMAIN>` at the Vercel production deploy.
3. Turn on PostHog for production. Confirm a test visit shows up.
4. Draft (do not post) up to 3 launch posts: where, why that audience, the exact text.
   Put them in the issue for Taylor. Posting anywhere public needs Taylor's explicit go-ahead.
5. Record the launch in `data/decisions/` and set the idea `status: live`.
