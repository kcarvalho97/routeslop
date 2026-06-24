# Execution Plan

## Milestones

- [x] Workspace reconnaissance and preflight
- [x] Official API/licensing research
- [x] Architecture decisions
- [x] Domain model, demo fixtures, costs, tolls, scoring, arrive-by
- [x] Provider adapter strategy and health reporting
- [x] UI, map, route comparison, exports, diagnostics
- [x] Unit, integration, contract, and e2e test definitions
- [x] Docker, CI, release scripts
- [x] Documentation and traceability
- [x] Dependency install
- [x] Format/lint/type/unit/integration/contract verification
- [x] Browser visual verification and screenshots
- [x] Production build
- [x] Release archive and checksum

## Validation Commands

`pnpm fixtures:validate`
`pnpm format:check`
`pnpm lint`
`pnpm typecheck`
`pnpm test`
`pnpm test:e2e`
`pnpm build`
`pnpm test:live`
`pnpm release`

## Risks

- Local system Node is too old, so use the bundled Codex Node 24 and pnpm 11.
- Docker is not installed in this environment; Dockerfile and compose are delivered, but local Docker build is unavailable here.
- Live provider tests require external credentials and may incur API costs; default live smoke script records unavailable/skipped status instead of making paid calls.

## Recovery Notes

After compaction or interruption, reread `AGENTS.md`, this file, `PROGRESS.md`, `docs/07_REQUIREMENTS_TRACEABILITY.md`, and `git status --short`.
