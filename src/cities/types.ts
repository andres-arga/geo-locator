export type BBox = [west: number, south: number, east: number, north: number];

export interface CityConfig {
  id: string;
  name: string;
  /**
   * "world": a global map without streets (position only, km scale, pin piece).
   * Omitted = a city.
   */
  kind?: "city" | "world";
  /** Distance scale k of the position score, in metres (default SCORING.position.kMeters). */
  positionKMeters?: number;
  /** Area covered by the tile extract and the playable map. */
  bbox: BBox;
  /** Initial view. */
  center: [number, number];
  zoom: number;
  minZoom: number;
  maxZoom: number;
  /** Paths relative to the site base URL. */
  tiles: string;
  /** City limit and big parks (cities only). */
  boundary?: string;
  majorParks?: string;
  places: string;
  /** Street names (or, in the world map, country names) never shown because they would give away a place. */
  hiddenStreetNames: string[];
  /**
   * Hard level: road classes (Protomaps kind_detail, e.g. "motorway") drawn ON TOP of
   * the blank city, as reference. Omit to keep the city completely blank.
   */
  hardRoads?: string[];
}
