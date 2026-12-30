# Vercel deployment

The Next.js storefront can be hosted on Vercel. Medusa is a stateful Node service and must be deployed independently on a host capable of running persistent server and worker processes. A Vercel storefront must not reference a localhost, camper LAN address, or the Docker-only service hostname.

## Configure after the backend is available

1. Deploy the backend to an approved persistent Node/Docker host with supported PostgreSQL, production Redis providers for workflows/events/locking/cache, durable object storage, TLS and backups. Follow https://docs.medusajs.com/learn/deployment/general. Verify /health and /app; create the owner, region and a publishable API key scoped to the appropriate sales channel.
2. Import drakeg/medusa-store into Vercel after the initial PR is reviewed. Set Root Directory to apps/storefront, framework Next.js, Node 22, install command pnpm install --frozen-lockfile, build command pnpm build. Keep workspace files outside the app directory accessible.
3. Set NEXT_PUBLIC_MEDUSA_BACKEND_URL to the merchant's public HTTPS backend URL, NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY to the scoped public key, NEXT_PUBLIC_DEFAULT_REGION to us, NEXT_PUBLIC_BASE_URL to the public storefront URL, and NEXT_PUBLIC_STORE_NAME to the approved brand. For non-commercial demo deployments set NEXT_PUBLIC_DEMO_MODE=true.
4. Set backend STORE_CORS and AUTH_CORS to the approved storefront preview/production origins, and ADMIN_CORS to the admin origin. Do not use broad wildcard origins or expose the LAN dev server. Do not put database credentials or JWT/COOKIE secrets in Vercel frontend settings.
5. Run a preview build and validate catalog, search, cart, customer auth, shipping, sandbox payments and confirmation. Only promote after review, dependency audit, production policy and payment configuration.

Vercel Hobby is restricted to personal/noncommercial use (https://vercel.com/legal/terms). Real sales require a plan permitting commercial use. No plan upgrade or backend hosting purchase is authorized yet. This document is a deployment plan, not a claim that a Vercel deployment exists.
