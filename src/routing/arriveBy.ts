import { addMinutes, differenceInMinutes, parseISO, subMinutes } from "date-fns";
import type { RouteCandidate, Stop } from "@/domain/types";

export interface ArriveByResult {
  latestSafeDeparture?: string;
  latestSafeStopDepartures: Record<string, string>;
  sampledResolutionMinutes: number;
  confidence: number;
  impossible: boolean;
  warning?: string;
}

export function solveArriveBy(
  route: RouteCandidate,
  stops: Stop[],
  arrivalDeadlineIso: string,
  requiredArrivalBufferMinutes: number,
  resolutionMinutes: number
): ArriveByResult {
  const totalStopMinutes = stops
    .filter((stop) => stop.enabled)
    .reduce(
      (sum, stop) =>
        sum + stop.dwellMinutes + stop.arrivalBufferMinutes + stop.departureBufferMinutes,
      0
    );
  const deadline = subMinutes(parseISO(arrivalDeadlineIso), requiredArrivalBufferMinutes);
  const latestDeparture = subMinutes(deadline, route.trafficAdjustedMinutes + totalStopMinutes);
  const rounded = new Date(
    Math.floor(latestDeparture.getTime() / (resolutionMinutes * 60_000)) *
      resolutionMinutes *
      60_000
  );
  const routeDeparture = parseISO(route.departureTime);
  const impossible =
    differenceInMinutes(deadline, routeDeparture) < route.trafficAdjustedMinutes + totalStopMinutes;

  let cursor = addMinutes(rounded, route.legs[0]?.trafficMinutes ?? 0);
  const stopDepartures: Record<string, string> = {};
  for (const stop of stops.filter((item) => item.enabled)) {
    cursor = addMinutes(
      cursor,
      stop.arrivalBufferMinutes + stop.dwellMinutes + stop.departureBufferMinutes
    );
    stopDepartures[stop.id] = cursor.toISOString();
  }

  return {
    latestSafeDeparture: impossible ? undefined : rounded.toISOString(),
    latestSafeStopDepartures: stopDepartures,
    sampledResolutionMinutes: resolutionMinutes,
    confidence: Math.max(0.4, route.confidence - 0.08),
    impossible,
    warning: impossible
      ? "Schedule is impossible at the sampled resolution with the selected dwell and arrival buffers."
      : `Latest safe departure is sampled to ${resolutionMinutes} minute resolution; traffic is not exact.`
  };
}
