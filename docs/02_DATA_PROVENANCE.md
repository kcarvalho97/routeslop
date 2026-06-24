# Data Provenance

Every route candidate carries route-level provenance and a display policy. Demo Mode uses `Synthetic Demo` labels and application-owned simplified geometry.

Live Mode rules:

- Google-derived geometry must be displayed with a Google-compatible renderer.
- Provider geometry is not exported unless the candidate display policy permits it.
- Provider payloads are not cached unless provider terms permit the content class and retention window.
- Provider failures are translated to typed errors without exposing secrets.

Offline Metadata Mode:

- Supports local re-scoring and cost recalculation from application-owned or permitted cached metadata.
- Must label stale data as `Stale Cache` and never claim live traffic.
