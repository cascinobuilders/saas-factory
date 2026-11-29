# Product template (to be built in step 3)

Every product starts as a copy of this folder. Planned contents:

- Next.js app with a landing page, pricing section and one core feature page
- Stripe Checkout (test mode until launch is approved) and a webhook for subscription status
- PostHog events: `visit`, `signup`, `checkout_started`, `checkout_completed`
- Playwright smoke test: landing loads, signup works, test checkout opens
- `product.yaml`: slug, idea id, price, launch date, owner = factory

Building the template needs Stripe, Vercel and PostHog accounts connected first.
