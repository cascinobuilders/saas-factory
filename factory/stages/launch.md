# Stage 4: Launch (right after a successful build)

Agents launch on their own once the product's tests and smoke test pass on the preview.

1. Create the live product and price in the payments provider.
2. Point `<slug>.<FACTORY_DOMAIN>` at the production deploy.
3. Turn on production analytics. Confirm a test visit shows up.
4. Do the free, non-public distribution yourself: SEO-friendly landing copy, a sitemap, and listing the
   tool in directories that accept submissions through a form (no posting as Taylor).
5. Draft up to 3 public launch posts (where, why that audience, the exact text) and add them to the
   weekly summary for Taylor's one-tap OK. Never post publicly without it.
6. Record the launch in `data/decisions/` (`decided_by: agent`) and set the idea `status: live`.
