// Lighting: warm lamp glow, soft rim light on characters, and the lighthouse beam.
// Glow is a radial gradient laid over the scene; rim light is a thin warm stroke on the
// side of a silhouette that faces the nearest lamp.
import { PALETTE } from '../config.js';

/** A warm radial glow centred at (x, y), fading to transparent. */
export function paintGlow(ctx, x, y, radius, strength) {
  const grad = ctx.createRadialGradient(x, y, 4, x, y, radius);
  grad.addColorStop(0, `rgba(255, 241, 194, ${strength})`);
  grad.addColorStop(0.45, `rgba(255, 200, 97, ${strength * 0.45})`);
  grad.addColorStop(1, 'rgba(255, 200, 97, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

/** A thin warm rim along one side of a character silhouette. */
export function rimLight(ctx, x, y, w, h, side) {
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 200, 97, 0.85)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  if (side > 0) {
    ctx.moveTo(x + w, y + 6);
    ctx.quadraticCurveTo(x + w + 4, y + h / 2, x + w - 2, y + h - 4);
  } else {
    ctx.moveTo(x, y + 6);
    ctx.quadraticCurveTo(x - 4, y + h / 2, x + 2, y + h - 4);
  }
  ctx.stroke();
  ctx.restore();
}

/**
 * The lighthouse beam: a sweeping wedge of light from the lamp room, rotating slowly
 * with state.time. `lit` false draws only the dark lamp; true draws the beam.
 */
export function paintBeam(ctx, lampX, lampY, time, lit, range) {
  if (!lit) return;
  const angle = -0.5 + Math.sin(time * 0.25) * 0.5;
  ctx.save();
  ctx.translate(lampX, lampY);
  ctx.rotate(angle);
  const grad = ctx.createLinearGradient(0, 0, range, 0);
  grad.addColorStop(0, 'rgba(255, 241, 194, 0.55)');
  grad.addColorStop(1, 'rgba(255, 241, 194, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, -6);
  ctx.lineTo(range, -70);
  ctx.lineTo(range, 70);
  ctx.lineTo(0, 6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  paintGlow(ctx, lampX, lampY, 90, 0.9);
}
