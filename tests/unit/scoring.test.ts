import { describe, expect, it } from "vitest";
import { loadDefaultScenario } from "@/domain/defaultScenario";
import { normaliseWeights, scoreRoutes } from "@/optimisation/scoring";

describe("optimisation scoring", () => {
  it("normalises equal zero weights safely", () => {
    const weights = normaliseWeights({
      time: 0,
      toll: 0,
      fuel: 0,
      distance: 0,
      incident: 0,
      reliability: 0,
      complexity: 0
    });
    expect(Object.values(weights).reduce((sum, value) => sum + value, 0)).toBeCloseTo(1);
  });

  it("deterministically ranks routes and marks Pareto routes", () => {
    const scenario = loadDefaultScenario();
    const ranked = scoreRoutes(scenario.routes, scenario.weights);
    expect(ranked.map((route) => route.scores?.rank)).toEqual([1, 2, 3]);
    expect(ranked.some((route) => route.scores?.paretoOptimal)).toBe(true);
  });

  it("zero toll preference moves zero-toll route upward", () => {
    const scenario = loadDefaultScenario();
    const ranked = scoreRoutes(scenario.routes, {
      time: 1,
      toll: 100,
      fuel: 1,
      distance: 1,
      incident: 1,
      reliability: 1,
      complexity: 1
    });
    expect(ranked[0].tolls.length).toBe(0);
  });
});
