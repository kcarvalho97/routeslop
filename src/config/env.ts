import { z } from "zod";

export const EnvSchema = z.object({
  APP_MODE: z.enum(["demo", "live", "offline"]).default("demo"),
  GOOGLE_MAPS_SERVER_KEY: z.string().optional(),
  NEXT_PUBLIC_GOOGLE_MAPS_BROWSER_KEY: z.string().optional(),
  TOMTOM_API_KEY: z.string().optional(),
  VICTORIA_OPEN_DATA_API_KEY: z.string().optional(),
  RATE_LIMIT_PER_MINUTE: z.coerce.number().positive().default(30),
  LOG_LEVEL: z.enum(["debug", "info", "warn", "error"]).default("info")
});

export function env() {
  return EnvSchema.parse(process.env);
}

export function redactedEnvStatus() {
  const parsed = env();
  return {
    APP_MODE: parsed.APP_MODE,
    GOOGLE_MAPS_SERVER_KEY: Boolean(parsed.GOOGLE_MAPS_SERVER_KEY),
    NEXT_PUBLIC_GOOGLE_MAPS_BROWSER_KEY: Boolean(parsed.NEXT_PUBLIC_GOOGLE_MAPS_BROWSER_KEY),
    TOMTOM_API_KEY: Boolean(parsed.TOMTOM_API_KEY),
    VICTORIA_OPEN_DATA_API_KEY: Boolean(parsed.VICTORIA_OPEN_DATA_API_KEY),
    RATE_LIMIT_PER_MINUTE: parsed.RATE_LIMIT_PER_MINUTE,
    LOG_LEVEL: parsed.LOG_LEVEL
  };
}
