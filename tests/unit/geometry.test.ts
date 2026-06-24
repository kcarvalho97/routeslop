import { describe, expect, it } from "vitest";
import { loadDefaultScenario } from "@/domain/defaultScenario";
import { areGeometriesSimilar, dedupeRoutes, geometryFingerprint } from "@/routing/geometry";

describe("geometry helpers", () => {
  it("creates fingerprints and identifies similar geometry", () => {
    const scenario = loadDefaultScenario();
    const route = scenario.routes[0];
    expect(geometryFingerprint(route.geometry)).toContain(",");
    expect(areGeometriesSimilar(route.geometry, route.geometry)).toBe(true);
  });

  it("deduplicates near-identical routes", () => {
    const scenario = loadDefaultScenario();
    const duplicated = dedupeRoutes([scenario.routes[0], { ...scenario.routes[0], id: "copy" }]);
    expect(duplicated).toHaveLength(1);
  });
});
