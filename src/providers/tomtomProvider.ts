import type { ProviderHealth, RouteCandidate, RouteRequest } from "@/domain/types";
import { ProviderError } from "@/providers/errors";
import type { RoutingProvider } from "@/providers/providerTypes";

export class TomTomProvider implements RoutingProvider {
  id = "tomtom";
  displayName = "TomTom Routing / Traffic APIs";
  capabilities = {
    geocoding: false,
    autocomplete: false,
    currentRouting: true,
    futureRouting: true,
    arrivalByRouting: true,
    routeAlternatives: true,
    routeMatrix: true,
    trafficGeometry: true,
    incidents: true,
    closures: true,
    tollEstimate: false,
    turnDirections: true
  };

  constructor(private readonly apiKey = process.env.TOMTOM_API_KEY) {}

  health(): ProviderHealth {
    const configured = Boolean(this.apiKey);
    return {
      provider: this.displayName,
      configured,
      authenticated: false,
      recentErrorRate: configured ? 0 : 1,
      quotaState: configured
        ? "Unknown until live smoke test runs"
        : "Unavailable: TOMTOM_API_KEY is empty",
      cacheAvailable: false,
      statusMessage: configured ? "Configured as validation provider." : "Missing TomTom API key."
    };
  }

  async route(request: RouteRequest): Promise<RouteCandidate[]> {
    void request;
    if (!this.apiKey) {
      throw new ProviderError(
        "missing_credentials",
        "TomTom validation is unavailable because TOMTOM_API_KEY is not configured.",
        this.displayName,
        401
      );
    }
    throw new ProviderError(
      "unsupported_capability",
      "TomTom live validation is executed by scripts/run_live_smoke_tests.ts, not during demo-mode UI requests.",
      this.displayName,
      501
    );
  }
}
