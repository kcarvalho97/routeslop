import type { CostResult, RouteCandidate, Vehicle } from "@/domain/types";
import { calculatedProvenance } from "@/provenance/provenance";

export function fuelLitres(distanceKm: number, litresPer100Km: number): number {
  return (distanceKm * litresPer100Km) / 100;
}

export function fuelCost(litres: number, fuelPricePerLitre: number): number {
  return litres * fuelPricePerLitre;
}

export function calculateRouteCost(route: RouteCandidate, vehicle: Vehicle): CostResult {
  const litres = fuelLitres(route.distanceKm, vehicle.litresPer100Km);
  const fuel = fuelCost(litres, vehicle.fuelPricePerLitre);
  const toll = route.tolls.reduce((sum, item) => sum + item.totalAud, 0);
  const stopCost = route.legs.reduce((sum, leg) => sum + leg.stopDurationAfterMinutes * 0, 0);
  const monetary = fuel + toll + vehicle.parkingCost + stopCost;
  const travelTimeCost = (route.trafficAdjustedMinutes / 60) * vehicle.hourlyValueOfTime;
  const reliabilityPenalty = (1 - route.confidence) * vehicle.hourlyValueOfTime * 0.35;
  const incidentPenalty = route.incidents.length * 2.5;
  const generalisedCost = monetary + travelTimeCost + reliabilityPenalty + incidentPenalty;
  const dailyCost = monetary * 2;
  const weeklyCost = dailyCost * 5;
  const monthlyCost = weeklyCost * 4.33;
  const yearlyCost = dailyCost * vehicle.annualWorkingDays;

  return {
    fuelLitres: litres,
    fuelCost: fuel,
    tollCost: toll,
    parkingCost: vehicle.parkingCost,
    stopCost,
    otherCost: 0,
    monetaryTotal: monetary,
    travelTimeCost,
    reliabilityPenalty,
    incidentPenalty,
    generalisedCost,
    dailyCost,
    weeklyCost,
    monthlyCost,
    yearlyCost,
    assumptions: [
      `${vehicle.litresPer100Km} L/100 km ${vehicle.fuelType}`,
      `Fuel price AUD ${vehicle.fuelPricePerLitre.toFixed(2)}/L`,
      "Monthly cost uses 4.33 weeks"
    ],
    provenance: calculatedProvenance("fuel_litres = distance_km * litres_per_100km / 100")
  };
}

export function formatAud(value: number): string {
  return new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD" }).format(value);
}
