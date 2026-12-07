// A small seeded random number generator (mulberry32): the same seed gives the same game,
// which is what makes the screenshot scenes repeatable. No Math.random() is used anywhere
// in a screenshot: waves, birds and drifting lanterns all read from this.
export function createRandom(seed) {
  let a = seed | 0;
  return function random() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A deterministic 0..1 wobble for ambient animation, from a fixed phase and time. */
export function wobble(phase, time, speed) {
  return Math.sin(phase + time * speed) * 0.5 + 0.5;
}
