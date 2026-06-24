import { describe, expect, it } from "vitest";
import { loadDefaultScenario } from "@/domain/defaultScenario";
import { DemoProvider } from "@/providers/demoProvider";
import { ProviderError } from "@/providers/errors";
import { GoogleRoutesProvider } from "@/providers/googleProvider";
import { TomTomProvider } from "@/providers/tomtomProvider";

function request() {
  const scenario = loadDefaultScenario();
  return {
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
    providerOptions: {}
  };
}

describe("provider contracts", () => {
  it("demo provider returns canonical route candidates", async () => {
    const routes = await new DemoProvider().route(request());
    expect(routes[0].provider).toBe("Synthetic Demo");
    expect(routes[0].displayPolicy.renderer).toBe("demo-maplibre-osm");
  });

  it("live providers report missing credentials honestly", async () => {
    await expect(new GoogleRoutesProvider("").route(request())).rejects.toBeInstanceOf(
      ProviderError
    );
    await expect(new TomTomProvider("").route(request())).rejects.toBeInstanceOf(ProviderError);
  });
});
