import { booleanPointInPolygon, distance, pointToPolygonDistance } from "@turf/turf";
import type { Feature, FeatureCollection, MultiPolygon, Polygon } from "geojson";

/**
 * "Mapa de calor" mode: each question has a heat map (values per country or
 * weighted zones) and the player drops one pin where they think the heat is highest.
 */

export type HeatCategory = "animales" | "comida" | "deportes" | "industria" | "naturaleza" | "tecnologia" | "sociedad";

export const HEAT_CATEGORIES: Record<HeatCategory, { label: string; emoji: string }> = {
  animales: { label: "Animales", emoji: "🐾" },
  comida: { label: "Comida", emoji: "🍽️" },
  deportes: { label: "Deportes", emoji: "🏅" },
  industria: { label: "Industria", emoji: "🏭" },
  naturaleza: { label: "Naturaleza", emoji: "🌋" },
  tecnologia: { label: "Tecnología", emoji: "💻" },
  sociedad: { label: "Sociedad", emoji: "🎭" },
};

export interface HeatZone {
  name: string;
  center: [number, number];
  radiusKm: number;
  /** Relative intensity, 0..1 (1 = hottest zone of the question). */
  weight: number;
}

export interface HeatQuestion {
  id: string;
  category: HeatCategory;
  question: string;
  kind: "countries" | "zones";
  /** What the values mean (shown in the answer). */
  unit: string;
  perCapita?: boolean;
  /** kind "countries": value that maps to zero heat, for metrics that never get near 0 (e.g. hours worked). */
  floor?: number;
  source: string;
  /** Optional fact shown with the answer (e.g. why a tricky question is tricky). */
  note?: string;
  /** kind "countries": value per country code (Natural Earth ADM0_A3). */
  values?: Record<string, number>;
  /** kind "zones": weighted circles. */
  zones?: HeatZone[];
}

export interface HeatFile {
  questions: HeatQuestion[];
}

export type CountryFeature = Feature<Polygon | MultiPolygon, { code: string; name: string }>;
export type Countries = FeatureCollection<Polygon | MultiPolygon, { code: string; name: string }>;

export const HEAT_SCORING = {
  maxPoints: 1000,
  /** Outside every hot area the points fall off with the distance to it: exp(−d / k). */
  falloffKm: 500,
};

/** One hot area of a question, with its intensity in 0..1. */
export interface HeatSpot {
  name: string;
  /** 0..1 — what a pin inside this area is worth (as a fraction of the max). */
  intensity: number;
  /** Original value (countries) for the ranking; undefined for zones. */
  value?: number;
  /** Country code (kind "countries"). */
  code?: string;
  zone?: HeatZone;
}

/**
 * Hot areas sorted from hottest to coldest. Country values are mapped with a square
 * root so second-tier producers still count (Vietnam's coffee is ~60 % of Brazil's
 * volume and is worth ~78 % of the points).
 */
export function heatSpots(q: HeatQuestion, countries: Map<string, CountryFeature>): HeatSpot[] {
  if (q.kind === "zones") {
    return (q.zones ?? [])
      .map((z) => ({ name: z.name, intensity: clamp01(z.weight), zone: z }))
      .sort((a, b) => b.intensity - a.intensity);
  }
  const entries = Object.entries(q.values ?? {}).filter(([code, v]) => v > 0 && countries.has(code));
  const max = Math.max(...entries.map(([, v]) => v));
  const floor = q.floor ?? 0;
  return entries
    .map(([code, v]) => ({ name: countries.get(code)!.properties.name, intensity: Math.sqrt(Math.max(0, v - floor) / (max - floor)), value: v, code }))
    .filter((s) => s.intensity > 0)
    .sort((a, b) => b.intensity - a.intensity);
}

export interface HeatScore {
  points: number;
  /** Heat right under the pin (0 when outside every area). */
  heatAtPin: number;
  /** Area that gave the points (null if none within reach). */
  spot: HeatSpot | null;
  /** Distance from the pin to that area, km (0 = inside). */
  distanceKm: number;
}

/** Distance (km) from a point to a hot area; 0 when the point is inside it. */
export function distanceToSpot(pin: [number, number], spot: HeatSpot, countries: Map<string, CountryFeature>): number {
  if (spot.zone) {
    return Math.max(0, distance(pin, spot.zone.center, { units: "kilometers" }) - spot.zone.radiusKm);
  }
  const f = countries.get(spot.code!);
  if (!f) return Infinity;
  if (booleanPointInPolygon(pin, f)) return 0;
  return Math.max(0, pointToPolygonDistance(pin, f, { units: "kilometers" }));
}

/**
 * Points = 1000 × max over areas of intensity × exp(−distance / k).
 * Inside the hottest area: 1000. Just outside it, still most of the points.
 */
export function scoreHeat(q: HeatQuestion, pin: [number, number], countries: Map<string, CountryFeature>): HeatScore {
  let best: HeatScore = { points: 0, heatAtPin: 0, spot: null, distanceKm: Infinity };
  let bestValue = 0;
  for (const spot of heatSpots(q, countries)) {
    // An area can't beat the current best even at distance 0: skip the geometry.
    if (spot.intensity <= bestValue) break;
    const d = distanceToSpot(pin, spot, countries);
    const v = spot.intensity * Math.exp(-d / HEAT_SCORING.falloffKm);
    if (d === 0) best.heatAtPin = Math.max(best.heatAtPin, spot.intensity);
    if (v > bestValue) {
      bestValue = v;
      best = { ...best, spot, distanceKm: d };
    }
  }
  return { ...best, points: Math.round(HEAT_SCORING.maxPoints * bestValue) };
}

export function countryIndex(c: Countries): Map<string, CountryFeature> {
  return new Map(c.features.map((f) => [f.properties.code, f]));
}

/** Per-category totals for the end-of-game summary. */
export function categorySummary(rounds: { question: HeatQuestion; points: number }[]) {
  const by = new Map<HeatCategory, { points: number; max: number; count: number }>();
  for (const r of rounds) {
    const c = by.get(r.question.category) ?? { points: 0, max: 0, count: 0 };
    c.points += r.points;
    c.max += HEAT_SCORING.maxPoints;
    c.count += 1;
    by.set(r.question.category, c);
  }
  return [...by.entries()]
    .map(([category, c]) => ({ category, ...c, pct: c.max ? c.points / c.max : 0 }))
    .sort((a, b) => b.pct - a.pct);
}

function clamp01(x: number) {
  return Math.max(0, Math.min(1, x));
}
