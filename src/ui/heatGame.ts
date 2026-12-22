import { Marker, type Map as MlMap, type MapMouseEvent } from "maplibre-gl";
import { bbox, circle } from "@turf/turf";
import type { CityConfig } from "../cities";
import {
  HEAT_CATEGORIES, HEAT_SCORING, categorySummary, heatSpots, scoreHeat,
  type CountryFeature, type HeatQuestion, type HeatScore, type HeatSpot,
} from "../game/heat";
import { recordScore, type BestScore } from "../game/records";
import { addHeatLayers, clearHeat, removeHeat, showHeat } from "../map/heatOverlay";
import { esc, formatPoints } from "./format";

type Phase = "placing" | "adjusting" | "result" | "finished";

interface Round {
  question: HeatQuestion;
  spots: HeatSpot[];
  pin: [number, number] | null;
  score: HeatScore | null;
}

/**
 * "Mapa de calor" game: one question per round, the player drops a pin on the
 * world map and gets points by how hot that spot is in the question's heat map.
 */
export class HeatGameController {
  private rounds: Round[];
  private current = 0;
  private phase: Phase = "placing";
  private marker: Marker | null = null;
  private recordResult: { previous: BestScore | null; isRecord: boolean } | null = null;
  private onMapClick = (e: MapMouseEvent) => this.mapClick(e);

  constructor(
    private map: MlMap,
    private panel: HTMLElement,
    private world: CityConfig,
    questions: HeatQuestion[],
    private countries: Map<string, CountryFeature>,
    rounds: number,
    private recordKey?: string,
    random: () => number = Math.random,
  ) {
    const picked = shuffle(questions, random).slice(0, Math.min(rounds, questions.length));
    this.rounds = picked.map((q) => ({ question: q, spots: heatSpots(q, countries), pin: null, score: null }));
    addHeatLayers(map, countries);
    map.on("click", this.onMapClick);
    this.map.getCanvas().classList.add("heat-cursor");
    this.render();
  }

  destroy() {
    this.map.off("click", this.onMapClick);
    this.map.getCanvas().classList.remove("heat-cursor");
    this.marker?.remove();
    this.marker = null;
    removeHeat(this.map);
    this.panel.innerHTML = "";
  }

  private get round() {
    return this.rounds[this.current];
  }

  private get total() {
    return this.rounds.reduce((s, r) => s + (r.score?.points ?? 0), 0);
  }

  private get max() {
    return this.rounds.length * HEAT_SCORING.maxPoints;
  }

  // ------------------------------------------------------------- actions

  private mapClick(e: MapMouseEvent) {
    if (this.phase !== "placing" && this.phase !== "adjusting") return;
    this.setPin([e.lngLat.lng, e.lngLat.lat]);
  }

  private setPin(p: [number, number]) {
    this.round.pin = p;
    if (!this.marker) {
      const el = document.createElement("div");
      el.className = "heat-pin";
      el.setAttribute("aria-label", "Tu pin");
      this.marker = new Marker({ element: el, anchor: "bottom", draggable: true }).setLngLat(p).addTo(this.map);
      this.marker.on("drag", () => {
        const ll = this.marker!.getLngLat();
        this.round.pin = [ll.lng, ll.lat];
      });
    } else {
      this.marker.setLngLat(p);
    }
    if (this.phase === "placing") {
      this.phase = "adjusting";
      this.render();
    }
  }

  private pinAtCenter() {
    const c = this.map.getCenter();
    this.setPin([c.lng, c.lat]);
  }

  private confirm() {
    const r = this.round;
    if (!r.pin) return;
    r.score = scoreHeat(r.question, r.pin, this.countries);
    this.phase = "result";
    this.marker?.setDraggable(false);
    this.marker?.getElement().classList.add("locked");
    showHeat(this.map, r.spots, this.countries);
    this.frame(r);
    this.render();
  }

  private next() {
    this.marker?.remove();
    this.marker = null;
    clearHeat(this.map);
    if (this.current === this.rounds.length - 1) {
      this.phase = "finished";
      if (this.recordKey) this.recordResult = recordScore(this.recordKey, this.total, this.max);
      this.render();
      return;
    }
    this.current += 1;
    this.phase = "placing";
    this.map.easeTo({ center: this.world.center, zoom: this.world.zoom, duration: motion(700) });
    this.render();
  }

