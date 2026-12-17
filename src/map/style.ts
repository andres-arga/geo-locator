import type { LayerSpecification, StyleSpecification } from "maplibre-gl";
import type { MapLevel } from "../config/game";
import type { CityConfig } from "../cities";

/**
 * A single style for every difficulty. Each layer declares in which levels it is
 * visible via metadata["geo:levels"]; levels.ts toggles visibility at runtime.
 *
 * Anti-spoiler rule: no POIs, buildings, place/neighbourhood labels or park names
 * are ever drawn. Land uses that would give a landmark away (stadiums, pitches)
 * are omitted; cemeteries are painted as generic green.
 *
 * Source schema: Protomaps basemap v4 (layers earth, water, landuse, roads, ...).
 */

export const COLORS = {
  paper: "#f7f4ec",
  earth: "#efeadf",
  water: "#a9cde0",
  green: "#cfe3bf",
  minor: "#ffffff",
  minorCasing: "#ddd6c8",
  major: "#fbe3a6",
  majorCasing: "#d8bd7a",
  highway: "#f4b860",
  highwayCasing: "#c98a2e",
  rail: "#8f8a80",
  boundary: "#5b4a8b",
  cityBlank: "#f6f1e4", // cream: lighter than the outskirts, not pure white
  label: "#5a5448",
};

type GeoMeta = { "geo:levels": MapLevel[]; "geo:streetNames"?: boolean };
type GeoLayer = LayerSpecification & { metadata: GeoMeta };

const ALL: MapLevel[] = ["easy", "medium", "hard"];
const EASY: MapLevel[] = ["easy"];
const EASY_HARD: MapLevel[] = ["easy", "hard"];

// No "grass": stadium pitches are often tagged landuse=grass and would reveal them.
const GREEN_KINDS = [
  "park", "garden", "recreation_ground", "nature_reserve",
  "village_green", "cemetery", "golf_course", "playground", "wood", "forest",
];

// Road classes, matched on the Protomaps `kind_detail` (OSM highway=*) property.
const HIGHWAYS = ["motorway", "motorway_link"];
const AVENUES = ["trunk", "trunk_link", "primary", "primary_link"];
const SECONDARY = ["secondary", "secondary_link", "tertiary", "tertiary_link"];
const MINOR = ["residential", "unclassified", "living_street"];

function meta(levels: MapLevel[], extra: Partial<GeoMeta> = {}): GeoMeta {
  return { "geo:levels": levels, ...extra };
}

const ATTRIBUTION =
  '© <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap contributors</a> (ODbL) · <a href="https://protomaps.com" target="_blank">Protomaps</a>';

