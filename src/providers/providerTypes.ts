import type { ProviderHealth, RouteCandidate, RouteRequest } from "@/domain/types";

export interface ProviderCapabilities {
  geocoding: boolean;
  autocomplete: boolean;
  currentRouting: boolean;
  futureRouting: boolean;
  arrivalByRouting: boolean;
  routeAlternatives: boolean;
  routeMatrix: boolean;
  trafficGeometry: boolean;
  incidents: boolean;
  closures: boolean;
  tollEstimate: boolean;
  turnDirections: boolean;
}

export interface RoutingProvider {
  id: string;
  displayName: string;
  capabilities: ProviderCapabilities;
  health(): ProviderHealth;
  route(request: RouteRequest): Promise<RouteCandidate[]>;
}
