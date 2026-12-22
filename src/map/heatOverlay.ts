import type { GeoJSONSource, Map as MlMap } from "maplibre-gl";
import type { Feature, FeatureCollection } from "geojson";
import { circle } from "@turf/turf";
import type { HeatSpot, CountryFeature } from "../game/heat";

const EMPTY: FeatureCollection = { type: "FeatureCollection", features: [] };

/** Yellow → orange → red by intensity (0..1). */
const HEAT_COLOR = ["interpolate", ["linear"], ["get", "i"], 0, "#fde68a", 0.45, "#f59e0b", 0.8, "#e4572e", 1, "#c81d25"];

/**
 * Heat-map layers (countries filled by intensity, zones as soft concentric discs).
 * Added once per map; the data is swapped per question.
 */
export function addHeatLayers(map: MlMap, countries: Map<string, CountryFeature>) {
  setBorders(map, true);
  if (map.getSource("heat")) return;
  // Country borders as a placing aid (only while the heat game runs: the world places mode hides them on purpose).
  map.addSource("heat-borders", { type: "geojson", data: { type: "FeatureCollection", features: [...countries.values()] } });
  map.addLayer({
    id: "heat-borders",
    type: "line",
    source: "heat-borders",
    paint: { "line-color": "#8a7f6a", "line-opacity": 0.7, "line-width": ["interpolate", ["linear"], ["zoom"], 1, 0.5, 5, 1.2] as never },
  });
  map.addSource("heat", { type: "geojson", data: EMPTY });
  map.addLayer({
    id: "heat-fill",
    type: "fill",
    source: "heat",
    paint: { "fill-color": HEAT_COLOR as never, "fill-opacity": ["get", "o"] as never },
  });
  map.addLayer({
    id: "heat-outline",
    type: "line",
    source: "heat",
    filter: ["==", ["get", "kind"], "country"],
    paint: { "line-color": "#9a3412", "line-opacity": 0.45, "line-width": 0.6 },
  });
}

/** Show a question's heat map (spots from heatSpots()). */
export function showHeat(map: MlMap, spots: HeatSpot[], countries: Map<string, CountryFeature>) {
  const features: Feature[] = [];
  // Coldest first, so hotter areas are drawn on top.
  for (const s of [...spots].reverse()) {
    if (s.code) {
      const f = countries.get(s.code);
      if (f) features.push({ type: "Feature", geometry: f.geometry, properties: { kind: "country", i: s.intensity, o: 0.25 + 0.5 * s.intensity } });
    } else if (s.zone) {
      // Soft edge: a wide faint halo, the zone itself, and a hot core.
      const z = s.zone;
      for (const [k, o] of [[1.5, 0.16], [1.0, 0.34], [0.55, 0.4]] as const) {
        const ring = circle(z.center, z.radiusKm * k, { steps: 64, units: "kilometers" });
        features.push({ ...ring, properties: { kind: "zone", i: s.intensity, o: o * (0.45 + 0.55 * s.intensity) } });
      }
    }
  }
  (map.getSource("heat") as GeoJSONSource | undefined)?.setData({ type: "FeatureCollection", features });
}

export function clearHeat(map: MlMap) {
  (map.getSource("heat") as GeoJSONSource | undefined)?.setData(EMPTY);
}

/** Leaving the heat game: clear the heat and hide the borders. */
export function removeHeat(map: MlMap) {
  clearHeat(map);
  setBorders(map, false);
}

function setBorders(map: MlMap, visible: boolean) {
  if (map.getLayer("heat-borders")) map.setLayoutProperty("heat-borders", "visibility", visible ? "visible" : "none");
}
