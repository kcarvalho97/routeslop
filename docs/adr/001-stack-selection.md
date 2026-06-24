# ADR 001: Stack Selection

Context: The app needs a full-stack TypeScript UI, server-side provider calls, tests, Docker packaging, and strong typing.

Options considered: Next.js App Router, Vite SPA plus custom server, Python/FastAPI sidecar.

Decision: Next.js App Router with TypeScript strict mode.

Consequences: One codebase covers UI and API routes. Provider credentials can remain server-side. The bundled Node 24 runtime is required locally.

Rejected options: Vite SPA lacks server-side key boundary without another service. Python sidecar is unnecessary for deterministic scoring and toll arithmetic.

Risks: Next.js dependency/tooling weight is higher than a small SPA.

Rollback path: Extract `src/domain`, `src/providers`, and `src/optimisation` into a framework-agnostic package if needed.
