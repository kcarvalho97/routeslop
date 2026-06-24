import type { RouteRequest } from "@/domain/types";

export function routeCacheKey(
  provider: string,
  request: RouteRequest,
  requestedFields: string[]
): string {
  const payload = {
    provider,
    origin: request.origin.coordinate,
    destination: request.destination.coordinate,
    waypoints: request.waypoints.map((stop) => ({
      coordinate: stop.location.coordinate,
      sequence: stop.sequence,
      stopover: stop.stopover,
      enabled: stop.enabled
    })),
    departureBucket: request.departureTime.slice(0, 15),
    trafficMode: request.routePreference,
    avoid: {
      tolls: request.avoidTolls,
      highways: request.avoidHighways,
      ferries: request.avoidFerries
    },
    vehicleClass: request.vehicleClass,
    tollPass: request.tollPass,
    locale: request.locale,
    requestedFields: [...requestedFields].sort(),
    providerApiVersion: request.providerOptions.apiVersion ?? "unknown"
  };
  return Buffer.from(JSON.stringify(payload)).toString("base64url");
}
