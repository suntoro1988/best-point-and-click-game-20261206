// Floating toasts: short feedback lines that rise from the bottom of the scene and
// fade — "+ BRASS KEY", "PAK DARTO REMEMBERS: you returned his glasses". Winners show
// their feedback on screen; so do we.
import { PALETTE } from '../config.js';

/** Push a toast that lives for `seconds` (default 4). */
export function pushToast(state, text, color, seconds) {
  state.toasts.push({ text, color: color || '#3FA34D', until: state.time + (seconds || 4) });
  if (state.toasts.length > 3) state.toasts.shift();
}

/** Draw the live toasts, stacked above the inventory strip. A toast that fires
 *  while a dialogue is open sits just above the dialogue box instead of on top
 *  of it; the age is clamped so a long-lived screenshot toast stays put. */
export function drawToasts(ctx, state) {
  ctx.save();
  const live = state.toasts.filter((toast) => state.time <= toast.until);
  live.forEach((toast, i) => {
    const age = Math.min(4, Math.max(0, state.time - (toast.until - 4)));
    const alpha = Math.min(1, Math.max(0, (toast.until - state.time) / 1));
    ctx.globalAlpha = alpha;
    ctx.font = 'bold 22px Georgia, serif';
    const w = ctx.measureText(toast.text).width + 36;
    const x = 640 - w / 2;
    const baseY = state.dialogue ? (state.room === 'jetty' ? 320 : 462) : 640;
    const y = baseY - i * 40 - age * 6;
    ctx.fillStyle = toast.color;
    ctx.beginPath();
    ctx.roundRect(x, y, w, 34, 8);
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = PALETTE.paper;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(toast.text, 640, y + 18);
  });
  ctx.restore();
}
