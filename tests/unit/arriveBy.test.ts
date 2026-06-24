import { describe, expect, it } from "vitest";
import { loadDefaultScenario } from "@/domain/defaultScenario";
import { solveArriveBy } from "@/routing/arriveBy";

describe("arrive-by solver", () => {
  it("returns latest safe departure with sampled resolution", () => {
    const scenario = loadDefaultScenario();
    const result = solveArriveBy(scenario.routes[0], [], "2026-06-24T08:00:00+10:00", 10, 10);
    expect(result.impossible).toBe(false);
    expect(result.latestSafeDeparture).toBeDefined();
    expect(result.sampledResolutionMinutes).toBe(10);
  });

  it("warns when gym schedule is impossible", () => {
    const scenario = loadDefaultScenario({ gymEnabled: true });
    const result = solveArriveBy(
      scenario.routes[0],
      scenario.stops,
      "2026-06-24T07:00:00+10:00",
      10,
      10
    );
    expect(result.impossible).toBe(true);
    expect(result.warning).toContain("impossible");
  });
});
