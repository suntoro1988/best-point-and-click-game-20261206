// The puzzle chain: nine story puzzles, solved from the story rather than by combining
// everything with everything. Each puzzle names the flag that proves it, and the chain
// is what the playthrough test walks, branch by branch.
import { hasFlag, puzzlesSolved } from '../state/game-state.js';

export const PUZZLES = [
  { id: 'clock_looked', name: 'Look at the stopped clock', hint: 'The tide clock door, on the jetty.' },
  { id: 'darto_clue', name: 'Ask Pak Darto about the key', hint: 'He cannot see without his glasses.' },
  { id: 'net_used', name: 'Free the fish in the net', hint: 'The fisherman\'s box holds two coins.' },
  { id: 'glasses_found', name: 'Find the spectacles', hint: 'Under the kerupuk tin at Sri\'s warung.' },
  { id: 'sri_settled', name: 'Settle with Mbok Sri', hint: 'Pay two coins, or promise to pay.' },
  { id: 'darto_trust', name: 'Decide about the glasses', hint: 'Give them to Darto, or keep them and read the almanac.' },
  { id: 'brass_key', name: 'Take the brass key', hint: 'Feed Belang the kerupuk first.' },
  { id: 'gears_solved', name: 'Set the three gears', hint: 'Moon HALF, tide FULL, wind NEW.' },
  { id: 'lamp_lit', name: 'Light the lamp', hint: 'Oil from the warung, then the lamp.' },
];

/** True when the named puzzle counts as solved in this state. */
export function checkSolved(state, id) {
  const f = state.flags;
  switch (id) {
    case 'clock_looked': return !!f.clock_looked;
    case 'darto_clue': return !!f.darto_clue;
    case 'net_used': return !!f.net_used;
    case 'glasses_found': return !!f.glasses_found;
    case 'sri_settled': return !!(f.sri_paid || f.sri_promise);
    case 'darto_trust': return f.darto_trust === 'give' || f.darto_trust === 'keep';
    case 'brass_key': return !!f.brass_key;
    case 'gears_solved': return !!f.gears_solved;
    case 'lamp_lit': return !!f.lamp_lit;
    default: return false;
  }
}

/** The count the top bar shows: "Puzzles n/9". */
export function puzzleCount(state) {
  return puzzlesSolved(state);
}

/** The next unsolved puzzle, for the journal's hint line. */
export function nextPuzzle(state) {
  return PUZZLES.find((puzzle) => !checkSolved(state, puzzle.id)) || null;
}

/** True when every puzzle is solved and the lamp is lit: the ending is earned. */
export function chainComplete(state) {
  return hasFlag(state, 'lamp_lit');
}
