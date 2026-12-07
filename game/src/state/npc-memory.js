// NPC memory: every deed the player does is remembered, and every greeting reads it back.
// Pak Darto, Mbok Sri and Belang each have at least three greetings, so the village answers
// differently after the player has helped, promised, kept or fed.
import { hasFlag } from './game-state.js';

export function rememberDeed(state, npc, deed, line) {
  state.flags[`deed_${npc}_${deed}`] = true;
  if (line) {
    state.toasts.push({ text: line, color: '#3FA34D', until: state.time + 4 });
  }
}

/** The greeting Pak Darto gives when Laras talks to him, from what she has done. */
export function greetingForDarto(state) {
  if (hasFlag(state, 'lamp_lit')) {
    return 'The light is back, Nduk. Bapak would have been proud of you tonight.';
  }
  if (state.flags.darto_trust === 'give') {
    return 'You brought my glasses back, Nduk. Then I will tell you where Bapak hid the winding key.';
  }
  if (state.flags.darto_trust === 'keep') {
    return 'You kept the glasses, hm? Fair enough — a keeper reads the almanac herself. Ask Sri for the page.';
  }
  if (hasFlag(state, 'glasses_found')) {
    return 'Those are my glasses in your hand, aren\'t they? My eyes are old, not blind, Nduk.';
  }
  if (hasFlag(state, 'darto_clue')) {
    return 'Still no glasses, Nduk? I dropped them reading the almanac at Sri\'s warung.';
  }
  return 'Nduk Laras! The tide clock stopped and the boats are out there in the dark.';
}

/** The greeting Mbok Sri gives, from whether the kerupuk was paid for or only promised. */
export function greetingForSri(state) {
  if (hasFlag(state, 'sri_paid')) {
    return 'Paid in full, Nduk. A customer like you may tear the almanac page — tonight only.';
  }
  if (hasFlag(state, 'sri_promise')) {
    return 'You promised, Nduk. A promise is a debt with a smile — I am counting on it.';
  }
  if (hasFlag(state, 'glasses_found')) {
    return 'Careful with that tin, Nduk! The kerupuk is two coins, and my patience is thinner.';
  }
  return 'Laras! Come in, come in. The radio says the tide is coming early tonight.';
}

/** What Belang the cat does, from whether it has been fed. */
export function greetingForCat(state) {
  if (hasFlag(state, 'cat_fed')) {
    return 'Belang purrs, tail high, and lets you lift the brass key from its collar.';
  }
  if (hasFlag(state, 'brass_key')) {
    return 'Belang watches you go, the empty collar jingling once.';
  }
  if (hasFlag(state, 'cat_on_roof')) {
    return 'Belang watches from the roof, the brass key glinting on its collar — too high to reach without the rope.';
  }
  return 'Belang sits on the crate, guarding something shiny on its collar, and will not move.';
}

/** The line Pak Darto says about the player's earlier choice, again, in the ending. */
export function dartoEndingLine(state) {
  if (state.flags.darto_trust === 'give') return 'Pak Darto: trusted you (glasses returned)';
  if (state.flags.darto_trust === 'keep') return 'Pak Darto: you read the almanac yourself';
  return 'Pak Darto: still waiting for his glasses';
}

/** The line Mbok Sri's ending card shows. */
export function sriEndingLine(state) {
  if (hasFlag(state, 'sri_paid')) return 'Mbok Sri: paid in full';
  if (hasFlag(state, 'sri_promise')) return 'Mbok Sri: still owed a promise';
  return 'Mbok Sri: never settled the kerupuk';
}

/** The line Belang's ending card shows. */
export function catEndingLine(state) {
  if (hasFlag(state, 'cat_fed')) return 'Belang: fed, and happy';
  return 'Belang: still guarding the crate';
}
