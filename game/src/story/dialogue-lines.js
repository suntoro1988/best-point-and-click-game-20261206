// Every line of dialogue in the game, in one place, so the story can be read without
// opening the rooms. Lines are plain strings; choices are { label, run } pairs the
// dialogue box renders as numbered replies.
export const LINES = {
  clockDoorLocked: [
    'The tide clock door is locked, and the big hand has stopped at half past six.',
    'Somewhere inside, the gears are silent. The boats cannot come home without this light.',
  ],
  clockDoorKeyHint: [
    'The key is where Bapak kept things the cat liked, Darto said. The cat, then.',
  ],
  netEmpty: [
    'A tangled fishing net, heavy with weed. Something glints underneath it.',
  ],
  netFreed: [
    'You free a trapped fish. It flips once, silver in the dusk, and is gone.',
    'Under the net, the fisherman\'s box: two coins, left for whoever helps the catch.',
  ],
  lanternPost: [
    'The lantern post burns low. Its oil is nearly gone — the warung keeps the spare tin.',
  ],
  seaView: [
    'The sea is turning black at the edges. Somewhere out there, the night boats wait for a light.',
  ],
  warungDoor: [
    'Mbok Sri\'s warung, warm as a hug. The smell of kerupuk and coffee rolls out the door.',
  ],
  radio: [
    'The radio crackles: "...tide coming early tonight, fishermen, come home before high water..."',
  ],
  kerupukTin: [
    'You lift the kerupuk tin — and knock the whole stack over. Kerupuk everywhere.',
    'Under the tin: a pair of spectacles, dropped by an old man reading the almanac.',
  ],
  kerupukTinAgain: [
    'The tin is empty now, and Sri is still watching the floor you have to sweep.',
  ],
  almanacWall: [
    'The tide almanac, pinned to the wall: tonight the moon is HALF, the tide is FULL, the wind is NEW.',
  ],
  almanacRefused: [
    '"Pay first, Nduk," Sri says, not looking up. "The page is for customers who settle."',
  ],
  almanacTorn: [
    'You tear the page down, careful along the fold. Moon HALF, tide FULL, wind NEW.',
  ],
  oilLamp: [
    'The spare oil tin, behind the counter. Sri nods: take it — the lighthouse matters more.',
  ],
  catHungry: [
    'Belang will not move. It looks at your empty hands, then at the crate, then away.',
  ],
  catFed: [
    'Belang eats the kerupuk in three gulps, purrs like a small engine, and lets you take the brass key.',
  ],
  catNeedsRope: [
    'Belang darts up to the roof with the key. You will need the rope from the boat to reach it.',
  ],
  clockDoorOpen: [
    'The brass key turns with a sound like a sigh. The clock door swings open — stairs up, into the dark.',
  ],
  clockDoorNoKey: [
    'Locked. The keyhole is brass, old, and shaped like a small fish.',
  ],
  gearsHint: [
    'Three gears, three tide-phases. The almanac page says which is which — if you have it.',
  ],
  gearsWrong: [
    'The gears grind and stop. Wrong combination — the moon dial points at the almanac page.',
  ],
  gearsSolved: [
    'Click. Click. CLICK. The gears catch, the hands shudder, and the tide clock wakes.',
  ],
  lampLit: [
    'You pour the oil, strike the match, and the lamp catches — gold, then white, then a beam that finds the sea.',
  ],
  lampNoOil: [
    'The lamp is dry. It needs oil — the warung keeps a spare tin behind the counter.',
  ],
  dartoGiveGlasses: [
    'You press the spectacles into his hand. He puts them on, blinks, and the whole jetty comes back to him.',
    '"Ah — there you are, Nduk." He smiles. "The winding key is on the cat\'s collar. Belang likes kerupuk."',
  ],
  dartoKeepGlasses: [
    'You keep the glasses. Darto sighs, but he understands: a keeper reads the almanac herself.',
    '"Then read the page at Sri\'s," he says. "Moon, tide, wind — the gears want all three."',
  ],
  sriPay: [
    '"Two coins," Sri says. You pay. She counts them twice and nods, satisfied.',
    '"A customer who pays may tear the almanac page," she says. "Tonight only."',
  ],
  sriPromise: [
    '"I will pay tomorrow," you promise. Sri narrows her eyes, then laughs.',
    '"A promise is a debt with a smile, Nduk. I will hold you to it — but the page stays on the wall."',
  ],
  endingTrusted: 'The light sweeps the sea, and one by one the boat lanterns answer it. Kampung Senja comes home.',
  endingSelfReliant: 'The light sweeps the sea alone — no help asked, none given — and the boats find their own way in.',
  endingCatWay: 'The light sweeps the sea, and Belang watches from the roof, tail high, as if it lit the lamp itself.',
};
