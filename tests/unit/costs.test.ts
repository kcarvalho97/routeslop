import { describe, expect, it } from "vitest";
import { loadDefaultScenario } from "@/domain/defaultScenario";
import { fuelCost, fuelLitres } from "@/optimisation/costs";

describe("cost calculations", () => {
  it("calculates fuel litres and fuel cost without display rounding", () => {
    expect(fuelLitres(44.8, 6.4)).toBeCloseTo(2.8672, 5);
    expect(fuelCost(2.8672, 1.95)).toBeCloseTo(5.59104, 5);
  });

  it("calculates return, weekly, monthly and yearly cash costs", () => {
    const scenario = loadDefaultScenario();
    const route = scenario.routes[0];
    expect(route.cost?.dailyCost).toBeCloseTo((route.cost?.monetaryTotal ?? 0) * 2);
    expect(route.cost?.weeklyCost).toBeCloseTo((route.cost?.dailyCost ?? 0) * 5);
    expect(route.cost?.monthlyCost).toBeCloseTo((route.cost?.weeklyCost ?? 0) * 4.33);
    expect(route.cost?.yearlyCost).toBeCloseTo((route.cost?.dailyCost ?? 0) * 230);
  });
});
