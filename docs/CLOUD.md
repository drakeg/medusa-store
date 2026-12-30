# Cloud deployment

The full Medusa backend runs from Dockerfile.production on a persistent Node container host. Neon is the dedicated database; Vercel runs the real Next.js storefront. No simulated API or fixture checkout is provided.

## Backend
- Build the repository root using Dockerfile.production. Provide PORT, DATABASE_URL (secure Neon direct URL), JWT_SECRET, COOKIE_SECRET, MEDUSA_BACKEND_URL (HTTPS origin), STORE_CORS, ADMIN_CORS, AUTH_CORS. Secrets belong in host environment settings, never Git.
- Run /app/scripts/cloud-migrate.sh once before launching the backend. The migration seeds the initial real catalog and store. Never point migration at an unrelated database.
- Use HTTPS for admin and public API. Configure a durable volume for static uploads or a supported object storage provider before uploading merchant products. Provide REDIS_URL for durable Redis events, workflows, locking and sessions; no shared Redis instance with unrelated apps.
- Verify /health, /app, region, products and a real manual-payment test order. Create first owner using Medusa's account creation; no default credentials.

## Vercel
- Project medusa-store, framework Next.js, Node 22, root apps/storefront, workspace build access enabled.
- Set NEXT_PUBLIC_MEDUSA_BACKEND_URL to the reachable HTTPS backend, NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY to its publishable key, NEXT_PUBLIC_DEFAULT_REGION=us, NEXT_PUBLIC_BASE_URL to the storefront host, NEXT_PUBLIC_STORE_NAME to approved branding.
- Git deploy after backend health and CORS are confirmed. Do not use a substitute test API or expose the local camper network.

## Hosted installation
- Render service: https://medusa-store-backend-431s.onrender.com (admin at /app); Vercel: https://medusa-store-beta.vercel.app.
- Dedicated Neon database medusa-store-db; migration and initial catalog seed completed. Render Key Value is configured separately via REDIS_URL; free plan is non-persistent.
- The storefront sitemap queries the live catalog at request time, so independently deploying the frontend does not require the backend during compilation.
