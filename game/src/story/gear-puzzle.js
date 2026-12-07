// The gear puzzle: three brass gears in the clock room, each set to a tide-phase —
// NEW, HALF or FULL. The almanac page says tonight's phases: moon HALF, tide FULL,
// wind NEW. A wrong combination gives a clear hint line, never a reset.
export const PHASES = ['NEW', 'HALF', 'FULL'];
export const PHASE_SYMBOLS = ['○', '◐', '●'];
export const REQUIRED = [1, 2, 0];
export const GEAR_NAMES = ['Moon gear', 'Tide gear', 'Wind gear'];

/** Click a gear: it turns to the next phase and returns the new phase index. */
export function clickGear(state, index) {
  state.gears[index] = (state.gears[index] + 1) % 3;
  return state.gears[index];
}

/** True when all three gears match the almanac's phases. */
export function gearsMatch(state) {
  return state.gears.every((phase, i) => phase === REQUIRED[i]);
}

/** The hint line a wrong combination earns: which gear is wrong, by name. */
export function wrongGearHint(state) {
  for (let i = 0; i < 3; i += 1) {
    if (state.gears[i] !== REQUIRED[i]) {
      return `The ${GEAR_NAMES[i].toLowerCase()} is wrong — the almanac page says ${PHASES[REQUIRED[i]]}.`;
    }
  }
  return 'The gears grind and stop. Something is still wrong.';
}

/** A one-line summary of the current gear settings, for the journal. */
export function gearSummary(state) {
  return GEAR_NAMES.map((name, i) => `${name}: ${PHASES[state.gears[i]]}`).join(' · ');
}
