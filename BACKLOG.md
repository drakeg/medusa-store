# Backlog
| Priority | Item | Acceptance |
|---|---|---|
| P0 | Demo full-stack smoke | US catalog, cart, checkout, admin page, LAN URL verified |
| P0 | First-owner onboarding | Atomic first admin setup, chosen credentials, no defaults, closes after creation |
| P0 | Real catalog | Owner supplies brand and products, prices, photos, stock |
| P0 | Payments and tax | Sandbox order/refund evidence; approved live settings |
| P0 | Shipping and policies | Confirm actual rates, regions, returns, contact and legal text |
| P1 | Transactional email | Verified order and account emails |
| P1 | Production build and HTTPS | Supported hosting, secure configuration, backups and restore test |
| P1 | Store configuration | Persisted merchant branding, roles and permissions |
| P2 | Analytics and merchandising | Privacy-aware funnel and inventory reporting |
| P0 | Dependency security audit | Triage GitHub alerts and remediate applicable high/critical issues before external deployment |
| P0 | Resource-limited test host | Ensure full checkout and storefront render without Docker OOM; use native storefront fallback if needed |
| P1 | Optional Vercel storefront | Independently deployable alternative with a real backend |
| P0 | Cloud environment | Actual Medusa production build on persistent host, dedicated Neon database and Render storefront; no mocked commerce backend |
| P0 | Durable uploads and recovery | Supported object storage, restore test, no loss on redeployment |
