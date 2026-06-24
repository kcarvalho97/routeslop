import { getDay } from "date-fns";
import type { RouteCandidate, TollResult } from "@/domain/types";
import { calculatedProvenance, provenance } from "@/provenance/provenance";

export interface TollRule {
  operator: string;
  road: string;
  section: string;
  direction: string;
  vehicleClass: string;
  weekdayAud: number;
  weekendAud: number;
  effectiveStart: string;
  effectiveEnd?: string;
  source: string;
}

export const demoTollRules: TollRule[] = [
  {
    operator: "Transurban",
    road: "CityLink",
    section: "Bolte Bridge / Tullamarine corridor synthetic section",
    direction: "northbound",
    vehicleClass: "passenger car",
    weekdayAud: 8.2,
    weekendAud: 8.2,
    effectiveStart: "2026-04-01",
    effectiveEnd: "2026-06-30",
    source: "Linkt pricing page verified 2026-06-24; exact section matching unavailable in demo"
  },
  {
    operator: "ConnectEast",
    road: "EastLink",
    section: "Ringwood to Monash synthetic section",
    direction: "northbound",
    vehicleClass: "passenger car",
    weekdayAud: 5.9,
    weekendAud: 4.72,
    effectiveStart: "2025-07-01",
    effectiveEnd: "2026-06-30",
    source: "EastLink toll calculator verified 2026-06-24; synthetic demo section"
  }
];

export function dayType(
  dateIso: string,
  publicHoliday = false
): "weekday" | "weekend" | "public-holiday" {
  if (publicHoliday) return "public-holiday";
  const day = getDay(new Date(dateIso));
  return day === 0 || day === 6 ? "weekend" : "weekday";
}

export function calculateOfficialDemoToll(
  road: string,
  dateIso: string,
  vehicleClass: string,
  providerEstimateAud?: number
): TollResult {
  const rule = demoTollRules.find(
    (item) => item.road === road && item.vehicleClass === vehicleClass
  );
  if (!rule) {
    return {
      road,
      operator: "Unavailable",
      section: "Unknown",
      direction: "Unknown",
      providerEstimateAud,
      officialScheduleAud: undefined,
      effectiveDate: dateIso.slice(0, 10),
      vehicleClass,
      passAssumption: "User configured",
      dayType: dayType(dateIso),
      capApplied: false,
      totalAud: providerEstimateAud ?? 0,
      confidence: providerEstimateAud === undefined ? 0.2 : 0.45,
      status:
        providerEstimateAud === undefined
          ? "road-detected-price-unavailable"
          : "provider-estimate-only",
      provenance: provenance("Unavailable", "Local toll model", 0.3, {
        warning: "No official schedule rule matched this detected road."
      })
    };
  }
  const type = dayType(dateIso);
  const official = type === "weekday" ? rule.weekdayAud : rule.weekendAud;
  const discrepancy =
    providerEstimateAud !== undefined &&
    Math.abs(providerEstimateAud - official) > Math.max(0.15, official * 0.04);

  return {
    road: rule.road,
    operator: rule.operator,
    section: rule.section,
    direction: rule.direction,
    providerEstimateAud,
    officialScheduleAud: official,
    effectiveDate: rule.effectiveStart,
    vehicleClass,
    passAssumption: "Melbourne account/pass assumption",
    dayType: type,
    capApplied: false,
    totalAud: providerEstimateAud ?? official,
    confidence: discrepancy ? 0.55 : 0.72,
    status:
      providerEstimateAud === undefined
        ? "official-schedule-only"
        : discrepancy
          ? "discrepancy-detected"
          : "confirmed",
    provenance: {
      ...calculatedProvenance(
        "Effective-dated demo toll schedule matched by declared synthetic road section"
      ),
      sourceId: rule.source,
      label: "Official Schedule"
    }
  };
}

export function applyTollDiscrepancy(route: RouteCandidate): RouteCandidate {
  const recalculated = route.tolls.map((toll) =>
    calculateOfficialDemoToll(
      toll.road,
      route.departureTime,
      toll.vehicleClass,
      toll.providerEstimateAud
    )
  );
  return { ...route, tolls: recalculated };
}
