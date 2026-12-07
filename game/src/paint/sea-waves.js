// The sea: layered bands of deep and light water, white foam lines that breathe with
// the fixed time, and the sun's glitter path. All motion reads state.time, which the
// screenshot setups freeze, so a shot is always the same frame.
import { PALETTE } from '../config.js';
import { createRandom } from '../random.js';

export function paintSea(ctx, state, x, y, w, h) {
  const grad = ctx.createLinearGradient(0, y, 0, y + h);
  grad.addColorStop(0, PALETTE.seaLight);
  grad.addColorStop(1, PALETTE.seaDeep);
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);

  // The sun's glitter path: short horizontal strokes under the sun.
  const rng = createRandom(state.seed * 13 + 5);
  ctx.fillStyle = 'rgba(255, 209, 130, 0.5)';
  for (let i = 0; i < 26; i += 1) {
    const gx = x + w * 0.6 + (rng() - 0.5) * w * 0.42;
    const gy = y + rng() * h;
    const gw = 14 + rng() * 42;
    ctx.fillRect(gx, gy, gw, 2.5);
  }

  // Foam lines: three sine bands that slide with time.
  ctx.strokeStyle = 'rgba(232, 226, 200, 0.55)';
  ctx.lineWidth = 2;
  for (let band = 0; band < 3; band += 1) {
    const by = y + h * (0.25 + band * 0.3);
    ctx.beginPath();
    for (let px = x; px <= x + w; px += 16) {
      const py = by + Math.sin(px * 0.02 + state.time * 1.1 + band * 1.7) * 4;
      if (px === x) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }

  // A small fishing boat with a lantern, bobbing on the swell.
  const boatX = x + w * 0.16;
  const bob = Math.sin(state.time * 0.9) * 3;
  const boatY = y + h * 0.55 + bob;
  ctx.fillStyle = PALETTE.woodDark;
  ctx.beginPath();
  ctx.moveTo(boatX - 46, boatY);
  ctx.lineTo(boatX + 46, boatY);
  ctx.lineTo(boatX + 32, boatY + 14);
  ctx.lineTo(boatX - 32, boatY + 14);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(boatX, boatY - 2);
  ctx.lineTo(boatX, boatY - 34);
  ctx.stroke();
  ctx.fillStyle = PALETTE.lampGlow;
  ctx.beginPath();
  ctx.arc(boatX, boatY - 38, 6, 0, Math.PI * 2);
  ctx.fill();
}
