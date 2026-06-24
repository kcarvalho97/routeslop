import type { Coordinate, RouteCandidate } from "@/domain/types";

export function geometryFingerprint(geometry: Coordinate[]): string {
  return geometry
    .filter((_, index) => index % Math.max(1, Math.floor(geometry.length / 8)) === 0)
    .map((point) => `${point.latitude.toFixed(3)},${point.longitude.toFixed(3)}`)
    .join("|");
}

function distanceSquared(a: Coordinate, b: Coordinate): number {
  return (a.latitude - b.latitude) ** 2 + (a.longitude - b.longitude) ** 2;
}

export function areGeometriesSimilar(
  a: Coordinate[],
  b: Coordinate[],
  threshold = 0.0025
): boolean {
  if (a.length === 0 || b.length === 0) return false;
  const samples = a.filter((_, index) => index % Math.max(1, Math.floor(a.length / 8)) === 0);
  const average =
    samples.reduce((sum, point) => {
      const nearest = Math.min(...b.map((candidate) => distanceSquared(point, candidate)));
      return sum + nearest;
    }, 0) / samples.length;
  return average < threshold;
}

export function dedupeRoutes(routes: RouteCandidate[]): RouteCandidate[] {
  const kept: RouteCandidate[] = [];
  for (const route of routes) {
    if (!kept.some((candidate) => areGeometriesSimilar(candidate.geometry, route.geometry))) {
      kept.push(route);
    }
  }
  return kept;
}
