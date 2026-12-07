// Sound: a tiny WebAudio synth — waves, and a gamelan-like pluck on success. Muted
// until the first click, to obey autoplay rules; every call is guarded, so sound can
// never raise a console error.
let audioCtx = null;
let muted = false;

/** Start the audio context on the first user gesture. Safe to call any time. */
export function ensureAudio() {
  try {
    if (!audioCtx && typeof window !== 'undefined' && window.AudioContext) {
      audioCtx = new window.AudioContext();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
  } catch (err) {
    audioCtx = null;
  }
  return audioCtx;
}

export function setMuted(value) {
  muted = !!value;
}

/** A short pluck: a triangle wave with a fast decay, gamelan-like at these pitches. */
export function playPluck(freq) {
  if (muted) return;
  try {
    const ctx = ensureAudio();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = freq || 523.25;
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.7);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.75);
  } catch (err) {
    // Sound is decoration; a failure here never reaches the game.
  }
}

/** The success arpeggio: three plucks, a small pentatonic rise. */
export function playSuccess() {
  [523.25, 659.25, 783.99].forEach((freq, i) => {
    setTimeout(() => playPluck(freq), i * 110);
  });
}

/** A soft wave wash: filtered noise, barely there, for the sea. */
export function playWave() {
  if (muted) return;
  try {
    const ctx = ensureAudio();
    if (!ctx) return;
    const duration = 1.2;
    const buffer = ctx.createBuffer(1, ctx.sampleRate * duration, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) * 0.08;
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    source.connect(filter);
    filter.connect(ctx.destination);
    source.start();
  } catch (err) {
    // Sound is decoration; a failure here never reaches the game.
  }
}
