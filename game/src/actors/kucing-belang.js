// Kucing Belang, the tabby cat: a striped loaf on a crate, guarding the brass key on
// its collar. Fed, it purrs and lets Laras take the key; hungry, it runs to the roof.
import { PALETTE } from '../config.js';

/** Draw Belang on its crate at (x, groundY). `fed` lifts its tail and opens its eyes. */
export function drawKucingBelang(ctx, state, x, groundY, fed, time) {
  const breathe = Math.sin(time * 2.4) * 1.5;
  ctx.save();
  // The crate.
  ctx.fillStyle = PALETTE.woodMid;
  ctx.fillRect(x - 34, groundY - 34, 68, 34);
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 2;
  ctx.strokeRect(x - 34, groundY - 34, 68, 34);
  ctx.beginPath();
  ctx.moveTo(x - 34, groundY - 17);
  ctx.lineTo(x + 34, groundY - 17);
  ctx.stroke();

  // Loaf body: orange tabby with dark stripes.
  ctx.fillStyle = '#D98A3D';
  ctx.beginPath();
  ctx.ellipse(x, groundY - 40 - breathe * 0.4, 30, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8A4A1F';
  ctx.lineWidth = 3;
  for (let i = -2; i <= 2; i += 1) {
    ctx.beginPath();
    ctx.moveTo(x + i * 10, groundY - 54);
    ctx.lineTo(x + i * 10, groundY - 44);
    ctx.stroke();
  }
  // Head, ears, tail.
  ctx.fillStyle = '#D98A3D';
  ctx.beginPath();
  ctx.arc(x + 26, groundY - 52, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 18, groundY - 60);
  ctx.lineTo(x + 20, groundY - 70);
  ctx.lineTo(x + 26, groundY - 62);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 28, groundY - 62);
  ctx.lineTo(x + 34, groundY - 70);
  ctx.lineTo(x + 36, groundY - 60);
  ctx.closePath();
  ctx.fill();
  const tailLift = fed ? -18 : -6;
  ctx.strokeStyle = '#D98A3D';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 28, groundY - 44);
  ctx.quadraticCurveTo(x - 44, groundY - 52, x - 40, groundY - 62 + tailLift * 0.4);
  ctx.stroke();
  // Eyes: closed slits when hungry, open and bright when fed.
  ctx.fillStyle = PALETTE.ink;
  if (fed) {
    ctx.beginPath();
    ctx.arc(x + 22, groundY - 54, 2.5, 0, Math.PI * 2);
    ctx.arc(x + 30, groundY - 54, 2.5, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.moveTo(x + 19, groundY - 54);
    ctx.lineTo(x + 25, groundY - 54);
    ctx.moveTo(x + 27, groundY - 54);
    ctx.lineTo(x + 33, groundY - 54);
    ctx.stroke();
  }
  // The brass key on its collar — the thing the whole village is waiting for.
  if (!state.flags.brass_key) {
    ctx.fillStyle = PALETTE.lampGlow;
    ctx.beginPath();
    ctx.arc(x + 24, groundY - 38, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
