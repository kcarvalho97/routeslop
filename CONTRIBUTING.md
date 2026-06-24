# Contributing

Run before submitting changes:

```bash
pnpm fixtures:validate
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Provider integrations must use official APIs and must not add scraped or reverse-engineered data sources. Any new provider-derived field needs provenance and display/export policy handling.
