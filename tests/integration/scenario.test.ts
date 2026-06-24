import { describe, expect, it } from "vitest";
import { loadDefaultScenario } from "@/domain/defaultScenario";
import { routeComparisonCsv, scenarioJson } from "@/exports/exporters";

describe("scenario integration", () => {
  it("loads, validates, scores and exports the default scenario", () => {
    const scenario = loadDefaultScenario();
    expect(scenario.routes).toHaveLength(3);
    expect(scenario.routes[0].cost?.fuelCost).toBeGreaterThan(0);
    expect(routeComparisonCsv(scenario)).toContain("Rank");
    expect(JSON.parse(scenarioJson(scenario)).routes[0].scores.rank).toBe(1);
  });

  it("supports arbitrary changed labels without default-route coupling", () => {
    const scenario = loadDefaultScenario({ originName: "Frankston", destinationName: "Werribee" });
    expect(scenario.origin.formattedAddress).toContain("Frankston");
    expect(scenario.destination.formattedAddress).toContain("Werribee");
    expect(scenario.routes.length).toBeGreaterThan(0);
  });
});
