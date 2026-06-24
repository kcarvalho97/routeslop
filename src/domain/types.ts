import { z } from "zod";

export const ProvenanceLabelSchema = z.enum([
  "Live",
  "Predictive",
  "Historical",
  "Cached",
  "Stale Cache",
  "Recorded Demo",
  "Synthetic Demo",
  "Calculated",
  "Official Schedule",
  "Provider Estimate",
  "User Entered",
  "User Override",
  "Unavailable"
]);

export type ProvenanceLabel = z.infer<typeof ProvenanceLabelSchema>;

export const ProvenanceSchema = z.object({
  label: ProvenanceLabelSchema,
  provider: z.string(),
  sourceType: z.string(),
  fetchedAt: z.string().optional(),
  effectiveAt: z.string().optional(),
  cacheAgeSeconds: z.number().optional(),
  confidence: z.number().min(0).max(1),
  sourceId: z.string().optional(),
  calculationMethod: z.string().optional(),
  warning: z.string().optional()
});

export const CoordinateSchema = z.object({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180)
});

export const LocationSchema = z.object({
  id: z.string(),
  displayName: z.string(),
  formattedAddress: z.string(),
  coordinate: CoordinateSchema,
  providerPlaceId: z.string().optional(),
  sourceProvider: z.string(),
  provenance: ProvenanceSchema,
  userNotes: z.string().optional(),
  saved: z.boolean()
});

export const StopSchema = z.object({
  id: z.string(),
  location: LocationSchema,
  sequence: z.number().int().nonnegative(),
  mandatory: z.boolean(),
  stopover: z.boolean(),
  dwellMinutes: z.number().nonnegative(),
  arrivalBufferMinutes: z.number().nonnegative(),
  departureBufferMinutes: z.number().nonnegative(),
  openingHoursNote: z.string().optional(),
  earliestArrival: z.string().optional(),
  latestDeparture: z.string().optional(),
  enabled: z.boolean()
});

export const VehicleSchema = z.object({
  vehicleClass: z.string(),
  fuelType: z.string(),
  litresPer100Km: z.number().positive(),
  fuelPricePerLitre: z.number().nonnegative(),
  currency: z.literal("AUD"),
  parkingCost: z.number().nonnegative(),
  hourlyValueOfTime: z.number().nonnegative(),
  annualWorkingWeeks: z.number().positive(),
  annualWorkingDays: z.number().positive()
});

export const WeightsSchema = z.object({
  time: z.number().nonnegative(),
  toll: z.number().nonnegative(),
  fuel: z.number().nonnegative(),
  distance: z.number().nonnegative(),
  incident: z.number().nonnegative(),
  reliability: z.number().nonnegative(),
  complexity: z.number().nonnegative()
});

export const RouteRequestSchema = z.object({
  origin: LocationSchema,
  destination: LocationSchema,
  waypoints: z.array(StopSchema),
  departureTime: z.string(),
  arrivalDeadline: z.string().optional(),
  transportMode: z.literal("DRIVE"),
  vehicleClass: z.string(),
  avoidTolls: z.boolean(),
  avoidHighways: z.boolean(),
  avoidFerries: z.boolean(),
  routePreference: z.string(),
  requestedAlternatives: z.number().int().min(1).max(8),
  tollPass: z.string(),
  locale: z.string(),
  units: z.literal("metric"),
  providerOptions: z.record(z.string(), z.unknown())
});

export const ManeuverSchema = z.object({
  stepNumber: z.number().int().positive(),
  instruction: z.string(),
  road: z.string(),
  distanceKm: z.number().nonnegative(),
  durationMinutes: z.number().nonnegative(),
  trafficNote: z.string().optional()
});

export const TrafficSegmentSchema = z.object({
  geometry: z.array(CoordinateSchema),
  normalSpeedKph: z.number().optional(),
  observedSpeedKph: z.number().optional(),
  congestion: z.enum(["free-flow", "moderate", "heavy", "severe", "closure"]),
  delayMinutes: z.number().nonnegative(),
  closed: z.boolean(),
  sourceProvider: z.string(),
  timestamp: z.string(),
  provenance: ProvenanceSchema,
  confidence: z.number().min(0).max(1)
});

export const TollResultSchema = z.object({
  road: z.string(),
  operator: z.string(),
  section: z.string(),
  direction: z.string(),
  providerEstimateAud: z.number().nonnegative().optional(),
  officialScheduleAud: z.number().nonnegative().optional(),
  effectiveDate: z.string(),
  vehicleClass: z.string(),
  passAssumption: z.string(),
  dayType: z.enum(["weekday", "weekend", "public-holiday"]),
  capApplied: z.boolean(),
  totalAud: z.number().nonnegative(),
  confidence: z.number().min(0).max(1),
  status: z.enum([
    "confirmed",
    "provider-estimate-only",
    "official-schedule-only",
    "discrepancy-detected",
    "road-detected-price-unavailable",
    "no-toll-detected",
    "unknown"
  ]),
  provenance: ProvenanceSchema
});

