import { NextResponse } from "next/server";
import { redactedEnvStatus } from "@/config/env";
import { providers } from "@/providers";

export function GET() {
  return NextResponse.json({
    process: "healthy",
    mode: process.env.APP_MODE ?? "demo",
    environment: redactedEnvStatus(),
    providers: providers().map((provider) => ({
      id: provider.id,
      name: provider.displayName,
      capabilities: provider.capabilities,
      health: provider.health()
    })),
    versions: {
      app: "0.1.0",
      schema: "2026.06",
      fixture: "2026.06.synthetic",
      tollModel: "2026.06.demo-effective-dated"
    }
  });
}
