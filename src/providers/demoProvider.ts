import { loadDefaultScenario } from "@/domain/defaultScenario";
import type { ProviderHealth, RouteCandidate, RouteRequest } from "@/domain/types";
import type { RoutingProvider } from "@/providers/providerTypes";

export class DemoProvider implements RoutingProvider {
  id = "demo";
  displayName = "Synthetic Demo";
  capabilities = {
    geocoding: true,
    autocomplete: false,
    currentRouting: true,
    futureRouting: true,
    arrivalByRouting: false,
    routeAlternatives: true,
    routeMatrix: false,
    trafficGeometry: true,
    incidents: true,
    closures: true,
    tollEstimate: true,
    turnDirections: true
  };

  health(): ProviderHealth {
    return {
      provider: this.displayName,
      configured: true,
      authenticated: true,
      lastSuccess: "2026-06-24T00:00:00+10:00",
      averageLatencyMs: 2,
      recentErrorRate: 0,
      quotaState: "Not applicable in Demo Mode",
      cacheAvailable: true,
      statusMessage: "Application-owned synthetic fixture data is available."
    };
  }

  async route(request: RouteRequest): Promise<RouteCandidate[]> {
    const scenario = loadDefaultScenario({
      gymEnabled: request.waypoints.some((stop) => stop.enabled),
      weights: {
        time: 35,
        toll: request.avoidTolls ? 50 : 20,
        fuel: 10,
        distance: 10,
        incident: 10,
        reliability: 10,
        complexity: 5
      },
      originName: request.origin.displayName,
      destinationName: request.destination.displayName
    });
    if (request.avoidTolls) {
      return scenario.routes.filter((route) => route.tolls.length === 0);
    }
    return scenario.routes;
  }
}