  /** Summary: show one question's heat map again, with the player's pin. */
  private review(i: number) {
    const r = this.rounds[i];
    this.marker?.remove();
    this.marker = null;
    showHeat(this.map, r.spots, this.countries);
    this.frame(r);
    if (r.pin) {
      const el = document.createElement("div");
      el.className = "heat-pin locked";
      this.marker = new Marker({ element: el, anchor: "bottom" }).setLngLat(r.pin).addTo(this.map);
    }
    this.panel.querySelectorAll<HTMLElement>("[data-review]").forEach((row) =>
      row.classList.toggle("selected", Number(row.dataset.review) === i),
    );
  }

  /** Frame the hot areas (intensity ≥ 0.5) and the player's pin. */
  private frame(r: Round) {
    const boxes: number[][] = r.spots
      .filter((s) => s.intensity >= 0.5)
      .map((s) => (s.zone ? bbox(circle(s.zone.center, s.zone.radiusKm, { units: "kilometers" })) : bbox(this.countries.get(s.code!)!)));
    if (r.pin) boxes.push([r.pin[0], r.pin[1], r.pin[0], r.pin[1]]);
    if (!boxes.length) return;
    const w = Math.min(...boxes.map((b) => b[0])), s = Math.min(...boxes.map((b) => b[1]));
    const e = Math.max(...boxes.map((b) => b[2])), n = Math.max(...boxes.map((b) => b[3]));
    this.map.fitBounds([[w, Math.max(s, -80)], [e, Math.min(n, 84)]], { padding: 60, maxZoom: 4, duration: motion(800) });
  }

  // ------------------------------------------------------------- view

  private render() {
    const finished = this.phase === "finished";
    const header = `
      <header class="panel-head">
        <div><strong>${finished ? "Partida terminada" : `Pregunta ${this.current + 1} de ${this.rounds.length}`}</strong></div>
        <div class="panel-score">${formatPoints(this.total)} pts <span class="muted">/ máx ${formatPoints(this.max)}</span></div>
      </header>`;
    const hadFocus = this.panel.contains(document.activeElement);
    this.panel.innerHTML = header + `<section class="panel-body">${finished ? this.summary() : this.body()}</section>`;
    this.bind();
    if (hadFocus) this.panel.querySelector<HTMLElement>(".btn.primary")?.focus({ preventScroll: true });
  }

  private questionCard(q: HeatQuestion): string {
    const cat = HEAT_CATEGORIES[q.category];
    return `<div class="heat-card">
        <span class="heat-cat">${cat.emoji} ${esc(cat.label)}</span>
        <p class="heat-q">${esc(q.question)}</p>
      </div>`;
  }

  private body(): string {
    const r = this.round;
    const card = this.questionCard(r.question);
    if (this.phase === "placing") {
      return `${card}
        <p class="hint">Tocá el mapa donde creas que hay más concentración. Podés hacer zoom y mover el mapa.</p>
        <button class="btn link" data-action="pin-center">Ubicá el pin en el mapa</button>`;
    }
    if (this.phase === "adjusting") {
      return `${card}
        <p class="hint">Arrastrá el pin o tocá otro punto para moverlo. Cuando estés seguro, confirmá.</p>
        <button class="btn primary" data-action="confirm">Confirmar</button>`;
    }
    // result
    const s = r.score!;
    const last = this.current === this.rounds.length - 1;
    const where = s.spot
      ? s.distanceKm === 0
        ? `Tu pin cayó en <strong>${esc(s.spot.name)}</strong>.`
        : `Tu pin quedó a <strong>${formatKm(s.distanceKm)}</strong> de <strong>${esc(s.spot.name)}</strong>.`
      : "Tu pin quedó lejos de todas las zonas calientes.";
    return `${card}
      <p class="heat-points"><strong>${formatPoints(s.points)}</strong> <span class="muted">/ ${formatPoints(HEAT_SCORING.maxPoints)} pts</span></p>
      <p class="heat-where">${where}</p>
      ${r.question.note ? `<p class="heat-note">💡 ${esc(r.question.note)}</p>` : ""}
      ${this.ranking(r)}
      <p class="heat-source muted">${esc(r.question.unit)} · Fuente: ${esc(r.question.source)}</p>
      <button class="btn primary" data-action="next">${last ? "Ver resultado final" : "Siguiente pregunta"}</button>`;
  }

