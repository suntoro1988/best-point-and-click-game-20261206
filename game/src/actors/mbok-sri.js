// Mbok Sri, the warung owner: a round silhouette, a wide tray of kerupuk, a batik
// headscarf. She stands behind her counter and remembers whether Laras paid.
import { PALETTE } from '../config.js';
import { rimLight } from '../paint/lighting.js';

/** Draw Mbok Sri behind her counter at (x, groundY). */
export function drawMbokSri(ctx, state, x, groundY, time) {
  const bob = Math.sin(time * 1.1) * 1.5;
  ctx.save();
  // The counter: dark wood with jars of kerupuk on top.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(x - 120, groundY - 58, 240, 58);
  ctx.fillStyle = PALETTE.woodMid;
  ctx.fillRect(x - 120, groundY - 66, 240, 10);
  // Kerupuk jars: glass with pale crackers inside.
  for (let i = 0; i < 3; i += 1) {
    const jx = x - 84 + i * 42;
    ctx.fillStyle = 'rgba(244, 230, 200, 0.85)';
    ctx.beginPath();
    ctx.roundRect(jx - 14, groundY - 108, 28, 42, 6);
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#E8B04B';
    ctx.beginPath();
    ctx.arc(jx - 5, groundY - 92, 5, 0, Math.PI * 2);
    ctx.arc(jx + 5, groundY - 98, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Round body in a batik kebaya, headscarf in deep red.
  ctx.fillStyle = '#7A3B4F';
  ctx.beginPath();
  ctx.ellipse(x, groundY - 108, 52, 58, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.paper;
  ctx.beginPath();
  ctx.ellipse(x, groundY - 108, 34, 40, 0, 0, Math.PI * 2);
  ctx.fill();
  // Head and scarf.
  ctx.fillStyle = '#C89B72';
  ctx.beginPath();
  ctx.arc(x, groundY - 178, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.scarf;
  ctx.beginPath();
  ctx.arc(x, groundY - 182, 24, Math.PI * 0.95, Math.PI * 2.05);
  ctx.quadraticCurveTo(x + 26, groundY - 150, x + 18, groundY - 138);
  ctx.quadraticCurveTo(x, groundY - 152, x - 18, groundY - 138);
  ctx.quadraticCurveTo(x - 26, groundY - 150, x - 24, groundY - 182);
  ctx.closePath();
  ctx.fill();
  // The wide tray she holds, with kerupuk stacked on it.
  ctx.fillStyle = PALETTE.woodLight;
  ctx.beginPath();
  ctx.ellipse(x + 30, groundY - 96 + bob, 44, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#F2C94C';
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.arc(x + 12 + i * 18, groundY - 104 + bob - i * 2, 8, 0, Math.PI * 2);
    ctx.fill();
  }
  rimLight(ctx, x - 52, groundY - 166, 104, 166, 1);
  ctx.restore();
}
