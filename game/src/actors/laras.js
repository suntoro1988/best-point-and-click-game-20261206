// Laras, the keeper's daughter: a caping hat, a red sarong-scarf, a teal kebaya. She reads
// by silhouette — the wide hat brim and the red scarf — at any distance, and she is never
// covered by the dialogue box: the box sits low and she stands above it.
import { LARAS, PALETTE } from '../config.js';
import { rimLight } from '../paint/lighting.js';

/** Draw Laras standing at (x, groundY), facing `dir` (1 right, -1 left). */
export function drawLaras(ctx, state, time) {
  const laras = state.laras;
  const x = laras.x;
  const groundY = laras.y;
  const bob = laras.walking ? Math.abs(Math.sin(time * 9)) * 3 : Math.sin(time * 1.4) * 1.5;
  const top = groundY - LARAS.height - bob;
  const dir = laras.dir;

  ctx.save();
  // Soft shadow on the planks.
  ctx.fillStyle = 'rgba(20, 10, 5, 0.35)';
  ctx.beginPath();
  ctx.ellipse(x, groundY + 4, 30, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Sarong skirt: a long trapezoid in deep teal with a batik hem.
  ctx.fillStyle = '#1F5C5A';
  ctx.beginPath();
  ctx.moveTo(x - 16, top + 62);
  ctx.lineTo(x + 16, top + 62);
  ctx.lineTo(x + 24, groundY);
  ctx.lineTo(x - 24, groundY);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.lampGlow;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - 21, groundY - 8);
  ctx.lineTo(x + 21, groundY - 8);
  ctx.stroke();

  // Kebaya top, teal with a cream sash.
  ctx.fillStyle = '#2F7A72';
  ctx.beginPath();
  ctx.moveTo(x - 14, top + 34);
  ctx.quadraticCurveTo(x, top + 26, x + 14, top + 34);
  ctx.lineTo(x + 12, top + 64);
  ctx.lineTo(x - 12, top + 64);
  ctx.closePath();
  ctx.fill();

  // The red sarong-scarf: the focal accent, fluttering behind her.
  const flutter = Math.sin(time * 2.2) * 4;
  ctx.fillStyle = PALETTE.scarf;
  ctx.beginPath();
  ctx.moveTo(x - dir * 8, top + 34);
  ctx.quadraticCurveTo(x - dir * 34, top + 44 + flutter, x - dir * 46, top + 66 + flutter);
  ctx.quadraticCurveTo(x - dir * 30, top + 62, x - dir * 12, top + 52);
  ctx.closePath();
  ctx.fill();

  // Arms: one swinging while she walks.
  const swing = laras.walking ? Math.sin(time * 9) * 6 : 0;
  ctx.strokeStyle = '#2F7A72';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 10, top + 40);
  ctx.lineTo(x - 16, top + 58 + swing);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 10, top + 40);
  ctx.lineTo(x + 16, top + 58 - swing);
  ctx.stroke();

  // Head, hair, and the wide caping hat — the silhouette that names her.
  ctx.fillStyle = '#3A2418';
  ctx.beginPath();
  ctx.arc(x, top + 18, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#E8C97A';
  ctx.beginPath();
  ctx.moveTo(x - 30, top + 12);
  ctx.quadraticCurveTo(x, top - 16, x + 30, top + 12);
  ctx.quadraticCurveTo(x, top + 2, x - 30, top + 12);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#B07A4A';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - 24, top + 8);
  ctx.quadraticCurveTo(x, top - 8, x + 24, top + 8);
  ctx.stroke();

  // Warm rim light from the dusk sun on her right side.
  rimLight(ctx, x - 24, top, 48, LARAS.height, 1);
  ctx.restore();
}

/** Move Laras to a walkbox point at once (used by the shot setups, never by play). */
export function placeLaras(state, x, y) {
  state.laras.x = x;
  state.laras.y = y;
  state.laras.tx = x;
  state.laras.ty = y;
  state.laras.walking = false;
}
