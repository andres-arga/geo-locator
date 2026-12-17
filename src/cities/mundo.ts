import type { CityConfig } from "./types";

export const mundo: CityConfig = {
  id: "mundo",
  name: "Mundo",
  kind: "world",
  // Errors are hundreds of km here: 50 km ≈ 905 pts, 500 km ≈ 368, 1000 km ≈ 135.
  positionKMeters: 500_000,
  bbox: [-180, -85, 180, 85],
  center: [10, 25],
  zoom: 1.6,
  minZoom: 1,
  maxZoom: 11,
  tiles: "tiles/mundo.pmtiles",
  places: "data/cities/mundo/places.json",
  // The Vatican's label sits right on St. Peter's.
  hiddenStreetNames: ["Ciudad del Vaticano", "Vatican City", "Città del Vaticano"],
};
