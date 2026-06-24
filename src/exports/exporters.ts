import type { Scenario } from "@/domain/types";

export function routeComparisonCsv(scenario: Scenario): string {
  const rows = [
    [
      "Rank",
      "Route",
      "Departure",
      "Arrival",
      "Distance",
      "ETA",
      "Delay",
      "Toll",
      "Fuel",
      "Cash cost",
      "Generalised cost",
      "Reliability",
      "Incidents",
      "Provider",
      "Freshness"
    ],
    ...scenario.routes.map((route) => [
      route.scores?.rank ?? "",
      route.summary,
      route.departureTime,
      route.arrivalTime,
      route.distanceKm.toFixed(1),
      route.trafficAdjustedMinutes.toFixed(0),
      route.trafficDelayMinutes.toFixed(0),
      (route.cost?.tollCost ?? 0).toFixed(2),
      (route.cost?.fuelCost ?? 0).toFixed(2),
      (route.cost?.monetaryTotal ?? 0).toFixed(2),
      (route.cost?.generalisedCost ?? 0).toFixed(2),
      `${Math.round(route.confidence * 100)}%`,
      route.incidents.length,
      route.provider,
      route.freshness
    ])
  ];
  return rows
    .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))
    .join("\n");
}

export function scenarioJson(scenario: Scenario): string {
  return JSON.stringify(scenario, null, 2);
}