export function buildStyle(city: CityConfig, baseUrl: string): StyleSpecification {
  if (city.kind === "world") return buildWorldStyle(city, baseUrl);
  const abs = (p: string) => new URL(p, baseUrl).href;
  const hidden = city.hiddenStreetNames;

  const layers: GeoLayer[] = [
    {
      id: "background",
      type: "background",
      paint: { "background-color": COLORS.paper },
      metadata: meta(ALL),
    },
    {
      id: "earth",
      type: "fill",
      source: "osm",
      "source-layer": "earth",
      paint: { "fill-color": COLORS.earth },
      metadata: meta(ALL),
    },
    {
      id: "landuse-green",
      type: "fill",
      source: "osm",
      "source-layer": "landuse",
      filter: ["in", ["get", "kind"], ["literal", GREEN_KINDS]],
      paint: { "fill-color": COLORS.green },
      metadata: meta(EASY_HARD),
    },
    {
      id: "major-parks",
      type: "fill",
      source: "major-parks",
      paint: { "fill-color": COLORS.green },
      metadata: meta(["medium"]),
    },
    {
      id: "water",
      type: "fill",
      source: "osm",
      "source-layer": "water",
      // Areas only, and no fountains/pools (they would mark landmarks such as Floralis).
      filter: [
        "all",
        ["in", ["geometry-type"], ["literal", ["Polygon", "MultiPolygon"]]],
        ["in", ["get", "kind"], ["literal", ["water", "ocean", "lake", "river"]]],
      ],
      paint: { "fill-color": COLORS.water },
      metadata: meta(ALL),
    },
    roadLine("roads-minor-casing", MINOR, COLORS.minorCasing, [[12.5, 0.5], [17, 9]], EASY, 12.5),
    roadLine("roads-minor", MINOR, COLORS.minor, [[12.5, 0.3], [17, 7]], EASY, 12.5),
    {
      id: "rail",
      type: "line",
      source: "osm",
      "source-layer": "roads",
      // Surface railways only: no subway, platforms or dismantled lines.
      filter: ["all", ["==", ["get", "kind"], "rail"], ["==", ["get", "kind_detail"], "rail"]],
      paint: {
        "line-color": COLORS.rail,
        "line-width": ["interpolate", ["linear"], ["zoom"], 11, 0.6, 17, 2],
        "line-dasharray": [3, 2],
      },
      metadata: meta(EASY_HARD),
    },
    roadLine("roads-secondary-casing", SECONDARY, COLORS.majorCasing, [[11, 0.6], [17, 12]], EASY),
    roadLine("roads-secondary", SECONDARY, COLORS.major, [[11, 0.4], [17, 9.5]], EASY),
    roadLine("roads-major-casing", AVENUES, COLORS.majorCasing, [[11, 0.9], [17, 15]], ALL),
    roadLine("roads-major", AVENUES, COLORS.major, [[11, 0.6], [17, 12]], ALL),
    roadLine("roads-highway-casing", HIGHWAYS, COLORS.highwayCasing, [[10, 1.2], [17, 17]], ALL),
    roadLine("roads-highway", HIGHWAYS, COLORS.highway, [[10, 0.8], [17, 13]], ALL),
    {
      // Hard level: the outskirts keep land, water, greens, main roads and rail for
      // context, and this mask blanks out the whole city territory above them.
      id: "city-mask",
      type: "fill",
      source: "boundary",
      paint: { "fill-color": COLORS.cityBlank },
      metadata: meta(["hard"]),
    },
    ...(city.hardRoads?.length
      ? [
          roadLine("hard-roads-casing", city.hardRoads, COLORS.highwayCasing, [[10, 1.4], [17, 17]], ["hard"]),
          roadLine("hard-roads", city.hardRoads, COLORS.highway, [[10, 0.9], [17, 13]], ["hard"]),
        ]
      : []),
    {
      id: "city-boundary",
      type: "line",
      source: "boundary",
      paint: {
        "line-color": COLORS.boundary,
        "line-width": ["interpolate", ["linear"], ["zoom"], 10, 1.5, 16, 3.5],
      },
      metadata: meta(ALL),
    },
    {
      id: "street-names",
      type: "symbol",
      source: "osm",
      "source-layer": "roads",
      minzoom: 13.5,
      filter: [
        "all",
        ["in", ["get", "kind"], ["literal", ["highway", "major_road", "minor_road", "other"]]],
        ["has", "name"],
        ["!", ["in", ["get", "name"], ["literal", hidden]]],
      ],
      layout: {
        "symbol-placement": "line",
        "text-field": ["get", "name"],
        "text-font": ["Noto Sans Regular"],
        "text-size": ["interpolate", ["linear"], ["zoom"], 14, 10, 17, 13],
        "text-max-angle": 30,
      },
      paint: {
        "text-color": COLORS.label,
        "text-halo-color": "#ffffff",
        "text-halo-width": 1.5,
      },
      metadata: meta(EASY, { "geo:streetNames": true }),
    },
  ];

  return {
    version: 8,
    // Built by concatenation: new URL() would percent-encode the {tokens}.
    glyphs: `${abs("fonts/")}{fontstack}/{range}.pbf`,
    sources: {
      osm: {
        type: "vector",
        url: `pmtiles://${abs(city.tiles)}`,
        attribution: ATTRIBUTION,
      },
      boundary: { type: "geojson", data: city.boundary ? abs(city.boundary) : EMPTY },
      "major-parks": { type: "geojson", data: city.majorParks ? abs(city.majorParks) : EMPTY },
    },
    layers,
  };
}

