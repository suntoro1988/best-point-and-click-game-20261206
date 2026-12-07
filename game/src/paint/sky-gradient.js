// The dusk sky: a three-stop vertical gradient, a low sun with a halo, and slow birds.
// Everything here is drawn from the seeded random generator, so the same seed and time
// always paint the same sky.
import { PALETTE } from '../config.js';
import { createRandom, wobble } from '../random.js';

export function paintSky(ctx, state, x, y, w, h) {
  const grad = ctx.createLinearGradient(0, y, 0, y + h);
  grad.addColorStop(0, PALETTE.skyTop);
  grad.addColorStop(0.55, PALETTE.skyMid);
  grad.addColorStop(1, PALETTE.skyHorizon);
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);

  // Low sun, half-sunk at the horizon, with a soft halo. Big enough to be the
  // cover's second focal point beside the lighthouse.
  const sunX = x + w * 0.72;
  const sunY = y + h * 0.78;
  const halo = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, 190);
  halo.addColorStop(0, 'rgba(255, 241, 194, 0.95)');
  halo.addColorStop(0.35, 'rgba(242, 163, 94, 0.55)');
  halo.addColorStop(1, 'rgba(242, 163, 94, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(sunX - 190, sunY - 190, 380, 380);
  ctx.fillStyle = '#FFD98A';
  ctx.beginPath();
  ctx.arc(sunX, sunY, 46, 0, Math.PI * 2);
  ctx.fill();

  // Thin dusk clouds, darker than the sky, drifting slowly.
  ctx.fillStyle = 'rgba(43, 30, 74, 0.55)';
  const rng = createRandom(state.seed * 7 + 3);
  for (let i = 0; i < 5; i += 1) {
    const cx = x + rng() * w;
    const cy = y + 30 + rng() * h * 0.4;
    const cw = 90 + rng() * 130;
    ctx.beginPath();
    ctx.ellipse(cx, cy, cw, 10 + rng() * 8, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Birds: three small chevrons crossing the sky, positioned by the fixed time.
  ctx.strokeStyle = 'rgba(42, 28, 20, 0.85)';
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  for (let i = 0; i < 3; i += 1) {
    const bx = x + ((state.time * 12 + i * 260) % (w + 120)) - 60;
    const by = y + 60 + i * 34 + wobble(i * 2.1, state.time, 0.8) * 6;
    ctx.beginPath();
    ctx.moveTo(bx - 9, by);
    ctx.quadraticCurveTo(bx - 3, by - 6, bx, by);
    ctx.quadraticCurveTo(bx + 3, by - 6, bx + 9, by);
    ctx.stroke();
  }
}
