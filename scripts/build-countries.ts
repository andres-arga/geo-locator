/**
 * Country outlines for the heat-map mode ("¿Dónde hay más…?").
 *
 * Source: Natural Earth 1:50m Admin 0 countries (public domain), simplified so the
 * file stays small. Each feature keeps only its code (ADM0_A3) and Spanish name.
 *
 *   NODE_USE_ENV_PROXY=1 npx tsx scripts/build-countries.ts
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { simplify, truncate } from "@turf/turf";
import type { Feature, FeatureCollection, MultiPolygon, Polygon } from "geojson";

const URL_NE =
  "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson";
const OUT = "public/data/heat/countries.json";

/** Spanish names that read better than Natural Earth's. */
const NAME_FIX: Record<string, string> = {
  TWN: "Taiwán",
  USA: "Estados Unidos",
  GBR: "Reino Unido",
  CHN: "China",
  KOR: "Corea del Sur",
  PRK: "Corea del Norte",
  COD: "R. D. del Congo",
  COG: "República del Congo",
  RUS: "Rusia",
};

const res = await fetch(URL_NE);
if (!res.ok) throw new Error(`Natural Earth download failed: HTTP ${res.status}`);
const src = (await res.json()) as FeatureCollection<Polygon | MultiPolygon, Record<string, string>>;

const features: Feature<Polygon | MultiPolygon>[] = src.features
  .filter((f) => f.properties.ADM0_A3 !== "ATA") // Antarctica has no country values
  .map((f) => {
    const code = f.properties.ADM0_A3;
    const name = NAME_FIX[code] ?? f.properties.NAME_ES ?? f.properties.NAME;
    const g = truncate(simplify(f, { tolerance: 0.04, highQuality: true }), { precision: 2 });
    return { type: "Feature", properties: { code, name }, geometry: g.geometry };
  });

mkdirSync("public/data/heat", { recursive: true });
const json = JSON.stringify({ type: "FeatureCollection", features });
writeFileSync(OUT, json);
console.log(`${features.length} countries → ${OUT} (${Math.round(json.length / 1024)} KB)`);
