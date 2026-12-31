# Sprints

## Sprint 1 — Working commerce demo
- Official Medusa DTC starter, themed customer storefront, US/USD demo catalog, native admin.
- Docker Compose, private LAN ports, persisted database and uploads, random secrets, interactive admin setup.
- API smoke test and demo checkout CI.
- Acceptance: backend and storefront health, real published products, shopping cart, shipping, demo order, admin sign-in. Record actual execution evidence in PR.

## Sprint 2 — Merchant onboarding
- Confirm store name, logo, catalog, real payment provider, customer-service policies.
- Improve secure first-owner browser onboarding, persisted settings and staff permissions.
- Acceptance: owner can configure catalog, branding and fulfillment without source edits.

## Sprint 3 — Production readiness
- Staging deployment, HTTPS, payments sandbox then live, receipt email, taxes, backups/restore, order and refund QA.

### Sprint 1 test evidence — 2026-12-30 (MacBook Pro)
- PostgreSQL 18.6 schema migration completed, 4 seeded products and US/USD region; Medusa health and admin HTTP 200 via host LAN address.
- API smoke test completed with exit 0: product pricing, cart, address, shipping, totals, manual payment, order completion (synthetic order persisted).
- Storefront HTTP 200 for homepage, catalog, product, cart and account pages via host LAN address. Homepage HTML confirmed branded copy and seeded products.
- Docker VM ran out of memory while compiling Next.js; backend and database are running in Docker, and native Next.js provides the LAN storefront fallback. No other containers stopped or volumes removed.
- Admin sign-in with owner credentials, complete interactive browser checkout, visual review and remote CI remain outstanding. Review dependency alerts before external production.

### Cloud consolidation — Render
- Render Free storefront and backend are live using the existing Neon database and Redis-compatible Key Value. Production build and full smoke checks passed, including cart, shipping, manual payment, persisted synthetic order, homepage, catalog, product, cart and account routes.
- Corepack cache persisted through the deployment artifact to remove runtime package download. CORS preflight returned 204 and the canonical storefront URL matches Render. Vercel storefront paused after validation; Neon integration retained.
- No paid compute provisioned. Shared free usage allowance and durable uploads remain operational considerations.