  /** Top of the heat map, with bars, so the answer is readable without the map. */
  private ranking(r: Round): string {
    const top = r.spots.slice(0, 5);
    const rows = top.map((s) => `<li>
        <span class="heat-name">${esc(s.name)}</span>
        <span class="heat-bar"><span style="width:${Math.round(100 * s.intensity)}%"></span></span>
        ${s.value !== undefined ? `<span class="heat-val">${formatValue(s.value)}</span>` : ""}
      </li>`).join("");
    return `<ol class="heat-rank">${rows}</ol>`;
  }

  private summary(): string {
    const cats = categorySummary(this.rounds.map((r) => ({ question: r.question, points: r.score?.points ?? 0 })));
    const best = cats[0];
    const catRows = cats.map((c) => {
      const cat = HEAT_CATEGORIES[c.category];
      return `<li>
        <span class="heat-name">${cat.emoji} ${esc(cat.label)} <span class="muted">(${c.count})</span></span>
        <span class="heat-bar"><span style="width:${Math.round(100 * c.pct)}%"></span></span>
        <span class="heat-val">${Math.round(100 * c.pct)} %</span>
      </li>`;
    }).join("");
    const rows = this.rounds.map((r, i) => `<li data-review="${i}" tabindex="0" title="Ver en el mapa">
        <div class="row-top"><span class="heat-emoji" aria-hidden="true">${HEAT_CATEGORIES[r.question.category].emoji}</span><span class="name">${esc(r.question.question)}</span><strong>${formatPoints(r.score?.points ?? 0)}</strong></div>
      </li>`).join("");
    return `<p class="total">Total: <strong>${formatPoints(this.total)}</strong> pts <span class="muted">de ${formatPoints(this.max)}</span></p>
      ${this.recordLine()}
      <h3 class="heat-sub">Por categoría</h3>
      <ol class="heat-rank cats">${catRows}</ol>
      ${cats.length > 1 && best.pct >= 0.4 ? `<p class="muted">Tu fuerte: ${HEAT_CATEGORIES[best.category].emoji} ${esc(HEAT_CATEGORIES[best.category].label)}.</p>` : ""}
      <h3 class="heat-sub">Preguntas</h3>
      <ol class="summary-list">${rows}</ol>
      <p class="muted">Tocá una pregunta para ver su mapa de calor.</p>
      <div class="summary-actions">
        <button class="btn primary" data-action="restart">Jugar de nuevo</button>
      </div>`;
  }

  private recordLine(): string {
    const r = this.recordResult;
    if (!r) return "";
    if (r.isRecord) {
      return `<p class="record new">🏆 ¡Nuevo récord!${r.previous ? ` <span class="muted">Antes: ${formatPoints(r.previous.score)} pts</span>` : ""}</p>`;
    }
    return r.previous ? `<p class="record">Tu récord: <strong>${formatPoints(r.previous.score)}</strong> pts</p>` : "";
  }

  private bind() {
    const on = (action: string, fn: () => void) =>
      this.panel.querySelector<HTMLButtonElement>(`[data-action="${action}"]`)?.addEventListener("click", fn);
    on("pin-center", () => this.pinAtCenter());
    on("confirm", () => this.confirm());
    on("next", () => this.next());
    on("restart", () => this.panel.dispatchEvent(new CustomEvent("game:restart", { bubbles: true })));
    this.panel.querySelectorAll<HTMLElement>("[data-review]").forEach((row) => {
      const go = () => this.review(Number(row.dataset.review));
      row.addEventListener("click", go);
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          go();
        }
      });
    });
  }
}

function shuffle<T>(a: T[], random: () => number): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

function formatKm(km: number): string {
  return `${Math.round(km).toLocaleString("es-AR")} km`;
}

function formatValue(v: number): string {
  return v.toLocaleString("es-AR", { maximumFractionDigits: 1 });
}

function motion(ms: number): number {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? 0 : ms;
}
