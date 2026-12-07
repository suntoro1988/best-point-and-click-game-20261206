// The three verbs, and which verb a click means. Left click uses (or talks to an NPC,
// or uses the selected inventory item); right click always looks; a click with no item
// selected on a person talks.
export const LOOK = 'look';
export const USE = 'use';
export const TALK = 'talk';

/** The verb a left click on `hotspot` means, given the selected inventory item. */
export function verbFor(hotspot, selectedItem) {
  if (selectedItem) return USE;
  if (hotspot.talk) return TALK;
  return USE;
}

/** The verb icon a hotspot's tag shows: speech for people, hand for things, eye for looks. */
export function iconFor(hotspot) {
  if (hotspot.talk) return 'speech';
  if (hotspot.icon) return hotspot.icon;
  return 'hand';
}
