import type { RouteCandidate, Weights } from "@/domain/types";

const scoreKeys = [
  "time",
  "toll",
  "fuel",
  "distance",
  "incident",
  "reliability",
  "complexity"
] as const;

type ScoreKey = (typeof scoreKeys)[number];

export function normaliseWeights(weights: Weights): Weights {
  const total = scoreKeys.reduce((sum, key) => sum + weights[key], 0);
  if (total === 0) {
    return {
      time: 1 / 7,
      toll: 1 / 7,
      fuel: 1 / 7,
      distance: 1 / 7,
      incident: 1 / 7,
      reliability: 1 / 7,
      complexity: 1 / 7
    };
  }
  return Object.fromEntries(scoreKeys.map((key) => [key, weights[key] / total])) as Weights;
}

function normalise(values: number[]): number[] {
  const min = Math.min(...values);
  const max = Math.max(...values);
  if (max === min) return values.map(() => 0);
  return values.map((value) => (value - min) / (max - min));
}

function rawMetric(route: RouteCandidate, key: ScoreKey): number {
  switch (key) {
    case "time":
      return route.trafficAdjustedMinutes;
    case "toll":
      return route.cost?.tollCost ?? route.tolls.reduce((sum, toll) => sum + toll.totalAud, 0);
    case "fuel":
      return route.cost?.fuelCost ?? route.distanceKm * 0.1;
    case "distance":
      return route.distanceKm;
    case "incident":
      return route.incidents.length;
    case "reliability":
      return 1 - route.confidence;
    case "complexity":
      return route.manoeuvres.length + route.legs.length * 0.7;
  }
}

export function markPareto(routes: RouteCandidate[]): Set<string> {
  const dominated = new Set<string>();
  for (const route of routes) {
    for (const other of routes) {
      if (route.id === other.id) continue;
      const keys: ScoreKey[] = [
        "time",
        "toll",
        "fuel",
        "distance",
        "incident",
        "reliability",
        "complexity"
      ];
      const noWorse = keys.every((key) => rawMetric(other, key) <= rawMetric(route, key));
      const better = keys.some((key) => rawMetric(other, key) < rawMetric(route, key));
      if (noWorse && better) dominated.add(route.id);
    }
  }
  return new Set(routes.filter((route) => !dominated.has(route.id)).map((route) => route.id));
}

export function scoreRoutes(routes: RouteCandidate[], weights: Weights): RouteCandidate[] {
  const normalWeights = normaliseWeights(weights);
  const metricValues = Object.fromEntries(
    scoreKeys.map((key) => [key, normalise(routes.map((route) => rawMetric(route, key)))])
  ) as Record<ScoreKey, number[]>;
  const pareto = markPareto(routes);

  return routes
    .map((route, index) => {
      const components = Object.fromEntries(
        scoreKeys.map((key) => [key, metricValues[key][index] * normalWeights[key]])
      );
      const score = Object.values(components).reduce((sum, value) => sum + value, 0);
      const explanation = [
        `${Math.round(normalWeights.time * 100)}% time weight`,
        `${Math.round(normalWeights.toll * 100)}% toll weight`,
        route.tolls.length === 0
          ? "No toll sections detected"
          : `${route.tolls.length} toll section(s) detected`,
        pareto.has(route.id)
          ? "Pareto-optimal across time, toll, fuel and reliability"
          : "Dominated by at least one alternative"
      ];
      return {
        ...route,
        scores: {
          score,
          rank: 1,
          paretoOptimal: pareto.has(route.id),
          components,
          explanation
        }
      };
    })
    .sort(
      (a, b) =>
        (a.scores?.score ?? 0) - (b.scores?.score ?? 0) ||
        a.trafficAdjustedMinutes - b.trafficAdjustedMinutes ||
        a.id.localeCompare(b.id)
    )
    .map((route, index) => ({
      ...route,
      scores: route.scores ? { ...route.scores, rank: index + 1 } : undefined
    }));
}

export function poorValueTollAnalysis(routes: RouteCandidate[]): string[] {
  const sortedByTime = [...routes].sort(
    (a, b) => a.trafficAdjustedMinutes - b.trafficAdjustedMinutes
  );
  if (sortedByTime.length < 2) return [];
  const fastest = sortedByTime[0];
  const cheapest = [...routes].sort(
    (a, b) => (a.cost?.monetaryTotal ?? 0) - (b.cost?.monetaryTotal ?? 0)
  )[0];
  const extraCost = (fastest.cost?.monetaryTotal ?? 0) - (cheapest.cost?.monetaryTotal ?? 0);
  const minutesSaved = cheapest.trafficAdjustedMinutes - fastest.trafficAdjustedMinutes;
  if (extraCost <= 0 || minutesSaved <= 0)
    return ["Fastest route does not cost more than the cheapest route."];
  return [
    `Poor Value Time Saving: ${fastest.summary} costs ${extraCost.toLocaleString("en-AU", { style: "currency", currency: "AUD" })} more and saves ${minutesSaved.toFixed(0)} minutes.`,
    `Additional toll/cash cost is ${(extraCost / minutesSaved).toLocaleString("en-AU", { style: "currency", currency: "AUD" })} per minute saved.`
  ];
}
