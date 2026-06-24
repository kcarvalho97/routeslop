import { CommuteApp } from "@/components/CommuteApp";
import { loadDefaultScenario } from "@/domain/defaultScenario";
import { providers } from "@/providers";
import { solveArriveBy } from "@/routing/arriveBy";

export default function Home() {
  const scenario = loadDefaultScenario();
  const arriveBy = solveArriveBy(
    scenario.routes[0],
    scenario.stops.filter((stop) => stop.enabled),
    "2026-06-24T08:00:00+10:00",
    scenario.schedule.arrivalBufferMinutes,
    scenario.schedule.sweepIntervalMinutes
  );
  return (
    <CommuteApp
      initialScenario={scenario}
      initialArriveBy={arriveBy}
      providerHealth={providers().map((provider) => provider.health())}
    />
  );
}
