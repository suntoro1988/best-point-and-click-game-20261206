// Save and restore through localStorage, on every state change. A reload in the middle
// of the game brings the same room, flags, inventory and puzzle count back, and play
// continues to the ending from there. Nothing here ever throws into the game loop.
import { SAVE_KEY } from '../config.js';

const SAVED_FIELDS = ['room', 'flags', 'coins', 'inventory', 'gears', 'journal', 'tideSeconds'];

export function saveGame(state) {
  try {
    const data = {};
    for (const field of SAVED_FIELDS) data[field] = state[field];
    data.laras = { x: state.laras.x, y: state.laras.y };
    data.savedAt = new Date().toISOString();
    window.localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    return true;
  } catch (err) {
    return false;
  }
}

export function loadGame(state) {
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object' || !data.room) return false;
    for (const field of SAVED_FIELDS) {
      if (data[field] !== undefined) state[field] = data[field];
    }
    if (data.laras) {
      state.laras.x = data.laras.x;
      state.laras.y = data.laras.y;
      state.laras.tx = data.laras.x;
      state.laras.ty = data.laras.y;
      state.laras.walking = false;
    }
    state.screen = 'play';
    state.dialogue = null;
    state.banner = null;
    state.toasts = [];
    return true;
  } catch (err) {
    return false;
  }
}

export function hasSave() {
  try {
    return window.localStorage.getItem(SAVE_KEY) !== null;
  } catch (err) {
    return false;
  }
}

export function clearSave() {
  try {
    window.localStorage.removeItem(SAVE_KEY);
  } catch (err) {
    // A save that cannot be cleared is ignored; the game still plays.
  }
}
