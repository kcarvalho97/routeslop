"use client";

import {
  AlertTriangle,
  ArrowUpDown,
  Download,
  ExternalLink,
  Gauge,
  MapPin,
  Route,
  SlidersHorizontal
} from "lucide-react";
import { useMemo, useState } from "react";
import type { ProviderHealth, Scenario } from "@/domain/types";
import type { ArriveByResult } from "@/routing/arriveBy";
import { formatAud } from "@/optimisation/costs";
import { scoreRoutes, poorValueTollAnalysis } from "@/optimisation/scoring";

interface Props {
  initialScenario: Scenario;
  initialArriveBy: ArriveByResult;
  providerHealth: ProviderHealth[];
}

const presets = [
  "Balanced",
  "Fastest",
  "Cheapest",
  "Zero Toll",
  "Reliable Arrival",
  "Low Stress",
  "Custom"
];

export function CommuteApp({ initialScenario, initialArriveBy, providerHealth }: Props) {
  const [scenario, setScenario] = useState(initialScenario);
  const [selectedRouteId, setSelectedRouteId] = useState(initialScenario.routes[0]?.id);
  const [preset, setPreset] = useState("Balanced");
  const [gymEnabled, setGymEnabled] = useState(false);
  const [origin, setOrigin] = useState(initialScenario.origin.displayName);
  const [destination, setDestination] = useState(initialScenario.destination.displayName);
  const [timeWeight, setTimeWeight] = useState(initialScenario.weights.time);
  const [tollWeight, setTollWeight] = useState(initialScenario.weights.toll);
  const [showIncidents, setShowIncidents] = useState(true);
  const [showTolls, setShowTolls] = useState(true);
  const [message, setMessage] = useState(
    "Demo Mode uses application-owned synthetic fixture data."
  );

  const rerankedRoutes = useMemo(
    () =>
      scoreRoutes(scenario.routes, {
        ...scenario.weights,
        time: timeWeight,
        toll: preset === "Zero Toll" ? Math.max(tollWeight, 70) : tollWeight
      }),
    [preset, scenario.routes, scenario.weights, timeWeight, tollWeight]
  );

  const selectedRoute =
    rerankedRoutes.find((route) => route.id === selectedRouteId) ?? rerankedRoutes[0];
  const analysis = poorValueTollAnalysis(rerankedRoutes);

  async function reload(nextGym = gymEnabled, avoidTolls = preset === "Zero Toll") {
    const params = new URLSearchParams({
      gym: String(nextGym),
      avoidTolls: String(avoidTolls),
      origin,
      destination
    });
    const response = await fetch(`/api/routes?${params}`);
    const data = (await response.json()) as { scenario: Scenario };
    setScenario(data.scenario);
    setSelectedRouteId(data.scenario.routes[0]?.id);
    setMessage("Scenario recalculated in Demo Mode. No live provider request was made.");
  }

  function applyPreset(nextPreset: string) {
    setPreset(nextPreset);
    if (nextPreset === "Fastest") {
      setTimeWeight(80);
      setTollWeight(5);
    } else if (nextPreset === "Cheapest" || nextPreset === "Zero Toll") {
      setTimeWeight(15);
      setTollWeight(80);
    } else if (nextPreset === "Reliable Arrival") {
      setTimeWeight(45);
      setTollWeight(20);
    } else {
      setTimeWeight(35);
      setTollWeight(20);
    }
    if (nextPreset === "Zero Toll") void reload(gymEnabled, true);
  }

  function swapLocations() {
    setOrigin(destination);
    setDestination(origin);
    setMessage("Origin and destination swapped locally. Use Recalculate to refresh candidates.");
  }

  const mapPoints = selectedRoute.geometry;
  const minLat = Math.min(...mapPoints.map((point) => point.latitude));
  const maxLat = Math.max(...mapPoints.map((point) => point.latitude));
  const minLon = Math.min(...mapPoints.map((point) => point.longitude));
  const maxLon = Math.max(...mapPoints.map((point) => point.longitude));
  const path = mapPoints
    .map((point, index) => {
      const x = 30 + ((point.longitude - minLon) / Math.max(0.001, maxLon - minLon)) * 540;
      const y = 260 - ((point.latitude - minLat) / Math.max(0.001, maxLat - minLat)) * 220;
      return `${index === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Melbourne Live-Traffic Commute Optimiser</p>
          <h1>Choose the best route, departure and stop strategy</h1>
        </div>
        <div className="mode-banner">Demo Mode · Synthetic Demo provenance</div>
      </header>

      <section className="decision-grid">
        <aside className="controls" aria-label="Scenario controls">
          <div className="section-title">
            <MapPin size={18} />
            <h2>Scenario</h2>
          </div>
          <label>
            Origin
            <input
              value={origin}
              onChange={(event) => setOrigin(event.target.value)}
              aria-label="Origin"
            />
          </label>
          <button
            className="icon-button"
            type="button"
            onClick={swapLocations}
            title="Swap origin and destination"
          >
            <ArrowUpDown size={17} />
            Swap
          </button>
          <label>
            Destination
            <input
              value={destination}
              onChange={(event) => setDestination(event.target.value)}
              aria-label="Destination"
            />
          </label>
          <label className="check">
            <input
              type="checkbox"
              checked={gymEnabled}
              onChange={(event) => {
                const next = event.target.checked;
                setGymEnabled(next);
                void reload(next);
              }}
            />
            Gym before work · 90 min + 20 min buffers
          </label>
          <div className="button-row">
            <button type="button" onClick={() => void reload()}>
              Recalculate
            </button>
            <a className="button secondary" href="/api/routes?export=json">
              <Download size={16} /> JSON
            </a>
            <a className="button secondary" href="/api/routes?export=csv">
              <Download size={16} /> CSV
            </a>
          </div>

          <div className="section-title">
            <SlidersHorizontal size={18} />
            <h2>Optimisation</h2>
          </div>
          <div className="preset-row" role="tablist" aria-label="Optimisation presets">
            {presets.map((item) => (
              <button
                type="button"
                className={item === preset ? "chip active" : "chip"}
                key={item}
                onClick={() => applyPreset(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <label>
            Time weight {timeWeight}
            <input
              type="range"
              min="0"
              max="100"
              value={timeWeight}
              onChange={(event) => setTimeWeight(Number(event.target.value))}
            />
          </label>
          <label>
            Toll weight {tollWeight}
            <input
              type="range"
              min="0"
              max="100"
              value={tollWeight}
              onChange={(event) => setTollWeight(Number(event.target.value))}
            />
          </label>
          <label className="check">
            <input
              type="checkbox"
              checked={showIncidents}
              onChange={(event) => setShowIncidents(event.target.checked)}
            />
            Show incidents
          </label>
          <label className="check">
            <input
              type="checkbox"
              checked={showTolls}
              onChange={(event) => setShowTolls(event.target.checked)}
            />
            Show toll sections
          </label>
        </aside>

        <section className="map-panel" aria-label="Route map">
          <div className="map-toolbar">
            <span>{selectedRoute.summary}</span>
            <span>{selectedRoute.displayPolicy.attribution}</span>
          </div>
          <svg viewBox="0 0 600 300" role="img" aria-label="Synthetic route map">
            <rect width="600" height="300" rx="8" className="map-bg" />
            <path d="M 40 60 C 160 20, 250 80, 330 45 S 520 75, 565 35" className="river" />
            {rerankedRoutes.map((route) => {
              const routePath = route.geometry
                .map((point, index) => {
                  const x =
                    30 + ((point.longitude - minLon) / Math.max(0.001, maxLon - minLon)) * 540;
                  const y =
                    260 - ((point.latitude - minLat) / Math.max(0.001, maxLat - minLat)) * 220;
                  return `${index === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
                })
                .join(" ");
              return (
                <path
                  key={route.id}
                  d={routePath}
                  className={route.id === selectedRoute.id ? "route-line selected" : "route-line"}
                />
              );
            })}
            <path d={path} className="route-line selected" />
            <circle cx="30" cy="260" r="8" className="marker origin" />
            <circle cx="570" cy="40" r="8" className="marker destination" />
            {showIncidents && selectedRoute.incidents.length > 0 ? (
              <g>
                <circle cx="350" cy="120" r="11" className="incident" />
                <text x="350" y="125" textAnchor="middle">
                  !
                </text>
              </g>
            ) : null}
            {showTolls && selectedRoute.tolls.length > 0 ? (
              <rect x="260" y="140" width="54" height="22" rx="4" className="toll-tag" />
            ) : null}
          </svg>
          <div className="map-legend">
            <span>
              <i className="legend selected" /> Selected
            </span>
            <span>
              <i className="legend alt" /> Alternative
            </span>
            <span>
              <i className="legend incident" /> Incident
            </span>
            <span>
              <i className="legend toll" /> Toll
            </span>
          </div>
        </section>

        <aside className="results" aria-label="Route results">
          <div className="section-title">
            <Route size={18} />
            <h2>Ranked Alternatives</h2>
          </div>
          <p className="status-line">{message}</p>
          {rerankedRoutes.map((route) => (
            <button
              type="button"
              key={route.id}
              className={route.id === selectedRoute.id ? "route-card active" : "route-card"}
              onClick={() => setSelectedRouteId(route.id)}
            >
              <span className="rank">#{route.scores?.rank}</span>
              <strong>{route.summary}</strong>
              <span>
                {route.trafficAdjustedMinutes} min · {route.distanceKm.toFixed(1)} km
              </span>
              <span>
                {formatAud(route.cost?.monetaryTotal ?? 0)} cash ·{" "}
                {formatAud(route.cost?.generalisedCost ?? 0)} generalised
              </span>
              <span className="badges">
                {route.labels.map((label) => (
                  <em key={label}>{label}</em>
                ))}
              </span>
            </button>
          ))}
        </aside>
      </section>

      <section className="detail-grid">
        <article className="panel">
          <h2>Arrive By 8:00 AM</h2>
          <p className={initialArriveBy.impossible ? "warning" : "good"}>
            {initialArriveBy.impossible
              ? initialArriveBy.warning
              : `Latest safe home departure: ${new Date(initialArriveBy.latestSafeDeparture ?? selectedRoute.departureTime).toLocaleTimeString("en-AU", { hour: "2-digit", minute: "2-digit" })}`}
          </p>
          <p>{initialArriveBy.warning}</p>
        </article>
        <article className="panel">
          <h2>Cost Trade-Off</h2>
          {analysis.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </article>
        <article className="panel">
          <h2>Provider Status</h2>
          {providerHealth.map((provider) => (
            <p key={provider.provider}>
              <Gauge size={15} /> {provider.provider}: {provider.statusMessage}
            </p>
          ))}
        </article>
      </section>

      <section className="panel comparison">
        <h2>Comparison Table</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                {[
                  "Rank",
                  "Route",
                  "Departure",
                  "Arrival",
                  "Distance",
                  "ETA",
                  "Delay",
                  "Toll",
                  "Fuel",
                  "Cash cost",
                  "Generalised cost",
                  "Reliability",
                  "Incidents",
                  "Provider",
                  "Freshness"
                ].map((header) => (
                  <th key={header}>{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rerankedRoutes.map((route) => (
                <tr key={route.id}>
                  <td>{route.scores?.rank}</td>
                  <td>{route.summary}</td>
                  <td>
                    {new Date(route.departureTime).toLocaleTimeString("en-AU", {
                      hour: "2-digit",
                      minute: "2-digit"
                    })}
                  </td>
                  <td>
                    {new Date(route.arrivalTime).toLocaleTimeString("en-AU", {
                      hour: "2-digit",
                      minute: "2-digit"
                    })}
                  </td>
                  <td>{route.distanceKm.toFixed(1)} km</td>
                  <td>{route.trafficAdjustedMinutes} min</td>
                  <td>{route.trafficDelayMinutes} min</td>
                  <td>{formatAud(route.cost?.tollCost ?? 0)}</td>
                  <td>{formatAud(route.cost?.fuelCost ?? 0)}</td>
                  <td>{formatAud(route.cost?.monetaryTotal ?? 0)}</td>
                  <td>{formatAud(route.cost?.generalisedCost ?? 0)}</td>
                  <td>{Math.round(route.confidence * 100)}%</td>
                  <td>{route.incidents.length}</td>
                  <td>{route.provider}</td>
                  <td>{route.freshness}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="detail-grid">
        <article className="panel">
          <h2>Leg Inspector</h2>
          {selectedRoute.legs.map((leg) => (
            <div key={leg.legNumber} className="leg">
              <strong>
                {leg.startLocation.displayName} to {leg.endLocation.displayName}
              </strong>
              <span>
                {leg.distanceKm.toFixed(1)} km · {leg.trafficMinutes} min ·{" "}
                {leg.trafficDelayMinutes} min delay
              </span>
              <span>
                {leg.fuelLitres.toFixed(2)} L fuel · {formatAud(leg.tollCostAud)} toll · dwell after
                leg {leg.stopDurationAfterMinutes} min
              </span>
            </div>
          ))}
        </article>
        <article className="panel">
          <h2>Directions</h2>
          {selectedRoute.manoeuvres.map((step) => (
            <p key={step.stepNumber}>
              <strong>{step.stepNumber}.</strong> {step.instruction} on {step.road} ·{" "}
              {step.distanceKm} km · {step.durationMinutes} min{" "}
              {step.trafficNote ? `· ${step.trafficNote}` : ""}
            </p>
          ))}
        </article>
        <article className="panel">
          <h2>External Navigation</h2>
          <a
            href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&travelmode=driving`}
            target="_blank"
            rel="noreferrer"
          >
            <ExternalLink size={16} /> Open Google Maps
          </a>
          <a
            href={`https://waze.com/ul?q=${encodeURIComponent(destination)}&navigate=yes`}
            target="_blank"
            rel="noreferrer"
          >
            <ExternalLink size={16} /> Open Waze
          </a>
          <p className="warning">
            <AlertTriangle size={15} /> Waze may independently recalculate this route and may not
            preserve the selected route geometry or stops.
          </p>
        </article>
      </section>

      <footer>
        <span>
          Route data: {selectedRoute.provenance.label}. Google-derived geometry is not shown in Demo
          Mode.
        </span>
        <a href="/test-bench">Diagnostics</a>
      </footer>
    </main>
  );
}
