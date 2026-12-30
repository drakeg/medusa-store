#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
if [[ ! -f .env ]]; then
  host="${1:-localhost}"
  umask 077
  cat > .env <<ENV
POSTGRES_PASSWORD=$(openssl rand -hex 24)
JWT_SECRET=$(openssl rand -hex 32)
COOKIE_SECRET=$(openssl rand -hex 32)
STORE_PORT=8088
BACKEND_PORT=9088
STOREFRONT_URL=http://$host:8088
BACKEND_URL=http://$host:9088
STORE_NAME=Fieldshop
ENV
fi
docker compose up -d --build db backend
docker compose up -d --wait --wait-timeout 900 db backend
key=$(docker compose exec -T db psql -U medusa -d medusa -Atc "SELECT token FROM api_key WHERE type='publishable' AND revoked_at IS NULL AND deleted_at IS NULL ORDER BY created_at LIMIT 1")
if [[ "$key" != pk_* ]]; then
  echo "No seeded publishable key. Check backend migrations." >&2; exit 1
fi
if ! grep -q '^MEDUSA_PUBLISHABLE_KEY=' .env; then
  printf 'MEDUSA_PUBLISHABLE_KEY=%s\n' "$key" >> .env
fi
docker compose up -d storefront
for i in $(seq 1 10); do
  url=$(sed -n 's/^STOREFRONT_URL=//p' .env)
  if curl -fsS --max-time 90 "$url/" > /dev/null; then break; fi
  if [[ "$i" == 10 ]]; then echo "Storefront is not ready" >&2; exit 1; fi
  sleep 5
done
echo "Store and admin endpoints:"
grep -E '^(STOREFRONT_URL|BACKEND_URL)=' .env