const EMPTY: GeoJSON.FeatureCollection = { type: "FeatureCollection", features: [] };

/** Soft natural colours for the world map's land cover (Protomaps `landcover` kinds). */
const WORLD_LANDCOVER: Record<string, string> = {
  forest: "#c9dcb0",
  grassland: "#e2e8c4",
  scrub: "#e4e2c0",
  farmland: "#ece8cc",
  barren: "#efdfbf",
  glacier: "#fbfcfd",
};

/**
 * World map (Protomaps extract up to z6; every layer here is already in that file):
 * - all levels: land cover (forest, desert, ice…), sea and lakes;
 * - easy/medium: country and province borders, motorways/trunks and rivers;
 * - easy only: urban areas, city dots and country names (Spanish).
 * Never city names or POIs: they would give places away.
 */
function buildWorldStyle(city: CityConfig, baseUrl: string): StyleSpecification {
  const abs = (p: string) => new URL(p, baseUrl).href;
  const EASY_MEDIUM: MapLevel[] = ["easy", "medium"];
  const layers: GeoLayer[] = [
    { id: "background", type: "background", paint: { "background-color": COLORS.water }, metadata: meta(ALL) },
    {
      id: "earth",
      type: "fill",
      source: "osm",
      "source-layer": "earth",
      paint: { "fill-color": COLORS.cityBlank },
      metadata: meta(ALL),
    },
    {
      // Natural land cover (forests, grassland, deserts, ice): already in the world tiles,
      // so it adds no download weight and gives the map texture without naming anything.
      id: "landcover",
      type: "fill",
      source: "osm",
      "source-layer": "landcover",
      filter: ["in", ["get", "kind"], ["literal", Object.keys(WORLD_LANDCOVER)]],
      paint: {
        "fill-color": ["match", ["get", "kind"], ...Object.entries(WORLD_LANDCOVER).flat(), COLORS.cityBlank],
        "fill-opacity": ["interpolate", ["linear"], ["zoom"], 2, 0.75, 6, 0.6],
      } as never,
      metadata: meta(ALL),
    },
    {
      // Big urban areas as grey patches: shows where the cities are, without their names.
      id: "urban",
      type: "fill",
      source: "osm",
      "source-layer": "landcover",
      filter: ["==", ["get", "kind"], "urban_area"],
      paint: { "fill-color": "#ddd3c6", "fill-opacity": 0.85 },
      metadata: meta(EASY),
    },
    {
      // Medium/hard: fill urban areas like farmland, so big cities don't show up as
      // blank holes in the vegetation.
      id: "urban-masked",
      type: "fill",
      source: "osm",
      "source-layer": "landcover",
      filter: ["==", ["get", "kind"], "urban_area"],
      paint: { "fill-color": WORLD_LANDCOVER.farmland, "fill-opacity": 0.75 },
      metadata: meta(["medium", "hard"]),
    },
    {
      id: "water",
      type: "fill",
      source: "osm",
      "source-layer": "water",
      filter: ["in", ["geometry-type"], ["literal", ["Polygon", "MultiPolygon"]]],
      paint: { "fill-color": COLORS.water },
      metadata: meta(ALL),
    },
    {
      id: "region-borders",
      type: "line",
      source: "osm",
      "source-layer": "boundaries",
      filter: ["==", ["get", "kind"], "region"],
      minzoom: 3,
      layout: { "line-join": "round" },
      paint: { "line-color": COLORS.boundary, "line-opacity": 0.3, "line-width": 0.6, "line-dasharray": [3, 2] },
      metadata: meta(EASY_MEDIUM),
    },
    {
      id: "world-roads",
      type: "line",
      source: "osm",
      "source-layer": "roads",
      filter: ["in", ["get", "kind_detail"], ["literal", ["motorway", "trunk"]]],
      minzoom: 3,
      layout: { "line-cap": "round", "line-join": "round" },
      paint: {
        "line-color": "#d9a66b",
        "line-opacity": ["interpolate", ["linear"], ["zoom"], 3, 0.45, 6, 0.8],
        "line-width": ["interpolate", ["linear"], ["zoom"], 3, 0.4, 6, 1, 8, 1.8, 11, 2.6],
      },
      metadata: meta(EASY_MEDIUM),
    },
    {
      id: "rivers",
      type: "line",
      source: "osm",
      "source-layer": "water",
      filter: ["in", ["geometry-type"], ["literal", ["LineString", "MultiLineString"]]],
      paint: { "line-color": COLORS.water, "line-width": ["interpolate", ["linear"], ["zoom"], 3, 0.5, 8, 1.6, 11, 2.4] },
      metadata: meta(EASY_MEDIUM),
    },
    {
      id: "country-borders",
      type: "line",
      source: "osm",
      "source-layer": "boundaries",
      filter: ["==", ["get", "kind"], "country"],
      layout: { "line-join": "round" },
      paint: {
        "line-color": COLORS.boundary,
        "line-opacity": 0.55,
        "line-width": ["interpolate", ["linear"], ["zoom"], 1, 0.5, 6, 1.4],
      },
      metadata: meta(EASY_MEDIUM),
    },
    {
      // Cities as plain dots, never with their names (a "París" label would give the answer away).
      id: "city-dots",
      type: "circle",
      source: "osm",
      "source-layer": "places",
      filter: ["all", ["==", ["get", "kind"], "locality"], ["==", ["get", "kind_detail"], "city"]],
      minzoom: 3,
      paint: {
        "circle-color": "#8a7f72",
        "circle-radius": ["interpolate", ["linear"], ["zoom"], 3, 1.2, 6, 2.2, 8, 3, 11, 4],
        "circle-stroke-color": "#ffffff",
        "circle-stroke-width": 0.6,
      },
      metadata: meta(EASY),
    },
    {
      id: "country-names",
      type: "symbol",
      source: "osm",
      "source-layer": "places",
      filter: [
        "all",
        ["==", ["get", "kind"], "country"],
        ["!", ["in", ["coalesce", ["get", "name:es"], ["get", "name"]], ["literal", city.hiddenStreetNames]]],
        ["!", ["in", ["get", "name"], ["literal", city.hiddenStreetNames]]],
      ],
      layout: {
        "text-field": ["coalesce", ["get", "name:es"], ["get", "name"]],
        "text-font": ["Noto Sans Regular"],
        "text-size": ["interpolate", ["linear"], ["zoom"], 2, 10, 6, 14],
        "text-max-width": 7,
        "symbol-sort-key": ["get", "sort_key"],
      },
      paint: { "text-color": COLORS.label, "text-halo-color": "#ffffff", "text-halo-width": 1.4 },
      metadata: meta(EASY),
    },
  ];
  return {
    version: 8,
    glyphs: `${abs("fonts/")}{fontstack}/{range}.pbf`,
    sources: { osm: { type: "vector", url: `pmtiles://${abs(city.tiles)}`, attribution: ATTRIBUTION } },
    layers,
  };
}

function roadLine(
  id: string,
  details: string[],
  color: string,
  widths: [number, number][],
  levels: MapLevel[],
  minzoom?: number,
): GeoLayer {
  return {
    id,
    type: "line",
    source: "osm",
    "source-layer": "roads",
    ...(minzoom !== undefined ? { minzoom } : {}),
    filter: ["in", ["get", "kind_detail"], ["literal", details]],
    layout: { "line-cap": "round", "line-join": "round" },
    paint: {
      "line-color": color,
      "line-width": ["interpolate", ["exponential", 1.6], ["zoom"], ...widths.flat()],
    },
    metadata: meta(levels),
  } as GeoLayer;
}
