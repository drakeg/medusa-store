# Medusa Store

[![Medusa](https://img.shields.io/badge/Medusa-2.25.7-7c3aed?logo=medusa)](https://medusajs.com) [![Next.js](https://img.shields.io/badge/Next.js-16.5.1-black?logo=nextdotjs)](https://nextjs.org) [![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/) [![PostgreSQL](https://img.shields.io/badge/PostgreSQL-18-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/) [![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)](https://docs.docker.com/compose/) [![Render](https://img.shields.io/badge/Render-hosting-46E3B7?logo=render&logoColor=black)](docs/CLOUD.md) [![Neon](https://img.shields.io/badge/Neon-PostgreSQL-00E599?logo=neon&logoColor=black)](docs/CLOUD.md)

[![CI](https://img.shields.io/github/actions/workflow/status/drakeg/medusa-store/ci.yml?branch=main&label=commerce%20smoke)](https://github.com/drakeg/medusa-store/actions/workflows/ci.yml) [![License](https://img.shields.io/github/license/drakeg/medusa-store)](LICENSE) [![Issues](https://img.shields.io/github/issues/drakeg/medusa-store)](https://github.com/drakeg/medusa-store/issues) [![PRs](https://img.shields.io/github/issues-pr/drakeg/medusa-store)](https://github.com/drakeg/medusa-store/pulls) [![Release](https://img.shields.io/github/v/release/drakeg/medusa-store)](https://github.com/drakeg/medusa-store/releases)

A self-hosted commerce store built on the official MIT-licensed Medusa DTC monorepo. The Fieldshop apparel catalog is a replaceable US/USD demonstration, not a live merchant.

## Run locally / private LAN

Requires Docker Compose, Bash and OpenSSL. No paid cloud services or payment account needed for the demo.

```bash
git clone https://github.com/drakeg/medusa-store.git
cd medusa-store
./scripts/setup.sh localhost # or your Docker host LAN IP
./scripts/create-admin.sh
```

Open the storefront at http://localhost:8088 and admin at http://localhost:9088/app (substitute the LAN IP). Choose an administrator email/password in the interactive terminal; no default login is shipped. The admin is Medusa's database-backed admin. Keep the demo on a trusted private network.

The setup script creates a private .env containing random database and session secrets, migrates the database, retrieves the seeded public store key, and launches both apps. It never removes existing volumes. Edit .env to change host ports, base URLs and storefront brand; keep both URLs consistent. When changing host/IP, rebuild/restart and update product image URLs uploaded under the former hostname. Back up the database and upload volume before migrations.

## Included commerce functionality

- Responsive Next.js storefront, catalog, variants, search, filters, collections, pricing and stock.
- Cart, promotions, shipping address/methods, manual demo payment, order confirmation.
- Customer registration/login, order history, addresses and profile.
- Medusa administrator: catalog, inventory, orders, customers, promotions, regions, shipping options, currencies, tax settings and team access (granular native RBAC is an enterprise feature and is not enabled).
- Postgres persistent data and development uploads; official Medusa workflows.

## Test and development

```bash
docker compose ps
node scripts/smoke.mjs
# Creates a synthetic order; only run on a demo database:
node scripts/smoke.mjs --complete-demo-order
docker compose logs --tail 100 backend storefront
docker compose down # keep volumes
```

Medusa backend and Next.js dev servers are for testing, not public production. The workspace lockfile pins Medusa 2.25.7 and Next.js 16.5.1. The Docker image uses Node 22 and frozen pnpm dependencies. For native development use pnpm 10.11.1 and the upstream instructions in [docs/UPSTREAM.md](docs/UPSTREAM.md).

## Before receiving real orders

Replace the demo products and imagery; confirm branding and policies; configure live payments (e.g. Stripe), taxes, actual shipping rates, return policy, transactional email, and staff permissions. Use HTTPS, durable object storage, production builds, backups, security review and a staging checkout. Manual demo payment is not a card processor. The application is not a live public store.

## License

MIT. Retains the original Medusa copyright and license; development by Mad Mallard Solutions. See [UPSTREAM](docs/UPSTREAM.md), [AGENTS](AGENTS.md), [CONTRIBUTING](CONTRIBUTING.md), [SPRINTS](SPRINTS.md), [BACKLOG](BACKLOG.md), and [RELEASES](RELEASES.md).

## Cloud deployment and resource-constrained local tests

Both storefront and Medusa backend can run on Render using the existing Neon database and Redis-compatible Key Value. See [cloud deployment](docs/CLOUD.md) for the reproducible setup. [Vercel deployment](docs/VERCEL.md) is an optional alternative for the storefront. If the local Docker VM is short of memory, keep backend/database in Docker and run the storefront on the host via `./scripts/native-storefront.sh`. The port and database are unchanged.

GitHub dependency alerts must be reviewed and remediated before public deployment. This demo retains the official starter lockfile.

For a portable cloud installation, see [cloud deployment](docs/CLOUD.md).
