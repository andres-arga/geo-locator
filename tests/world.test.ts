import { describe, expect, it } from "vitest";
import { positionPoints, scorePlacement, maxPointsPerGame } from "../src/game/scoring";
import { effectiveSettings, roundsFor, DEFAULT_SETTINGS } from "../src/ui/menu";
import { recordKey } from "../src/game/records";
import { mundo } from "../src/cities/mundo";
import type { Place } from "../src/cities/placeTypes";

describe("world scale", () => {
  const k = mundo.positionKMeters!;
  it("uses a km-scale position score", () => {
    expect(positionPoints(50_000, k)).toBeCloseTo(904.8, 1);
    expect(positionPoints(500_000, k)).toBeCloseTo(367.9, 1);
    expect(positionPoints(1_000_000, k)).toBeCloseTo(135.3, 1);
  });

  it("scorePlacement honours the per-map scale", () => {
    const place: Place = {
      id: "x", name: "X", category: "landmark", osm: "", centroid: [0, 0],
      footprint: { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [] } },
      eqDiameterM: 0, facadeBearing: null, bearingSource: null, symmetry: 1, modifiers: { size: false, orientation: false },
    };
    // ~111 km east of the place.
    const city = scorePlacement(place, { center: [1, 0], sizeRatio: 1, bearing: 0 }, { level: "easy", size: false, orientation: false });
    const world = scorePlacement(place, { center: [1, 0], sizeRatio: 1, bearing: 0 }, { level: "easy", size: false, orientation: false, positionKMeters: k });
    expect(city.total).toBe(0);
    expect(world.total).toBeGreaterThan(790);
  });
});

describe("world settings", () => {
  const chosen = { ...DEFAULT_SETTINGS, city: "mundo", size: true, orientation: true, placeSet: "stadiums" as const, streetNames: true };
  it("ignores modifiers, place sets and street names", () => {
    const eff = effectiveSettings(chosen);
    expect(eff).toMatchObject({ size: false, orientation: false, placeSet: "all", streetNames: false });
    expect(maxPointsPerGame(eff, 7)).toBe(7000);
    expect(recordKey("mundo", eff)).toBe("geo-locator:best:mundo:all:easy:size0:ori0");
  });
  it("keeps city settings untouched", () => {
    const caba = { ...chosen, city: "caba" };
    expect(effectiveSettings(caba)).toBe(caba);
  });
  it("counts rounds over every world place", () => {
    const counts = { mundo: { all: 28, stadiums: 0, landmarks: 28 } };
    expect(roundsFor({ ...chosen, length: "full" }, counts)).toBe(28);
    expect(roundsFor(chosen, counts)).toBe(7);
  });
});
