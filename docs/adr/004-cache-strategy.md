# ADR 004: Cache Strategy

Context: Routing APIs have quota, cost, and storage restrictions.

Options considered: No cache, address-only cache, provider-aware cache keys with legal display policy.

Decision: Implement provider-aware cache key construction. Do not persist provider content until terms permit the content class.

Consequences: Cache identity includes coordinates, waypoints, time bucket, avoidances, provider version, locale, vehicle class, toll pass, and requested fields.

Rejected options: Address-only keys and hidden stale fallback.

Risks: Conservative caching may increase live API calls.

Rollback path: Add SQLite metadata cache per provider after legal retention windows are configured.
