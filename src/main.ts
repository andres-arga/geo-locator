import "./styles.css";
import type { Map as MlMap } from "maplibre-gl";
import { CITIES, CITY_LIST, DEFAULT_CITY, type CityConfig } from "./cities";
import type { Place, PlacesFile } from "./cities/placeTypes";
import { createMap } from "./map/createMap";
import { applyLevel } from "./map/levels";
import { addResultLayers, addReviewLayers } from "./map/overlays";
import { GameController } from "./ui/game";
import {
  HEAT_COUNT_KEY, createMenu, effectiveSettings, isHeat, loadSettings, saveSettings, type PlaceCounts, type Settings,
} from "./ui/menu";
import { HeatGameController } from "./ui/heatGame";
import { countryIndex, type Countries, type CountryFeature, type HeatFile, type HeatQuestion } from "./game/heat";
import type { LevelOptions } from "./map/levels";
import { countBySet, filterPlaces } from "./game/state";
import { getBest, recordKey } from "./game/records";
import { createStartScreen } from "./ui/start";

const app = document.getElementById("app")!;
const baseUrl = new URL(import.meta.env.BASE_URL, location.href).href;

app.innerHTML = `<div class="layout">
  <div class="map-area" id="map-area"></div>
  <aside class="panel">
    <div class="panel-game" id="game" aria-live="polite"></div>
    <footer class="panel-foot"><button class="btn menu-btn" id="menu-btn" aria-haspopup="dialog">☰ Menú</button></footer>
  </aside>
</div>`;
const mapArea = document.getElementById("map-area")!;
const gameEl = document.getElementById("game")!;

// Last used options (or the simplest mode: location only, easy map, modifiers off).
let settings: Settings = loadSettings();
let game: GameController | HeatGameController | null = null;
/** Heat-map mode data (questions and country outlines), loaded once at startup. */
let heat: { questions: HeatQuestion[]; countries: Map<string, CountryFeature> } | null = null;

/** The heat-map mode always plays on the world map, with the bare (hard) style. */
const HEAT_CITY = "mundo";
const cityFor = (s: Settings) => (isHeat(s) ? HEAT_CITY : s.city);
function levelFor(s: Settings): LevelOptions {
  return isHeat(s) ? { level: "hard", streetNames: false } : { level: s.level, streetNames: effectiveSettings(s).streetNames };
}
const heatRecordKey = (s: Settings) => `geo-locator:best:heat:${s.length}`;

/** Different accent colour per mode, so it is clear which game is on. */
function markMode(s: Settings) {
  document.body.classList.toggle("mode-heat", isHeat(s));
}
/** Places of every city, loaded once at startup. */
const placesByCity: Record<string, Place[]> = {};
let counts: PlaceCounts = null;

// ------------------------------------------------------------------ map per city

interface CityMap {
  city: CityConfig;
  map: MlMap;
  el: HTMLElement;
  ready: Promise<void>;
}
let current: CityMap | null = null;

/** The map shows one city; switching city rebuilds it with that city's style and data. */
function showCity(cityId: string, level: LevelOptions = levelFor(settings)): CityMap {
  if (current?.city.id === cityId) {
    const cm = current;
    void cm.ready.then(() => applyLevel(cm.map, level));
    return current;
  }
  game?.destroy();
  game = null;
  current?.map.remove();
  mapArea.innerHTML = "";
  const city = CITIES[cityId] ?? CITIES[DEFAULT_CITY];
  const el = document.createElement("div");
  el.className = "map";
  mapArea.appendChild(el);
  const { map, loaded } = createMap(el, city, baseUrl);
  const ready = loaded.then(() => {
    addResultLayers(map);
    addReviewLayers(map);
    applyLevel(map, level);
  });
  current = { city, map, el, ready };
  // Exposed for automated checks (Playwright).
  (window as unknown as { __map: MlMap }).__map = map;
  return current;
}

