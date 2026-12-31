# Cloud deployment

The full Medusa backend runs from Dockerfile.production on a persistent Node container host. Neon is the dedicated database; both Medusa and the real Next.js storefront run on Render. Vercel remains an optional alternative. No simulated API or fixture checkout is provided.

## Backend
- Build the repository root using Dockerfile.production. Provide PORT, DATABASE_URL (secure Neon direct URL), JWT_SECRET, COOKIE_SECRET, MEDUSA_BACKEND_URL (HTTPS origin), STORE_CORS, ADMIN_CORS, AUTH_CORS. Secrets belong in host environment settings, never Git.
- Run /app/scripts/cloud-migrate.sh once before launching the backend. The migration seeds the initial real catalog and store. Never point migration at an unrelated database.
- Use HTTPS for admin and public API. Configure a durable volume for static uploads or a supported object storage provider before uploading merchant products. Provide REDIS_URL for durable Redis events, workflows, locking and sessions; no shared Redis instance with unrelated apps.
- Verify /health, /app, region, products and a real manual-payment test order. Create first owner using Medusa's account creation; no default credentials.

## Render storefront
- Create a Git-backed Node web service in Virginia on the repository main branch, with the Free compute plan for evaluation. Keep the workspace root so pnpm resolves the monorepo. Set `NODE_VERSION=22.23.4`, `NEXT_TELEMETRY_DISABLED=1`, `COREPACK_HOME=/opt/render/project/src/.corepack` and `COREPACK_ENABLE_DOWNLOAD_PROMPT=0` (the pnpm cache is included in the build artifact), `NEXT_PUBLIC_DEFAULT_REGION=us`, `NEXT_PUBLIC_STORE_NAME=Fieldshop`, the backend HTTPS URL in `NEXT_PUBLIC_MEDUSA_BACKEND_URL`, and the actual store publishable key in `NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY`.
- Build command: `export NEXT_PUBLIC_BASE_URL="$RENDER_EXTERNAL_URL"; corepack pnpm --filter @dtc/storefront... install --frozen-lockfile --prod=false && corepack pnpm --filter @dtc/storefront build`
- Start command: `export NEXT_PUBLIC_BASE_URL="$RENDER_EXTERNAL_URL"; exec corepack pnpm --filter @dtc/storefront exec next start --hostname 0.0.0.0 --port "$PORT"`
- The storefront URL must be included in the backend STORE_CORS and AUTH_CORS values. Keep admin origin and all authorized existing storefronts until validated. No database credentials are passed to the storefront.
- Render Free web services share the workspace's monthly instance-hours allowance, spin down on idle, and share bandwidth/build-minute allowances. Do not add paid compute without approval. See the billing dashboard for usage and spending settings. Neon remains the source of persistent commerce data.
- Run the full smoke suite against the new HTTPS URL before taking the prior storefront offline. Browser sessions are host-specific; customers may need to sign in again.

## Vercel (optional alternative)
- Project medusa-store, framework Next.js, Node 22, root apps/storefront, workspace build access enabled.
- Set NEXT_PUBLIC_MEDUSA_BACKEND_URL to the reachable HTTPS backend, NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY to its publishable key, NEXT_PUBLIC_DEFAULT_REGION=us, NEXT_PUBLIC_BASE_URL to the storefront host, NEXT_PUBLIC_STORE_NAME to approved branding.
- Git deploy after backend health and CORS are confirmed. Do not use a substitute test API or expose the local camper network.

## Hosted installation
- Cutover evidence: Render storefront and backend deploys live, homepage and all smoke routes HTTP 200, CORS preflight HTTP 204 with the new origin, manual-payment synthetic order persisted in Neon.
- Render service: https://medusa-store-backend-431s.onrender.com (admin at /app); Render storefront: https://medusa-storefront-r19l.onrender.com. Prior Vercel storefront project is paused after successful cutover; retain the separate integration project that provisions Neon.
- Dedicated Neon database medusa-store-db; migration and initial catalog seed completed. Render Key Value is configured separately via REDIS_URL; free plan is non-persistent.
- The storefront sitemap queries the live catalog at request time, so independently deploying the frontend does not require the backend during compilation.
