# AI Commerce Agent - Core MVP Skeleton

This repository contains Phase 1 architecture skeleton for:
- API-first backend
- Visual search orchestration
- Agent decision layer
- Store connectors (Amazon/Noon/AliExpress)
- X/Telegram automation baseline
- Admin dashboard shell

## Quick Start
1. Copy `.env.example` to `.env` and fill credentials.
2. Run infrastructure:
   - `docker compose up -d`
3. Install dependencies:
   - `npm install`
4. Run database migrations:
   - `npm run db:migrate -w @app/api`
5. Start backend:
   - `npm run dev`
6. Start dashboard (separate terminal):
   - `npm run dev:admin`

If migrations fail because PostgreSQL user/database are missing, follow:
- `docs/operations/06-local-db-bootstrap.md`

## Workspace Layout
- `apps/api`: backend API + workers skeleton.
- `apps/admin`: admin dashboard skeleton.
- `packages/shared`: shared types/contracts.
- `docs`: scope, architecture, and delivery plans.

## Next Implementation Steps
- Add persistent store/link/blacklist/alerts entities.
- Replace store connector mocks with real parsers.
- Implement X/Telegram queue workers with retries.
- Add auth and role-based access for admin endpoints.
