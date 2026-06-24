# Melbourne Live-Traffic Commute Optimiser

A runnable Next.js application for comparing Melbourne driving commute routes by travel time, arrival reliability, tolls, fuel, cash cost, generalised cost, incidents, stops, and user preferences.

## Features

- Zero-key Demo Mode with application-owned synthetic Melbourne fixtures.
- Editable origin, destination, gym stop, optimisation preset, and local weights.
- Ranked route alternatives, map, comparison table, leg inspector, directions, toll/fuel/cost model, and arrive-by calculation.
- Provider adapters for Google Routes API and TomTom with honest credential-gated health.
- Waze and Google Maps launch links with Waze recalculation disclosure.
- CSV and JSON exports.
- Diagnostics page at `/test-bench`.
- Unit, integration, contract, and Playwright e2e tests.
- Dockerfile, Compose file, CI workflow, release archive script, and checksum generation.

## Screenshots

Screenshots are generated from the running app into `docs/screenshots/` during browser verification.

## Demo Mode

Demo Mode is active by default and needs no API keys. It uses `fixtures/melbourne_morning_grid.json` and related synthetic fixtures. Demo values are not live traffic, not official toll quotes, and not provider responses.

## Live Mode Setup

Copy `.env.example` to `.env` and fill only the providers you intend to use:

- `GOOGLE_MAPS_SERVER_KEY`: server-side key for Google Routes, Geocoding, Places as needed.
- `NEXT_PUBLIC_GOOGLE_MAPS_BROWSER_KEY`: restricted browser key for Google Maps JavaScript rendering of Google-derived geometry.
- `TOMTOM_API_KEY`: validation provider key.
- `VICTORIA_OPEN_DATA_API_KEY`: optional Transport Victoria data token if current portal access requires it.

Restrict browser keys by HTTP referrer and API. Restrict server keys by API and deployment identity/IP where possible.

## Local Commands

Use the bundled Codex runtime if system Node is old:

```bash
export PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin:$PATH"
pnpm install
pnpm dev
```

Open `http://127.0.0.1:3000`.

Linux user-facing edits should use `gedit`, for example:

```bash
gedit .env
```

## Verification Commands

```bash
pnpm validate:env
pnpm fixtures:validate
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm test:e2e
pnpm build
pnpm test:live
pnpm release
```

## Docker

```bash
cp .env.example .env
docker compose up --build
```

The app listens on `http://127.0.0.1:3000`.

## Production Build

```bash
pnpm build
pnpm start
```

## API Cost Warning

Live route searches, alternatives, matrices, tolls, traffic-aware polylines, Places, Geocoding, and validation provider calls can incur provider charges. Time sweeps multiply request counts. Demo Mode makes no provider requests.

## Troubleshooting

- If Node is too old, use the bundled runtime path shown above or install Node 24.
- If live providers show unavailable, verify `.env` contains keys and that APIs are enabled.
- If browser maps for Google live geometry do not render, verify the browser key and referrer/API restrictions.
- If Playwright cannot run, install browser dependencies or run unit/integration/contract tests first.

## Security Notes

- `.env` is ignored by Git.
- Provider keys are reported as configured/not configured only.
- Live provider errors are translated into safe typed messages.
- No raw protected provider payloads are bundled in fixtures.

## Limitations

See `docs/06_LIMITATIONS.md`.
