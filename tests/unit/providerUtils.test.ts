import { describe, expect, it } from "vitest";
import { providers } from "@/providers";
import { ProviderError, safeProviderError } from "@/providers/errors";
import { calculatedProvenance, syntheticDemoProvenance } from "@/provenance/provenance";

describe("provider and provenance utilities", () => {
  it("lists configured provider adapters", () => {
    expect(providers().map((provider) => provider.id)).toEqual(["demo", "google-routes", "tomtom"]);
  });

  it("translates safe provider errors", () => {
    expect(
      safeProviderError(new ProviderError("quota_exceeded", "Quota exceeded", "Test", 429))
    ).toEqual({
      code: "quota_exceeded",
      message: "Quota exceeded",
      status: 429
    });
    expect(safeProviderError(new Error("raw"))).toEqual({
      code: "provider_unavailable",
      message: "Provider request failed safely.",
      status: 503
    });
  });

  it("creates standard provenance records", () => {
    expect(syntheticDemoProvenance("fixture").label).toBe("Synthetic Demo");
    expect(calculatedProvenance("method").calculationMethod).toBe("method");
  });
});