export const CostResultSchema = z.object({
  fuelLitres: z.number().nonnegative(),
  fuelCost: z.number().nonnegative(),
  tollCost: z.number().nonnegative(),
  parkingCost: z.number().nonnegative(),
  stopCost: z.number().nonnegative(),
  otherCost: z.number().nonnegative(),
  monetaryTotal: z.number().nonnegative(),
  travelTimeCost: z.number().nonnegative(),
  reliabilityPenalty: z.number().nonnegative(),
  incidentPenalty: z.number().nonnegative(),
  generalisedCost: z.number().nonnegative(),
  dailyCost: z.number().nonnegative(),
  weeklyCost: z.number().nonnegative(),
  monthlyCost: z.number().nonnegative(),
  yearlyCost: z.number().nonnegative(),
  assumptions: z.array(z.string()),
  provenance: ProvenanceSchema
});

export const RouteLegSchema = z.object({
  legNumber: z.number().int().positive(),
  startLocation: LocationSchema,
  endLocation: LocationSchema,
  departure: z.string(),
  arrival: z.string(),
  distanceKm: z.number().nonnegative(),
  freeFlowMinutes: z.number().nonnegative(),
  trafficMinutes: z.number().nonnegative(),
  trafficDelayMinutes: z.number().nonnegative(),
  fuelLitres: z.number().nonnegative(),
  tollCostAud: z.number().nonnegative(),
  incidents: z.array(z.string()),
  manoeuvres: z.array(ManeuverSchema),
  stopDurationAfterMinutes: z.number().nonnegative(),
  cumulativeJourneyMinutes: z.number().nonnegative()
});

export const DisplayPolicySchema = z.object({
  renderer: z.enum(["demo-maplibre-osm", "google-maps", "provider-specific", "numeric-only"]),
  geometryMayBeCached: z.boolean(),
  geometryMayBeExported: z.boolean(),
  attribution: z.string(),
  maxRetentionSeconds: z.number().nonnegative().optional(),
  mayCombineWithOtherProviderTraffic: z.boolean()
});

export const RouteCandidateSchema = z.object({
  id: z.string(),
  providerRouteId: z.string().optional(),
  provider: z.string(),
  summary: z.string(),
  reason: z.string(),
  geometry: z.array(CoordinateSchema),
  displayPolicy: DisplayPolicySchema,
  distanceKm: z.number().nonnegative(),
  freeFlowMinutes: z.number().nonnegative(),
  trafficAdjustedMinutes: z.number().nonnegative(),
  trafficDelayMinutes: z.number().nonnegative(),
  departureTime: z.string(),
  arrivalTime: z.string(),
  legs: z.array(RouteLegSchema),
  trafficSegments: z.array(TrafficSegmentSchema),
  tolls: z.array(TollResultSchema),
  incidents: z.array(z.string()),
  manoeuvres: z.array(ManeuverSchema),
  labels: z.array(z.string()),
  confidence: z.number().min(0).max(1),
  freshness: z.string(),
  provenance: ProvenanceSchema,
  cost: CostResultSchema.optional(),
  scores: z
    .object({
      score: z.number(),
      rank: z.number().int().positive(),
      paretoOptimal: z.boolean(),
      components: z.record(z.string(), z.number()),
      explanation: z.array(z.string())
    })
    .optional(),
  geometryFingerprint: z.string()
});

export const ScenarioSchema = z.object({
  id: z.string(),
  name: z.string(),
  origin: LocationSchema,
  destination: LocationSchema,
  stops: z.array(StopSchema),
  schedule: z.object({
    timezone: z.literal("Australia/Melbourne"),
    workStart: z.string(),
    workFinish: z.string(),
    workdays: z.array(z.string()),
    arrivalBufferMinutes: z.number().nonnegative(),
    mode: z.enum(["leave-now", "depart-at", "arrive-by"]),
    sweepIntervalMinutes: z.number().positive(),
    sweepWindowMinutes: z.number().positive()
  }),
  vehicle: VehicleSchema,
  weights: WeightsSchema,
  routes: z.array(RouteCandidateSchema),
  providerDisagreement: z
    .object({
      etaVarianceMinutes: z.number(),
      distanceVarianceKm: z.number(),
      severity: z.enum(["low", "moderate", "high"]),
      explanation: z.string()
    })
    .optional()
});

export const ProviderHealthSchema = z.object({
  provider: z.string(),
  configured: z.boolean(),
  authenticated: z.boolean(),
  lastRequest: z.string().optional(),
  lastSuccess: z.string().optional(),
  averageLatencyMs: z.number().nonnegative().optional(),
  recentErrorRate: z.number().min(0).max(1),
  quotaState: z.string(),
  cacheAvailable: z.boolean(),
  statusMessage: z.string()
});

export type Provenance = z.infer<typeof ProvenanceSchema>;
export type Coordinate = z.infer<typeof CoordinateSchema>;
export type Location = z.infer<typeof LocationSchema>;
export type Stop = z.infer<typeof StopSchema>;
export type Vehicle = z.infer<typeof VehicleSchema>;
export type Weights = z.infer<typeof WeightsSchema>;
export type RouteRequest = z.infer<typeof RouteRequestSchema>;
export type RouteCandidate = z.infer<typeof RouteCandidateSchema>;
export type Scenario = z.infer<typeof ScenarioSchema>;
export type CostResult = z.infer<typeof CostResultSchema>;
export type TollResult = z.infer<typeof TollResultSchema>;
export type ProviderHealth = z.infer<typeof ProviderHealthSchema>;
