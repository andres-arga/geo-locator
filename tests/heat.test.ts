import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import {
  HEAT_CATEGORIES, categorySummary, countryIndex, heatSpots, scoreHeat,
  type Countries, type HeatFile, type HeatQuestion,
} from "../src/game/heat";
import { DEFAULT_SETTINGS, roundsFor, HEAT_COUNT_KEY } from "../src/ui/menu";

const countries = countryIndex(JSON.parse(readFileSync("public/data/heat/countries.json", "utf8")) as Countries);
const data = JSON.parse(readFileSync("public/data/heat/questions.json", "utf8")) as HeatFile;
const byId = (id: string) => data.questions.find((q) => q.id === id)!;

describe("heat data", () => {
  it("has at least 20 questions with valid categories, codes and zones", () => {
    expect(data.questions.length).toBeGreaterThanOrEqual(20);
    expect(new Set(data.questions.map((q) => q.id)).size).toBe(data.questions.length);
    for (const q of data.questions) {
      expect(q.category in HEAT_CATEGORIES).toBe(true);
      const spots = heatSpots(q, countries);
      expect(spots.length).toBeGreaterThan(0);
      expect(spots[0].intensity).toBeCloseTo(1, 5); // the hottest area is worth the full score
      if (q.kind === "countries") for (const c of Object.keys(q.values!)) expect(countries.has(c), `${q.id} ${c}`).toBe(true);
    }
  });
});

describe("scoreHeat", () => {
  it("gives full points inside the hottest country and partial in a second-tier one", () => {
    const cafe = byId("cafe");
    expect(scoreHeat(cafe, [-47.9, -15.8], countries).points).toBe(1000); // Brasilia
    const vn = scoreHeat(cafe, [105.8, 21.0], countries); // Hanoi
    expect(vn.spot?.name).toBe("Vietnam");
    expect(vn.points).toBeGreaterThan(700);
    expect(vn.points).toBeLessThan(820);
  });

  it("falls off with distance outside every area", () => {
    const cafe = byId("cafe");
    const near = scoreHeat(cafe, [-34.0, -8.0], countries); // Atlantic, ~100 km off Brazil
    expect(near.distanceKm).toBeGreaterThan(0);
    expect(near.points).toBeGreaterThan(600);
    expect(scoreHeat(cafe, [10.0, 52.0], countries).points).toBeLessThan(50); // Germany
  });

  it("scores zones by distance to their edge", () => {
    const rayos: HeatQuestion = {
      id: "t", category: "naturaleza", question: "?", kind: "zones", unit: "", source: "",
      zones: [{ name: "A", center: [0, 0], radiusKm: 100, weight: 1 }, { name: "B", center: [40, 0], radiusKm: 100, weight: 0.5 }],
    };
    expect(scoreHeat(rayos, [0.5, 0], countries).points).toBe(1000);
    expect(scoreHeat(rayos, [40, 0], countries).points).toBe(500);
    const out = scoreHeat(rayos, [0, 2.7], countries); // ~300 km from A's centre → 200 km from its edge
    expect(out.spot?.name).toBe("A");
    expect(out.points).toBeGreaterThan(640);
    expect(out.points).toBeLessThan(690);
  });

  it("measures heat above the floor when a question has one", () => {
    const horas: HeatQuestion = {
      id: "t", category: "sociedad", question: "?", kind: "countries", unit: "", source: "", floor: 1200,
      values: { MEX: 2200, DEU: 1325, ARG: 1100 },
    };
    const spots = heatSpots(horas, countries);
    expect(spots.map((s) => s.code)).toEqual(["MEX", "DEU"]); // below the floor → no heat
    expect(spots[0].intensity).toBe(1);
    expect(spots[1].intensity).toBeCloseTo(Math.sqrt(125 / 1000), 5);
  });
});

describe("heat game helpers", () => {
  it("summarises points per category, best first", () => {
    const q = (category: HeatQuestion["category"]) => ({ ...byId("cafe"), category });
    const sum = categorySummary([
      { question: q("animales"), points: 200 }, { question: q("animales"), points: 400 },
      { question: q("deportes"), points: 900 },
    ]);
    expect(sum.map((c) => c.category)).toEqual(["deportes", "animales"]);
    expect(sum[1]).toMatchObject({ points: 600, max: 2000, count: 2, pct: 0.3 });
  });

  it("counts rounds from the number of questions", () => {
    const counts = { [HEAT_COUNT_KEY]: { all: 20, stadiums: 0, landmarks: 0 } };
    expect(roundsFor({ ...DEFAULT_SETTINGS, mode: "heat", length: "quick" }, counts)).toBe(7);
    expect(roundsFor({ ...DEFAULT_SETTINGS, mode: "heat", length: "full" }, counts)).toBe(20);
  });
});
