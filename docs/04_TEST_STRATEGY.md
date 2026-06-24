# Test Strategy

Commands:

- `pnpm fixtures:validate`
- `pnpm test:unit`
- `pnpm test:integration`
- `pnpm test:contract`
- `pnpm test:e2e`
- `pnpm test:live`
- `pnpm build`

Unit coverage targets focus on cost calculations, scoring, arrive-by logic, toll rules, cache keys, and route geometry.

Provider contract tests are fixture-backed and do not make paid network calls by default.

E2E tests run in Demo Mode and assert user-visible outcomes.

Live smoke tests are credential-aware. Missing credentials are reported as unavailable, not passed.
