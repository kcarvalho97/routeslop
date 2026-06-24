# ADR 005: Toll Model

Context: Melbourne toll prices are effective-dated and operator-specific.

Options considered: Provider estimates only, static hardcoded constants, effective-dated official schedule framework.

Decision: Use an effective-dated toll framework with demo schedule examples and discrepancy states.

Consequences: The app can explain official schedule calculation versus provider estimate and avoid false precision.

Rejected options: Assuming EastLink is a fraction of CityLink or embedding undated permanent constants.

Risks: Exact section matching and cap rules require official source maintenance.

Rollback path: Mark tolls as provider-estimate-only or unavailable if official schedule matching is uncertain.
