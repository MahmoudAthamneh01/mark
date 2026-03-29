# Operations, Cost Guardrails, and Support

## API and Platform Policy
- Use official APIs for X and Telegram.
- Respect platform policies and rate limits.
- Use queue-based processing to avoid burst violations.

## Estimated Monthly Runtime Cost (MVP Launch)
- VPS baseline: 20-40 USD/month (single-node practical start).
- Higher reliability setup: 40-80 USD/month.
- Domain + SSL: domain cost varies, SSL can be free (LetsEncrypt).
- AI usage: variable by daily image volume and model choice.

## Cost Control Mechanisms
- Daily spending limit at system level.
- Provider-specific usage budget checks.
- Cache-first strategy for repeated queries.
- Usage dashboard with daily trend tracking.

## 3-Month Support Scope (Post-Delivery)
Included:
- Bug fixes in delivered code.
- Integration fixes for agreed MVP integrations.
- Stability/performance tweaks for real defects.

Excluded:
- New features.
- New platforms/stores.
- Scope change requests.

## Risk Register (Top Items)
- External API policy changes (X/provider pricing).
- Delayed credential access causing schedule slips.
- Connector fragility due to store-side structure changes.

## Mitigation
- Adapter abstraction and fallback paths.
- Early credential checklist and staged testing.
- Connector health checks and quick patch workflow.
