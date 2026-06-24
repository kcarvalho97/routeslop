import { NextResponse } from "next/server";
import { loadDefaultScenario } from "@/domain/defaultScenario";
import { ScenarioSchema } from "@/domain/types";
import { routeComparisonCsv, scenarioJson } from "@/exports/exporters";
import { providers } from "@/providers";
import { safeProviderError } from "@/providers/errors";
import { solveArriveBy } from "@/routing/arriveBy";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const gym = url.searchParams.get("gym") === "true";
  const avoidTolls = url.searchParams.get("avoidTolls") === "true";
  const origin = url.searchParams.get("origin") ?? undefined;
  const destination = url.searchParams.get("destination") ?? undefined;
  const exportType = url.searchParams.get("export");
  const scenario = loadDefaultScenario({
    gymEnabled: gym,
    originName: origin,
    destinationName: destination
  });
  const filtered = avoidTolls
    ? { ...scenario, routes: scenario.routes.filter((route) => route.tolls.length === 0) }
    : scenario;

  if (exportType === "csv") {
    return new Response(routeComparisonCsv(filtered), {
      headers: {
        "content-type": "text/csv; charset=utf-8",
        "content-disposition": "attachment; filename=route-comparison.csv"
      }
    });
  }
  if (exportType === "json") {
    return new Response(scenarioJson(filtered), {
      headers: {
        "content-type": "application/json; charset=utf-8",
        "content-disposition": "attachment; filename=scenario-results.json"
      }
    });
  }

  return NextResponse.json({
    scenario: filtered,
    arriveBy: solveArriveBy(
      filtered.routes[0],
      filtered.stops.filter((stop) => stop.enabled),
      "2026-06-24T08:00:00+10:00",
      filtered.schedule.arrivalBufferMinutes,
      filtered.schedule.sweepIntervalMinutes
    ),
    providerHealth: providers().map((provider) => provider.health())
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const scenario = ScenarioSchema.parse(
      loadDefaultScenario({ gymEnabled: Boolean(body.gymEnabled) })
    );
    return NextResponse.json({ scenario });
  } catch (error) {
    return NextResponse.json(safeProviderError(error), { status: 400 });
  }
}
