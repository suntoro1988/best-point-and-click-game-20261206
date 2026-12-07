// Pak Darto, the retired keeper: tall, thin, a white peci, a cane, spectacles on a cord.
// He sits on an upturned boat on the jetty and remembers everything Laras does.
import { PALETTE } from '../config.js';
import { rimLight } from '../paint/lighting.js';

/** Draw Pak Darto seated at (x, groundY). `hasGlasses` shows his spectacles on his face. */
export function drawPakDarto(ctx, state, x, groundY, hasGlasses, time) {
  const sway = Math.sin(time * 0.8) * 1.5;
  ctx.save();
  // The upturned boat he sits on.
  ctx.fillStyle = PALETTE.woodMid;
  ctx.beginPath();
  ctx.moveTo(x - 62, groundY);
  ctx.lineTo(x + 62, groundY);
  ctx.lineTo(x + 46, groundY - 26);
  ctx.lineTo(x - 46, groundY - 26);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 3;
  ctx.stroke();

  // Long sarong, cream shirt, thin frame.
  ctx.fillStyle = '#6B4A2F';
  ctx.beginPath();
  ctx.moveTo(x - 18, groundY - 26);
  ctx.lineTo(x + 18, groundY - 26);
  ctx.lineTo(x + 22, groundY - 66);
  ctx.lineTo(x - 22, groundY - 66);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#EFE3C2';
  ctx.beginPath();
  ctx.moveTo(x - 16, groundY - 96);
  ctx.quadraticCurveTo(x, groundY - 104, x + 16, groundY - 96);
  ctx.lineTo(x + 14, groundY - 64);
  ctx.lineTo(x - 14, groundY - 64);
  ctx.closePath();
  ctx.fill();

  // Arms resting on his knees, one hand holding his cane.
  ctx.strokeStyle = '#EFE3C2';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 12, groundY - 92);
  ctx.lineTo(x - 24, groundY - 66);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 12, groundY - 92);
  ctx.lineTo(x + 26, groundY - 64);
  ctx.stroke();
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x + 30, groundY - 58 + sway);
  ctx.lineTo(x + 34, groundY - 108 + sway);
  ctx.stroke();

  // Head: lined face, white moustache, white peci cap.
  ctx.fillStyle = '#C89B72';
  ctx.beginPath();
  ctx.arc(x, groundY - 112, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#F4EFE2';
  ctx.beginPath();
  ctx.arc(x - 8, groundY - 118, 7, 0, Math.PI);
  ctx.arc(x + 8, groundY - 118, 7, 0, Math.PI);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x - 13, groundY - 124);
  ctx.quadraticCurveTo(x, groundY - 132, x + 13, groundY - 124);
  ctx.lineTo(x + 13, groundY - 118);
  ctx.lineTo(x - 13, groundY - 118);
  ctx.closePath();
  ctx.fill();
  // Spectacles, only once Laras has given them back.
  if (hasGlasses) {
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x - 6, groundY - 112, 5, 0, Math.PI * 2);
    ctx.arc(x + 6, groundY - 112, 5, 0, Math.PI * 2);
    ctx.moveTo(x - 1, groundY - 112);
    ctx.lineTo(x + 1, groundY - 112);
    ctx.stroke();
  }
  rimLight(ctx, x - 22, groundY - 126, 44, 126, 1);
  ctx.restore();
}
