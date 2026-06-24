# ADR 003: Routing Provider Strategy

Context: The app needs live routing and independent validation while avoiding unsupported Waze assumptions.

Options considered: Google only, TomTom only, multi-provider with Waze routing, Google primary plus TomTom validation.

Decision: Google Routes API is primary live provider; TomTom is validation provider; VicTraffic is supplementary incident/disruption source; Waze is deep-link only.

Consequences: Provider disagreement can be measured without averaging blindly. Waze links carry recalculation disclosure.

Rejected options: Unofficial Waze routing and scraped map pages.

Risks: Google and TomTom credentials/pricing are external blockers for live verification.

Rollback path: Keep Demo Mode and Offline Metadata Mode operational when live providers are unavailable.
