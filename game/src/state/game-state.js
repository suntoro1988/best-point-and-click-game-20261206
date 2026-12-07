// The game's whole state in one plain object, and the small helpers every system reads.
// Flags are the story's memory: dialogue, puzzles and endings all read them, never a
// separate copy. Inventory is an array of { id, label, icon, given } entries.
import { FIELD, LARAS, PUZZLE_IDS, TIDE_START_SECONDS } from '../config.js';

export function createState(seed) {
  return {
    seed: seed || 1,
    time: 0,
    screen: 'title',
    room: 'jetty',
    laras: { x: 300, y: FIELD.groundY, tx: 300, ty: FIELD.groundY, walking: false, dir: 1 },
    flags: {},
    coins: 0,
    inventory: [],
    selected: null,
    dialogue: null,
    banner: null,
    toasts: [],
    journalOpen: false,
    journal: [],
    gears: [0, 1, 2],
    hover: null,
    focus: null,
    ending: null,
    tideSeconds: TIDE_START_SECONDS,
    mouse: { x: -100, y: -100, inside: false },
    shotMode: false,
    shotName: null,
    startedAt: Date.now(),
  };
}

export function setFlag(state, name, value) {
  state.flags[name] = value === undefined ? true : value;
}

export function hasFlag(state, name) {
  return state.flags[name] === true;
}

/** Puzzles solved so far, counted from the flags the chain sets (0..9). */
export function puzzlesSolved(state) {
  const f = state.flags;
  const done = {
    clock_looked: !!f.clock_looked,
    darto_clue: !!f.darto_clue,
    net_used: !!f.net_used,
    glasses_found: !!f.glasses_found,
    sri_settled: !!(f.sri_paid || f.sri_promise),
    darto_trust: f.darto_trust === 'give' || f.darto_trust === 'keep',
    brass_key: !!f.brass_key,
    gears_solved: !!f.gears_solved,
    lamp_lit: !!f.lamp_lit,
  };
  return PUZZLE_IDS.filter((id) => done[id]).length;
}

export function hasItem(state, id) {
  return state.inventory.some((item) => item.id === id);
}

export function addItem(state, id, label, icon) {
  if (hasItem(state, id)) return false;
  state.inventory.push({ id, label, icon: icon || id, given: false });
  return true;
}

export function removeItem(state, id) {
  const at = state.inventory.findIndex((item) => item.id === id);
  if (at === -1) return false;
  state.inventory.splice(at, 1);
  if (state.selected === id) state.selected = null;
  return true;
}

/** Mark an item as given away: it stays visible in the strip, greyed, with a GIVEN tag. */
export function markGiven(state, id) {
  const item = state.inventory.find((entry) => entry.id === id);
  if (item) item.given = true;
}

export function addJournal(state, id, text) {
  if (state.journal.some((clue) => clue.id === id)) return;
  state.journal.push({ id, text, done: false });
}

export function checkJournal(state, id) {
  const clue = state.journal.find((entry) => entry.id === id);
  if (clue) clue.done = true;
}

export function moveLarasTo(state, x, y) {
  state.laras.tx = x;
  state.laras.ty = y === undefined ? state.laras.y : y;
  state.laras.walking = true;
}

/** Step Laras toward her target; returns true while she is still walking. */
export function stepLaras(state, dt) {
  const laras = state.laras;
  if (!laras.walking) return false;
  const dx = laras.tx - laras.x;
  const dy = laras.ty - laras.y;
  const dist = Math.hypot(dx, dy);
  const step = LARAS.speed * dt;
  if (dist <= Math.max(step, LARAS.arriveRadius)) {
    laras.x = laras.tx;
    laras.y = laras.ty;
    laras.walking = false;
    return false;
  }
  laras.x += (dx / dist) * step;
  laras.y += (dy / dist) * step;
  laras.dir = dx >= 0 ? 1 : -1;
  return true;
}
