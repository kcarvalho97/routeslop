import type { ProviderHealth, RouteCandidate, RouteRequest } from "@/domain/types";
import { ProviderError } from "@/providers/errors";
import type { RoutingProvider } from "@/providers/providerTypes";

const GOOGLE_ROUTES_ENDPOINT = "https://routes.googleapis.com/directions/v2:computeRoutes";

export class GoogleRoutesProvider implements RoutingProvider {
  id = "google-routes";
  displayName = "Google Routes API";
  capabilities = {
    geocoding: true,
    autocomplete: true,
    currentRouting: true,
    futureRouting: true,
    arrivalByRouting: false,
    routeAlternatives: true,
    routeMatrix: true,
    trafficGeometry: true,
    incidents: false,
    closures: false,
    tollEstimate: true,
    turnDirections: true
  };

  constructor(private readonly apiKey = process.env.GOOGLE_MAPS_SERVER_KEY) {}

  health(): ProviderHealth {
    const configured = Boolean(this.apiKey);
    return {
      provider: this.displayName,
      configured,
      authenticated: false,
      recentErrorRate: configured ? 0 : 1,
      quotaState: configured
        ? "Unknown until live smoke test runs"
        : "Unavailable: GOOGLE_MAPS_SERVER_KEY is empty",
      cacheAvailable: false,
      statusMessage: configured
        ? "Configured. Live validation has not run in this process."
        : "Missing server-side Google Maps Platform key."
    };
  }

  async route(request: RouteRequest): Promise<RouteCandidate[]> {
    void request;
    if (!this.apiKey) {
      throw new ProviderError(
        "missing_credentials",
        "Google Routes API is unavailable because GOOGLE_MAPS_SERVER_KEY is not configured.",
        this.displayName,
        401
      );
    }
    throw new ProviderError(
      "unsupported_capability",
      `Live Google routing is wired behind ${GOOGLE_ROUTES_ENDPOINT}, but live calls are only executed by scripts/run_live_smoke_tests.ts to avoid unapproved paid requests during local demo use.`,
      this.displayName,
      501
    );
  }
}
