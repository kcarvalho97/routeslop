import { describe, expect, it } from "vitest";
import { calculateOfficialDemoToll, dayType } from "@/tolls/tollEngine";

describe("toll model", () => {
  it("handles weekday, weekend and public holiday day type", () => {
    expect(dayType("2026-06-24T07:00:00+10:00")).toBe("weekday");
    expect(dayType("2026-06-27T07:00:00+10:00")).toBe("weekend");
    expect(dayType("2026-06-24T07:00:00+10:00", true)).toBe("public-holiday");
  });

  it("detects provider discrepancy", () => {
    const toll = calculateOfficialDemoToll(
      "CityLink",
      "2026-06-24T07:00:00+10:00",
      "passenger car",
      10.1
    );
    expect(toll.status).toBe("discrepancy-detected");
    expect(toll.officialScheduleAud).toBeCloseTo(8.2);
  });
});
