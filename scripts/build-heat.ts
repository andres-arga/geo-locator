/**
 * Heat-map questions: validate scripts/sources/heat.questions.json against the
 * country outlines and write the game data plus a review report.
 *
 *   npx tsx scripts/build-heat.ts
 *
 * Needs public/data/heat/countries.json (scripts/build-countries.ts).
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { HEAT_CATEGORIES, countryIndex, heatSpots, type Countries, type HeatFile } from "../src/game/heat";

const src = JSON.parse(readFileSync("scripts/sources/heat.questions.json", "utf8")) as HeatFile;
const countries = JSON.parse(readFileSync("public/data/heat/countries.json", "utf8")) as Countries;
const index = countryIndex(countries);

const errors: string[] = [];
const ids = new Set<string>();
for (const q of src.questions) {
  if (ids.has(q.id)) errors.push(`${q.id}: duplicated id`);
  ids.add(q.id);
  if (!(q.category in HEAT_CATEGORIES)) errors.push(`${q.id}: unknown category ${q.category}`);
  if (q.kind === "countries") {
    for (const code of Object.keys(q.values ?? {})) if (!index.has(code)) errors.push(`${q.id}: unknown country code ${code}`);
    if (!Object.keys(q.values ?? {}).length) errors.push(`${q.id}: no values`);
  } else {
    for (const z of q.zones ?? []) {
      const [lon, lat] = z.center;
      if (Math.abs(lon) > 180 || Math.abs(lat) > 90) errors.push(`${q.id}: ${z.name} bad center`);
      if (!(z.weight > 0 && z.weight <= 1)) errors.push(`${q.id}: ${z.name} weight out of (0, 1]`);
      if (!(z.radiusKm > 0)) errors.push(`${q.id}: ${z.name} bad radius`);
    }
    if (!q.zones?.length) errors.push(`${q.id}: no zones`);
  }
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

mkdirSync("public/data/heat", { recursive: true });
writeFileSync("public/data/heat/questions.json", JSON.stringify(src));

const fmt = (v: number) => v.toLocaleString("es-AR");
const report = [
  "# Mapas de calor: preguntas y datos",
  "",
  "Generado por `scripts/build-heat.ts` a partir de `scripts/sources/heat.questions.json`.",
  "Puntaje: 1000 × intensidad de la zona × exp(−distancia / 500 km). Por país, intensidad = √(valor / máximo), o √((valor − piso) / (máximo − piso)) si la pregunta tiene piso.",
  "",
  ...src.questions.flatMap((q) => {
    const spots = heatSpots(q, index);
    return [
      `## ${HEAT_CATEGORIES[q.category].emoji} ${q.question}`,
      "",
      `- Tipo: ${q.kind === "countries" ? "por país" : "por zonas"} · ${q.unit}${q.perCapita ? " · por persona" : ""}${q.floor !== undefined ? ` · piso ${fmt(q.floor)}` : ""}`,
      `- Fuente: ${q.source}`,
      "",
      "| # | Zona | " + (q.kind === "countries" ? "Valor | " : "Radio | ") + "Puntos si el pin cae adentro |",
      "|---|---|---|---|",
      ...spots.map((s, i) =>
        `| ${i + 1} | ${s.name} | ${s.value !== undefined ? fmt(s.value) : `${s.zone!.radiusKm} km`} | ${Math.round(1000 * s.intensity)} |`),
      "",
    ];
  }),
].join("\n");
mkdirSync("scripts/reports", { recursive: true });
writeFileSync("scripts/reports/heat.md", report);
console.log(`${src.questions.length} questions OK → public/data/heat/questions.json, scripts/reports/heat.md`);
