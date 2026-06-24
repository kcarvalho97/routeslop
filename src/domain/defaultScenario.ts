import rawScenario from "../../fixtures/melbourne_morning_grid.json";
import type { RouteCandidate, Scenario, Stop } from "@/domain/types";
import { ScenarioSchema } from "@/domain/types";
import { calculateRouteCost } from "@/optimisation/costs";
import { scoreRoutes } from "@/optimisation/scoring";
import { geometryFingerprint } from "@/routing/geometry";
import { applyTollDiscrepancy } from "@/tolls/tollEngine";

function enrichRoute(route: RouteCandidate, scenario: Scenario): RouteCandidate {
  const stop = scenario.stops.find((item) => item.enabled);
  const endLocation = stop?.location ?? scenario.destination;
  const leg = {
    legNumber: 1,
    startLocation: scenario.origin,
    endLocation,
    departure: route.departureTime,
    arrival: route.arrivalTime,
    distanceKm: route.distanceKm,
    freeFlowMinutes: route.freeFlowMinutes,
    trafficMinutes: route.trafficAdjustedMinutes,
    trafficDelayMinutes: route.trafficDelayMinutes,
    fuelLitres: (route.distanceKm * scenario.vehicle.litresPer100Km) / 100,
    tollCostAud: route.tolls.reduce((sum, toll) => sum + toll.totalAud, 0),
    incidents: route.incidents,
    manoeuvres: route.manoeuvres,
    stopDurationAfterMinutes: stop
      ? stop.dwellMinutes + stop.arrivalBufferMinutes + stop.departureBufferMinutes
      : 0,
    cumulativeJourneyMinutes: route.trafficAdjustedMinutes
  };
  const withTolls = applyTollDiscrepancy({ ...route, legs: [leg] });
  const cost = calculateRouteCost(withTolls, scenario.vehicle);
  return {
    ...withTolls,
    cost,
    geometryFingerprint: geometryFingerprint(route.geometry)
  };
}

export function loadDefaultScenario(overrides?: {
  gymEnabled?: boolean;
  weights?: Scenario["weights"];
  originName?: string;
  destinationName?: string;
}): Scenario {
  const parsed = ScenarioSchema.parse(rawScenario);
  const stops: Stop[] = parsed.stops.map((stop) =>
    stop.id === "gym" && overrides?.gymEnabled !== undefined
      ? { ...stop, enabled: overrides.gymEnabled, mandatory: overrides.gymEnabled }
      : stop
  );
  const scenario: Scenario = {
    ...parsed,
    origin: overrides?.originName
      ? {
          ...parsed.origin,
          displayName: overrides.originName,
          formattedAddress: `${overrides.originName}, Victoria, Australia`,
          saved: false
        }
      : parsed.origin,
    destination: overrides?.destinationName
      ? {
          ...parsed.destination,
          displayName: overrides.destinationName,
          formattedAddress: `${overrides.destinationName}, Victoria, Australia`,
          saved: false
        }
      : parsed.destination,
    stops,
    weights: overrides?.weights ?? parsed.weights
  };
  const routes = scenario.routes.map((route) => enrichRoute(route, scenario));
  return {
    ...scenario,
    routes: scoreRoutes(routes, scenario.weights)
  };
}
