# Repository Instructions

Mission: deliver a runnable Melbourne Live-Traffic Commute Optimiser that is honest about live-data availability, API licensing, toll assumptions, and demo provenance.

Architecture boundaries:

- Use Next.js App Router and TypeScript for UI, route handlers, provider adapters, optimisation, tolls, and exports.
- Keep provider-specific response objects out of UI components. UI consumes canonical `src/domain/types.ts` models.
- Keep server-side keys server-side. Browser keys must be restricted and explicitly documented.
- Demo Mode must use only application-owned synthetic fixtures under `fixtures/`.

Required commands:

- Install: `pnpm install`
- Validate fixtures: `pnpm fixtures:validate`
- Lint/type/test/build: `pnpm lint && pnpm typecheck && pnpm test && pnpm build`
- E2E: `pnpm test:e2e`
- Live smoke: `pnpm test:live`
- Release: `pnpm release`

Security and truth rules:

- Never commit secrets or raw protected provider payloads.
- Never claim live routing, live traffic, official toll values, or provider agreement unless a credentialed request was executed and evidence is recorded.
- Do not scrape Google Maps, Waze, protected map tiles, or unofficial routing APIs.
- Use `gedit` in user-facing Linux editing instructions.

Definition of done:

- Demo app runs with zero keys.
- Fixtures validate.
- Automated tests and production build run or are honestly reported with evidence.
- Docker assets, docs, release archive, checksum, and verification reports exist.

Generated-file policy:

- `artifacts/verification/` stores concise evidence reports.
- `artifacts/release/` stores packaged releases and checksums.
- Do not edit `.next/`, `node_modules/`, or coverage output manually.

Plan and evidence logs:

- Execution plan: `PLANS.md`
- Progress log: `PROGRESS.md`
- Traceability: `docs/07_REQUIREMENTS_TRACEABILITY.md`
- Verification evidence: `docs/08_VERIFICATION_EVIDENCE.md`
