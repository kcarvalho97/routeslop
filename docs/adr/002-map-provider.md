# ADR 002: Map Provider

Context: Provider-derived map content has display restrictions.

Options considered: Google Maps for all routes, MapLibre/OSM for all routes, provider-compatible display policy.

Decision: Use an explicit display policy per route. Synthetic demo geometry renders in the app-owned SVG map. Google-derived live geometry must use Google Maps unless terms permit otherwise.

Consequences: Demo Mode is legal and keyless. Live Mode can avoid cross-provider overlay violations.

Rejected options: Rendering Google-derived polylines on an OSM/MapLibre map by default.

Risks: Live map renderer work remains credential-dependent.

Rollback path: Restrict live provider display to numeric cards until a compatible map key and renderer are configured.
