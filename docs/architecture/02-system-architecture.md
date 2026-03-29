# System Architecture (Phase 1)

## High-Level Components
1. API Gateway Layer
- Auth, validation, request shaping, rate limits.

2. Core Services
- Search Service (visual query orchestration)
- Agent Service (decision/scoring/fallback)
- Social Signal Service (X/TikTok cached relevancy)
- Link Brain Service (affiliate transformation, blacklist)
- Alert Service (price/availability rules + dispatch)

3. Integrations Layer
- AI Provider Adapter (Alibaba/Qwen/Kimi)
- Store Connectors (Amazon, Noon, AliExpress)
- X Connector (mentions/basic DM)
- Telegram Connector (bot + channel publishing)

4. Infrastructure Layer
- PostgreSQL: persistent entities
- Redis: cache, queues, short-lived state, rate limiting windows
- Worker Processes: async jobs/retries

5. Admin Dashboard
- Manage stores, routing rules, blacklist, feature flags, and consumption views.

## Data Flow (Visual Search)
1. User sends image.
2. API validates input + checks spending guard.
3. Search Service requests AI extraction from Provider Adapter.
4. Agent Service selects search strategy and store connector order.
5. Connector responses are normalized and ranked.
6. Link Brain converts to affiliate links and applies blacklist rules.
7. Response is cached and returned.
8. Usage counters and logs are recorded.

## Caching Strategy
- Key by perceptual hash/query signature.
- TTL by data type:
  - visual interpretation: medium TTL
  - store response: short-to-medium TTL
  - social signals: short TTL
- Cache invalidation on explicit blacklist/rule updates.

## Security and Cost Controls
- Secrets only through environment variables.
- Daily spend guard per provider + global.
- Provider call budget check before execution.
- Graceful fallback mode when budget exceeded.

## Scalability Direction
- Add connectors as independent modules.
- Split workers from API runtime.
- Optional move to managed DB/Redis and separate staging/production.
