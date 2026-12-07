// Item icons: every inventory object drawn in code, so the strip never needs an image
// file. Each icon is a few strokes in the game's palette, readable at 44 px.
import { PALETTE } from '../config.js';

/** Draw the icon named `icon` centred at (cx, cy) with the given size. */
export function drawItemIcon(ctx, icon, cx, cy, size) {
  const s = size / 44;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (icon === 'spectacles') {
    ctx.strokeStyle = PALETTE.ink;
    ctx.beginPath();
    ctx.arc(-9, 0, 8, 0, Math.PI * 2);
    ctx.arc(9, 0, 8, 0, Math.PI * 2);
    ctx.moveTo(-1, 0);
    ctx.lineTo(1, 0);
    ctx.stroke();
  } else if (icon === 'brass_key') {
    ctx.strokeStyle = '#B8860B';
    ctx.fillStyle = PALETTE.lampGlow;
    ctx.beginPath();
    ctx.arc(-8, -6, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-2, 0);
    ctx.lineTo(14, 12);
    ctx.moveTo(8, 6);
    ctx.lineTo(12, 2);
    ctx.moveTo(12, 10);
    ctx.lineTo(16, 6);
    ctx.stroke();
  } else if (icon === 'rope') {
    ctx.strokeStyle = '#8A6D3B';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, 12, 0, Math.PI * 1.5);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(10, -8);
    ctx.quadraticCurveTo(18, 2, 10, 12);
    ctx.stroke();
  } else if (icon === 'coins') {
    ctx.fillStyle = PALETTE.lampGlow;
    ctx.strokeStyle = '#B8860B';
    ctx.beginPath();
    ctx.arc(-6, 2, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(7, -4, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (icon === 'kerupuk') {
    ctx.fillStyle = '#F2C94C';
    ctx.strokeStyle = '#B8860B';
    for (let i = 0; i < 3; i += 1) {
      ctx.beginPath();
      ctx.arc(-10 + i * 10, 4 - i * 4, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (icon === 'almanac_page') {
    ctx.fillStyle = PALETTE.paper;
    ctx.strokeStyle = PALETTE.ink;
    ctx.beginPath();
    ctx.rect(-11, -14, 22, 28);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-7, -6);
    ctx.lineTo(7, -6);
    ctx.moveTo(-7, 0);
    ctx.lineTo(7, 0);
    ctx.moveTo(-7, 6);
    ctx.lineTo(3, 6);
    ctx.stroke();
    ctx.fillStyle = PALETTE.lampGlow;
    ctx.beginPath();
    ctx.arc(6, -10, 3, 0, Math.PI * 2);
    ctx.fill();
  } else if (icon === 'oil') {
    ctx.fillStyle = '#5A7A8A';
    ctx.strokeStyle = PALETTE.ink;
    ctx.beginPath();
    ctx.rect(-9, -6, 18, 20, 3);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(4, -6);
    ctx.lineTo(12, -14);
    ctx.stroke();
  } else if (icon === 'fish') {
    ctx.fillStyle = '#7FB3C8';
    ctx.strokeStyle = PALETTE.ink;
    ctx.beginPath();
    ctx.ellipse(0, 0, 14, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-12, 0);
    ctx.lineTo(-20, -7);
    ctx.lineTo(-20, 7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.fillStyle = PALETTE.paper;
    ctx.strokeStyle = PALETTE.ink;
    ctx.beginPath();
    ctx.arc(0, 0, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PALETTE.ink;
    ctx.font = 'bold 16px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('?', 0, 1);
  }
  ctx.restore();
}
