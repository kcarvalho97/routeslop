import type { Provenance, ProvenanceLabel } from "@/domain/types";

export function provenance(
  label: ProvenanceLabel,
  provider: string,
  confidence = 1,
  detail?: Partial<Provenance>
): Provenance {
  return {
    label,
    provider,
    sourceType: detail?.sourceType ?? label,
    fetchedAt: detail?.fetchedAt,
    effectiveAt: detail?.effectiveAt,
    cacheAgeSeconds: detail?.cacheAgeSeconds,
    confidence,
    sourceId: detail?.sourceId,
    calculationMethod: detail?.calculationMethod,
    warning: detail?.warning
  };
}

export const syntheticDemoProvenance = (sourceId: string, warning?: string): Provenance =>
  provenance("Synthetic Demo", "Application fixture", 0.82, {
    sourceId,
    sourceType: "Application-owned synthetic fixture",
    fetchedAt: "2026-06-24T00:00:00+10:00",
    effectiveAt: "2026-06-24T07:00:00+10:00",
    warning
  });

export const calculatedProvenance = (method: string): Provenance =>
  provenance("Calculated", "Local optimiser", 0.9, {
    sourceType: "Local deterministic calculation",
    calculationMethod: method
  });
