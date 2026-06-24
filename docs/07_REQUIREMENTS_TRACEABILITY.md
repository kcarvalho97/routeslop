# Requirements Traceability

The prompt contains a broad one-shot product specification. This release maps the achievable local MVP and evidence as follows.

| Requirement area         | Implementation                                                                       | Tests/evidence                            | Status                                                  |
| ------------------------ | ------------------------------------------------------------------------------------ | ----------------------------------------- | ------------------------------------------------------- |
| Workspace reconnaissance | `docs/00_WORKSPACE_ASSESSMENT.md`                                                    | `PROGRESS.md`                             | Implemented                                             |
| API research             | `docs/01_API_RESEARCH_MATRIX.md`                                                     | Official URLs and access date             | Implemented                                             |
| ADRs                     | `docs/adr/*.md`                                                                      | Documentation review                      | Implemented                                             |
| Demo Mode zero keys      | `src/domain/defaultScenario.ts`, `fixtures/*`, `src/components/CommuteApp.tsx`       | `tests/integration/scenario.test.ts`, e2e | Implemented                                             |
| Canonical domain model   | `src/domain/types.ts`                                                                | fixture validation                        | Implemented                                             |
| Provider adapters        | `src/providers/*`                                                                    | `tests/contract/providers.test.ts`        | Implemented                                             |
| Live Mode                | `src/providers/googleProvider.ts`, `src/providers/tomtomProvider.ts`, `.env.example` | `scripts/run_live_smoke_tests.ts`         | Credential-gated                                        |
| Optimisation             | `src/optimisation/scoring.ts`                                                        | `tests/unit/scoring.test.ts`              | Implemented                                             |
| Costs                    | `src/optimisation/costs.ts`                                                          | `tests/unit/costs.test.ts`                | Implemented                                             |
| Arrive-by/gym            | `src/routing/arriveBy.ts`, UI gym control                                            | `tests/unit/arriveBy.test.ts`, e2e        | Implemented                                             |
| Tolls                    | `src/tolls/tollEngine.ts`                                                            | `tests/unit/tolls.test.ts`                | Framework implemented; official updater not implemented |
| Map display              | `src/components/CommuteApp.tsx` SVG demo map                                         | e2e screenshots                           | Implemented for synthetic demo geometry                 |
| Exports                  | `src/exports/exporters.ts`, `/api/routes?export=`                                    | `tests/integration/scenario.test.ts`      | Implemented                                             |
| Diagnostics              | `/test-bench`, `/api/health`                                                         | e2e diagnostics test                      | Implemented                                             |
| Security                 | `.env.example`, provider errors, redacted env status                                 | `scripts/validate_env.ts`                 | Implemented                                             |
| Docker                   | `Dockerfile`, `docker-compose.yml`                                                   | local Docker unavailable                  | Assets delivered; local verification unavailable        |
| Release                  | `scripts/create_release.ts`                                                          | archive/checksum after command            | Pending execution                                       |
