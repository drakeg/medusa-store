#!/usr/bin/env sh
set -eu
: "${DATABASE_URL:?Set dedicated PostgreSQL connection URL}"
cd /app/apps/backend/.medusa/server
exec /app/apps/backend/node_modules/.bin/medusa db:migrate
