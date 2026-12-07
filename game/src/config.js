// Every tuning number and colour in one place. The playfield is a fixed 1280x800 logical
// area; the renderer scales it to the window, so no rule below depends on the screen size.
export const FIELD = { width: 1280, height: 800, sceneTop: 64, sceneBottom: 680, groundY: 600 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display rate. */
export const STEP = 1 / 60;

/** Laras walks at this speed in logical pixels per second; a double-click skips the walk. */
export const LARAS = { speed: 340, arriveRadius: 40, height: 132, width: 58 };

/** The tide clock's countdown, in seconds, when a new game starts. It never ends the game. */
export const TIDE_START_SECONDS = 18 * 60 + 40;

/** localStorage key for the save slot (this browser only). */
export const SAVE_KEY = 'tide-clock-kampung-senja.save.v1';

export const PALETTE = {
  skyTop: '#2B1E4A',
  skyMid: '#8E3B5E',
  skyHorizon: '#F2A35E',
  seaDeep: '#173B57',
  seaLight: '#2F6F86',
  foam: '#E8E2C8',
  woodDark: '#4A2C1D',
  woodMid: '#7A4A2C',
  woodLight: '#B07A4A',
  lampGlow: '#FFC861',
  glowCore: '#FFF1C2',
  scarf: '#D7263D',
  paper: '#F4E6C8',
  paperDark: '#EAD9AE',
  ink: '#2A1C14',
  border: '#8B5A2B',
  hotspotRing: '#FFD34D',
  success: '#3FA34D',
  warning: '#E0572B',
  duskPurple: '#5B2A52',
  roofTeal: '#1F5C5A',
};

export const FONT_SERIF = 'Georgia, "Times New Roman", serif';
export const FONT_SANS = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Dialogue appears within this many milliseconds of the click that opens it. */
export const DIALOGUE_MAX_DELAY_MS = 250;

/** The nine story puzzles, in the order the chain teaches them. */
export const PUZZLE_IDS = [
  'clock_looked',
  'darto_clue',
  'net_used',
  'glasses_found',
  'sri_settled',
  'darto_trust',
  'brass_key',
  'gears_solved',
  'lamp_lit',
];
