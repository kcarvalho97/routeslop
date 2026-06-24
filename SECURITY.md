# Security

Do not commit `.env`, API keys, raw protected provider payloads, or unrestricted diagnostics.

Secrets:

- Keep `GOOGLE_MAPS_SERVER_KEY`, `TOMTOM_API_KEY`, and `VICTORIA_OPEN_DATA_API_KEY` server-side.
- Use `NEXT_PUBLIC_GOOGLE_MAPS_BROWSER_KEY` only for browser-rendering APIs that require a restricted browser key.
- Restrict browser keys by HTTP referrer and API.
- Restrict server keys by API and deployment identity/IP where supported.

Logging:

- Log provider name, operation, latency, cache status, and typed error class.
- Do not log secrets, sensitive headers, or unnecessary personal saved-location data.

Known limitations:

- This MVP stores scenario changes in memory and exports. Cloud sync is not implemented.
- Live smoke tests are unavailable without credentials.

Report vulnerabilities privately to the repository owner.
