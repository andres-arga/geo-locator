import { mountSettingsForm, type BestLookup, type GameMode, type PlaceCounts, type Settings } from "./menu";

/** Title line and how-to for each mode. */
function intro(mode: GameMode): string {
  if (mode === "heat") {
    return `<header class="start-head">
            <h1 id="start-title">Geo Locator</h1>
            <p class="start-city">🔥 ¿Dónde hay más…?</p>
          </header>
          <ul class="start-how">
            <li><span aria-hidden="true">❓</span><span>Cada pregunta tiene su mapa de calor: dónde viven más elefantes, dónde se produce más café…</span></li>
            <li><span aria-hidden="true">📍</span><span>Tocá el mapa donde creas que hay <strong>más concentración</strong> y confirmá.</span></li>
            <li><span aria-hidden="true">🏆</span><span>Cuanto más caliente la zona, más puntos. Al final ves tu desempeño por categoría.</span></li>
          </ul>`;
  }
  return `<header class="start-head">
            <h1 id="start-title">Geo Locator</h1>
            <p class="start-city">📍 Lugares icónicos de Argentina y del mundo</p>
          </header>
          <ul class="start-how">
            <li><span aria-hidden="true">📍</span><span>Arrastrá cada lugar icónico al mapa, donde creas que está.</span></li>
            <li><span aria-hidden="true">📐</span><span>Si querés más desafío, acertá también su <strong>tamaño</strong> y hacia dónde mira su <strong>fachada</strong>.</span></li>
            <li><span aria-hidden="true">🏆</span><span>Cuanto más cerca, más puntos. Los mapas más vacíos multiplican el puntaje.</span></li>
          </ul>`;
}

export interface StartScreen {
  show: (current: Settings) => void;
  hide: () => void;
  /** Enable "Empezar" once the map and the data are loaded (counts per place set). */
  setReady: (counts: PlaceCounts) => void;
}

/** Welcome screen over the (blurred) map: what the game is, first options, start. */
export function createStartScreen(
  parent: HTMLElement,
  onStart: (s: Settings) => void,
  best: BestLookup,
  /** Called on every edit (e.g. to preview the chosen city behind the card). */
  onDraft?: (s: Settings) => void,
): StartScreen {
  const el = document.createElement("div");
  el.className = "start";
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-modal", "true");
  el.setAttribute("aria-labelledby", "start-title");
  parent.appendChild(el);
  let draft: Settings;
  let counts: PlaceCounts = null;

  const onEdit = (s: Settings) => {
    const modeChanged = s.mode !== draft.mode;
    draft = s;
    if (modeChanged) el.querySelector(".start-intro")!.innerHTML = intro(s.mode);
    onDraft?.(s);
  };
  const button = () => el.querySelector<HTMLButtonElement>("[data-start]")!;

  return {
    show(current) {
      draft = { ...current };
      el.innerHTML = `
        <div class="start-card">
          <div class="start-intro">${intro(draft.mode)}</div>
          <div class="settings"></div>
          <button class="btn primary start-btn" data-start ${counts ? "" : "disabled"}>${counts ? "Empezar" : "Cargando mapa…"}</button>
        </div>`;
      mountSettingsForm(el.querySelector(".settings")!, draft, counts, (s) => onEdit(s), best);
      button().addEventListener("click", () => onStart({ ...draft }));
      el.hidden = false;
      document.body.classList.add("on-start");
      // preventScroll: on small screens focusing would jump past the title and explanation.
      if (counts) button().focus({ preventScroll: true });
    },
    hide() {
      el.hidden = true;
      el.innerHTML = ""; // no hidden duplicate of the options form left in the page
      document.body.classList.remove("on-start");
    },
    setReady(c) {
      counts = c;
      // Re-render the form with the counts, keeping the current draft.
      if (!el.hidden && el.querySelector(".settings")) {
        mountSettingsForm(el.querySelector(".settings")!, draft, counts, (s) => onEdit(s), best);
      }
      const b = el.querySelector<HTMLButtonElement>("[data-start]");
      if (!b) return;
      b.disabled = !counts;
      b.textContent = counts ? "Empezar" : "Cargando mapa…";
      if (counts && !el.hidden) b.focus({ preventScroll: true });
    },
  };
}
