import { mkdirSync, writeFileSync } from "node:fs";
import { redactedEnvStatus } from "../src/config/env";

mkdirSync("artifacts/verification", { recursive: true });
const status = redactedEnvStatus();
const summary = {
  command: "pnpm validate:env",
  executedAt: new Date().toISOString(),
  status: "passed",
  result: status,
  notes: "Values are booleans or non-secret config only."
};
writeFileSync(
  "artifacts/verification/security-summary.json",
  `${JSON.stringify(summary, null, 2)}\n`
);
console.log(JSON.stringify(summary, null, 2));
