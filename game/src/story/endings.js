// The three endings: trusted, self-reliant, and the cat's way. Which one plays is
// decided by what Laras did — gave the glasses or kept them, paid or promised, fed
// Belang or not — and the epilogue card lists every memory outcome by name.
import { catEndingLine, dartoEndingLine, sriEndingLine } from '../state/npc-memory.js';
import { LINES } from './dialogue-lines.js';

/** Which ending this state earns: 'trusted', 'self-reliant' or 'cats-way'. */
export function endingFor(state) {
  if (state.flags.darto_trust === 'give' && state.flags.cat_fed) return 'trusted';
  if (state.flags.darto_trust === 'keep') return 'self-reliant';
  return 'cats-way';
}

export const ENDING_TITLES = {
  trusted: 'THE VILLAGE TRUSTS YOU',
  'self-reliant': 'THE KEEPER READS ALONE',
  'cats-way': 'THE CAT\'S WAY HOME',
};

export function endingLine(state) {
  const ending = endingFor(state);
  if (ending === 'trusted') return LINES.endingTrusted;
  if (ending === 'self-reliant') return LINES.endingSelfReliant;
  return LINES.endingCatWay;
}

/** The memory outcomes the epilogue card lists, one line each. */
export function endingOutcomes(state) {
  return [dartoEndingLine(state), sriEndingLine(state), catEndingLine(state)];
}

/** The three alternative endings the card offers for a replay. */
export function alternativeEndings(state) {
  const current = endingFor(state);
  return Object.keys(ENDING_TITLES)
    .filter((key) => key !== current)
    .map((key) => ENDING_TITLES[key]);
}
