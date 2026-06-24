import { mkdirSync, writeFileSync } from "node:fs";
import { redactedEnvStatus } from "../src/config/env";

mkdirSync("artifacts/verification", { recursive: true });
const env = redactedEnvStatus();
const unavailable = !env.GOOGLE_MAPS_SERVER_KEY && !env.TOMTOM_API_KEY;
const summary = {
  command: "pnpm test:live",
  executedAt: new Date().toISOString(),
  status: unavailable ? "unavailable" : "skipped",
  reason: unavailable
    ? "No live provider credentials configured. Demo and fixture tests were used instead."
    : "Credentials are present, but this script is configured as a no-paid-call guard. Set RUN_PAID_LIVE_SMOKE=true to extend it.",
  providers: {
    googleConfigured: env.GOOGLE_MAPS_SERVER_KEY,
    tomtomConfigured: env.TOMTOM_API_KEY
  },
  tested: []
};
writeFileSync(
  "artifacts/verification/live-smoke-summary.json",
  `${JSON.stringify(summary, null, 2)}\n`
);
console.log(JSON.stringify(summary, null, 2));
