#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
# Fallback for local hosts whose Docker VM has insufficient RAM to compile Next.js.
# Backend and PostgreSQL remain on Docker. Requires Node and pnpm.
docker compose stop storefront
backend=$(sed -n 's/^BACKEND_URL=//p' .env)
storefront=$(sed -n 's/^STOREFRONT_URL=//p' .env)
port=$(sed -n 's/^STORE_PORT=//p' .env)
brand=$(sed -n 's/^STORE_NAME=//p' .env)
key=$(sed -n 's/^MEDUSA_PUBLISHABLE_KEY=//p' .env)
curl -fsS "$backend/health" >/dev/null
pnpm --filter @dtc/storefront... install --frozen-lockfile
cd apps/storefront
NEXT_PUBLIC_MEDUSA_BACKEND_URL="$backend" NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY="$key" NEXT_PUBLIC_DEFAULT_REGION=us NEXT_PUBLIC_BASE_URL="$storefront" NEXT_PUBLIC_STORE_NAME="${brand:-Fieldshop}" NEXT_PUBLIC_DEMO_MODE=true pnpm exec next dev --webpack --port "${port:-8088}" --hostname 0.0.0.0
