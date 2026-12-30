#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
read -r -p 'Administrator email: ' email
read -r -s -p 'Choose administrator password (12+ characters): ' password
printf '\n'
[[ ${#password} -ge 12 ]] || { echo "Use at least 12 characters." >&2; exit 1; }
read -r -s -p 'Confirm password: ' confirmation
printf '\n'
[[ "$password" == "$confirmation" ]] || { echo "Passwords do not match." >&2; exit 1; }
docker compose exec -T backend pnpm exec medusa user -e "$email" -p "$password"
unset password confirmation
echo "Sign in using the admin URL in .env followed by /app."
