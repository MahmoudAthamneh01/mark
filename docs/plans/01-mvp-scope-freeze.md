# MVP Scope Freeze (Phase 1)

## Project Goal
Build an API-first autonomous product discovery platform with visual search, social relevancy signals, automation on X/Telegram, affiliate link conversion, and an admin dashboard.

## Fixed Scope (In Budget)
- Backend architecture: Node.js + TypeScript, modular and scalable.
- Data layer: PostgreSQL + Redis.
- AI visual search flow: image input -> provider call (Alibaba/Qwen or Kimi) -> normalized product candidates.
- Connectors (Phase 1): Amazon, Noon, AliExpress.
- Agent decision layer (controlled autonomy):
  - scoring candidates
  - fallback on failures
  - retry policy
  - safety moderation checks
- Social relevancy layer (cached signals from X/TikTok inputs).
- Dynamic/Affiliate link routing and transformation.
- X automation MVP:
  - mentions handling
  - basic DM scenarios
  - rate-limit aware queue
- Telegram bot MVP:
  - receive images
  - return product links
  - optional channel publishing
- Smart alerts MVP:
  - price drop / availability
  - delivery via DM/Telegram
- Admin dashboard (responsive):
  - stores management
  - links rules management
  - blacklist
  - usage monitoring/logs
- Security baseline:
  - .env secret management
  - daily spending limit
  - provider usage guards

## Out of Scope (Phase 2+)
- Deep multi-scenario DM automation.
- Complex TikTok scraping pipelines.
- B2B integrations (Salla/Zid/wholesale).
- Advanced autonomous self-healing orchestration.
- Production-scale load/performance testing.

## Non-Functional Targets
- Clean code and modular architecture.
- Fast repeated responses through Redis caching.
- Observability: structured logs + usage counters.
- Extensibility: new store connector should be added as isolated module.

## Acceptance Criteria (Phase 1)
- Core APIs run locally and in staging.
- End-to-end flow works: image -> candidate search -> affiliate link -> response.
- X mentions and Telegram bot basic flow work with rate limits respected.
- Dashboard can manage stores/rules/blacklist and view usage.
- Spending limit blocks/soft-fails safely when threshold is exceeded.
