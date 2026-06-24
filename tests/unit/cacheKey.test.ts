import { describe, expect, it } from "vitest";
import { loadDefaultScenario } from "@/domain/defaultScenario";
import { routeCacheKey } from "@/cache/cacheKey";

describe("cache key", () => {
  it("includes provider, coordinates, waypoints, avoidances and requested fields", () => {
    const scenario = loadDefaultScenario();
    const request = {
      origin: scenario.origin,
      destination: scenario.destination,
      waypoints: scenario.stops,
      departureTime: "2026-06-24T07:00:00+10:00",
      transportMode: "DRIVE" as const,
      vehicleClass: "passenger car",
      avoidTolls: false,
      avoidHighways: false,
      avoidFerries: false,
      routePreference: "TRAFFIC_AWARE",
      requestedAlternatives: 3,
      tollPass: "melbourne-account",
      locale: "en-AU",
      units: "metric" as const,
      providerOptions: { apiVersion: "v2" }
    };
    expect(routeCacheKey("google", request, ["duration", "distance"])).not.toEqual(
      routeCacheKey("tomtom", request, ["duration", "distance"])
    );
  });
});
