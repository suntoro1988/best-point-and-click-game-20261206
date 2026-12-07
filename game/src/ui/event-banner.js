// The event banner: a diagonal paper ribbon across the upper scene, appearing on story
// beats — the dramatic line past winners show, readable even at 60% scale.
import { PALETTE } from '../config.js';
import { drawParangStripe } from '../paint/batik-borders.js';

/** Show a banner for `seconds` (default 5). `sub` is the smaller second line. */
export function showBanner(state, text, sub, seconds) {
  state.banner = { text, sub: sub || '', until: state.time + (seconds || 5) };
}

/** Draw the banner if it is still live. */
export function drawEventBanner(ctx, state) {
  const banner = state.banner;
  if (!banner || state.time > banner.until) return;
  ctx.save();
  ctx.translate(640, 150);
  ctx.rotate(-0.03);
  const w = 860;
  const h = banner.sub ? 92 : 64;
  ctx.shadowColor = 'rgba(20, 10, 5, 0.5)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 4;
  ctx.fillStyle = PALETTE.paper;
  ctx.beginPath();
  ctx.moveTo(-w / 2 + 18, -h / 2);
  ctx.lineTo(w / 2, -h / 2);
  ctx.lineTo(w / 2 - 18, h / 2);
  ctx.lineTo(-w / 2, h / 2);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(640, 150);
  ctx.rotate(-0.03);
  drawParangStripe(ctx, -w / 2 + 6, -h / 2 + 6, w - 12, 12);
  ctx.strokeStyle = PALETTE.scarf;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-w / 2 + 10, -h / 2 + 4);
  ctx.lineTo(w / 2 - 10, -h / 2 + 4);
  ctx.moveTo(-w / 2 + 10, h / 2 - 4);
  ctx.lineTo(w / 2 - 10, h / 2 - 4);
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 40px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(banner.text, 0, banner.sub ? -14 : 2);
  if (banner.sub) {
    ctx.fillStyle = PALETTE.scarf;
    ctx.font = 'bold 22px Georgia, serif';
    ctx.fillText(banner.sub, 0, 26);
  }
  ctx.restore();
}