async function start() {
  markMode(settings);
  const cm = showCity(cityFor(settings));
  await cm.ready;
  game?.destroy();
  game = null;
  cm.map.jumpTo({ center: cm.city.center, zoom: cm.city.zoom });
  if (isHeat(settings)) {
    if (!heat) return;
    const rounds = settings.length === "full" ? heat.questions.length : 7;
    game = new HeatGameController(cm.map, gameEl, cm.city, heat.questions, heat.countries, rounds, heatRecordKey(settings));
    return;
  }
  const eff = effectiveSettings(settings);
  const { level, size, orientation, timer } = eff;
  const places = filterPlaces(placesByCity[cm.city.id] ?? [], eff.placeSet);
  const rounds = eff.length === "full" ? places.length : undefined;
  const options = { level, size, orientation, timer, positionKMeters: cm.city.positionKMeters };
  game = new GameController(cm.map, cm.el, gameEl, cm.city, places, options, recordKey(cm.city.id, eff), rounds);
}

function useSettings(s: Settings) {
  settings = s;
  saveSettings(s);
  if (current?.city.id === cityFor(s)) applyLevel(current.map, levelFor(s));
}

const best = (s: Settings) => getBest(isHeat(s) ? heatRecordKey(s) : recordKey(s.city, effectiveSettings(s)));

const startScreen = createStartScreen(app, (s) => {
  useSettings(s);
  startScreen.hide();
  void start();
}, best, (draft) => {
  // Preview the chosen city (or the bare world map of the heat mode) behind the welcome card.
  markMode(draft);
  if (isHeat(draft)) showCity(HEAT_CITY, levelFor(draft));
  else if (counts?.[draft.city]?.all) showCity(draft.city, levelFor(draft));
});

function goHome() {
  markMode(settings);
  game?.destroy();
  game = null;
  if (current) current.map.jumpTo({ center: current.city.center, zoom: current.city.zoom });
  startScreen.show(settings);
}

const menu = createMenu({
  current: () => settings,
  counts: () => counts,
  best,
  onApply: (s) => {
    useSettings(s);
    void start();
  },
  onHome: goHome,
});
document.getElementById("menu-btn")!.addEventListener("click", () => menu.open());
gameEl.addEventListener("game:restart", () => void start());

// ------------------------------------------------------------------ startup

markMode(settings);
showCity(cityFor(settings));
startScreen.show(settings);

(async () => {
  // A city whose data is not generated yet simply has no places (shown as "próximamente").
  const heatLoad = Promise.all([
    fetch(new URL("data/heat/questions.json", baseUrl)).then((r) => (r.ok ? (r.json() as Promise<HeatFile>) : null)),
    fetch(new URL("data/heat/countries.json", baseUrl)).then((r) => (r.ok ? (r.json() as Promise<Countries>) : null)),
  ]).catch(() => [null, null] as const);
  const files = await Promise.all(
    CITY_LIST.map((c) =>
      fetch(new URL(c.places, baseUrl))
        .then((r) => (r.ok ? (r.json() as Promise<PlacesFile>) : null))
        .catch(() => null),
    ),
  );
  const all: Record<string, ReturnType<typeof countBySet>> = {};
  CITY_LIST.forEach((c, i) => {
    placesByCity[c.id] = files[i]?.places ?? [];
    all[c.id] = countBySet(placesByCity[c.id]);
  });
  const [hq, hc] = await heatLoad;
  if (hq && hc) heat = { questions: hq.questions, countries: countryIndex(hc) };
  all[HEAT_COUNT_KEY] = { all: heat?.questions.length ?? 0, stadiums: 0, landmarks: 0 };
  counts = all;
  const noHeat = isHeat(settings) && !heat;
  const noCity = !isHeat(settings) && !(counts[settings.city]?.all > 0);
  if (noHeat || noCity) {
    // Saved mode or city has no data (yet): fall back to the default places game.
    settings = { ...settings, mode: "places", city: noCity ? DEFAULT_CITY : settings.city };
    if (!(counts[settings.city]?.all > 0)) settings = { ...settings, city: DEFAULT_CITY };
    markMode(settings);
    showCity(settings.city);
    startScreen.show(settings);
  }
  await (current as CityMap | null)?.ready; // assigned inside showCity()
  startScreen.setReady(counts);
})().catch((e) => {
  gameEl.innerHTML = `<p class="error">No se pudieron cargar los datos: ${(e as Error).message}</p>`;
});
