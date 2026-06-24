import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { loadDefaultScenario } from "../src/domain/defaultScenario";
import { ScenarioSchema } from "../src/domain/types";

mkdirSync("artifacts/verification", { recursive: true });
const required = [
  "melbourne_morning_grid.json",
  "no_toll_scenario.json",
  "gym_stop_scenario.json",
  "provider_failure.json",
  "quota_exceeded.json",
  "malformed_provider_response.json",
  "toll_discrepancy.json",
  "stale_cache.json",
  "no_route.json",
  "dst_transition.json",
  "frankston_to_werribee.json"
];
const missing = required.filter((file) => {
  try {
    readFileSync(`fixtures/${file}`, "utf8");
    return false;
  } catch {
    return true;
  }
});
const scenario = loadDefaultScenario();
ScenarioSchema.parse(scenario);
const summary = {
  command: "pnpm fixtures:validate",
  executedAt: new Date().toISOString(),
  status: missing.length === 0 ? "passed" : "failed",
  required,
  missing,
  routes: scenario.routes.length
};
writeFileSync(
  "artifacts/verification/fixture-summary.json",
  `${JSON.stringify(summary, null, 2)}\n`
);
if (missing.length > 0) {
  console.error(JSON.stringify(summary, null, 2));
  process.exit(1);
}
console.log(JSON.stringify(summary, null, 2));
