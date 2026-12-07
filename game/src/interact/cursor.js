// The cursor: a drawn icon that says what answers back. It changes per hotspot —
// eye, hand, speech or door arrow — and carries a tooltip naming the verb and target,
// so criterion 3 is visible even in a still screenshot.
import { drawVerbIcon } from '../paint/batik-borders.js';
import { PALETTE } from '../config.js';

/** { icon, tooltip } for the point the mouse is over. */
export function cursorFor(hotspot, selectedItem, dialogueOpen) {
  if (dialogueOpen) return { icon: 'speech', tooltip: 'Click to continue' };
  if (!hotspot) {
    return selectedItem
      ? { icon: 'hand', tooltip: `USE ${selectedItem.label} → walk there` }
      : { icon: null, tooltip: 'Click to walk' };
  }
  if (selectedItem) {
    return { icon: 'hand', tooltip: `USE ${selectedItem.label} → ${hotspot.label}` };
  }
  if (hotspot.talk) return { icon: 'speech', tooltip: `TALK to ${hotspot.label}` };
  if (hotspot.door) return { icon: 'door', tooltip: `GO to ${hotspot.label}` };
  return { icon: 'hand', tooltip: `USE ${hotspot.label}` };
}

/** Draw the custom cursor at the mouse position, with its tooltip above it. */
export function drawCursor(ctx, state, cursor) {
  if (!state.mouse.inside || state.shotMode) return;
  const { x, y } = state.mouse;
  ctx.save();
  if (cursor.icon) {
    ctx.fillStyle = 'rgba(244, 230, 200, 0.92)';
    ctx.beginPath();
    ctx.arc(x, y, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.stroke();
    drawVerbIcon(ctx, x, y, cursor.icon);
  } else {
    ctx.fillStyle = PALETTE.paper;
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
  if (cursor.tooltip) drawTooltip(ctx, x, y, cursor.tooltip);
  ctx.restore();
}

/** A tooltip that flips left when it would run off the right edge, and drops below
 *  the cursor when it would run under the top bar. */
export function drawTooltip(ctx, x, y, tooltip) {
  ctx.font = 'bold 19px Georgia, serif';
  const w = ctx.measureText(tooltip).width + 20;
  const toLeft = x + 16 + w > 1276;
  const below = y - 32 < 68;
  const tx = toLeft ? x - 16 - w : x + 16;
  const ty = below ? y + 16 : y - 32;
  ctx.fillStyle = 'rgba(42, 28, 20, 0.92)';
  ctx.beginPath();
  ctx.roundRect(tx, ty, w, 26, 6);
  ctx.fill();
  ctx.fillStyle = PALETTE.paper;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(tooltip, tx + 10, ty + 14);
}

/** In a screenshot, draw the cursor frozen over a hotspot, with its tooltip. */
export function drawShotCursor(ctx, x, y, icon, tooltip) {
  ctx.save();
  ctx.fillStyle = 'rgba(244, 230, 200, 0.95)';
  ctx.beginPath();
  ctx.arc(x, y, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.stroke();
  drawVerbIcon(ctx, x, y, icon);
  drawTooltip(ctx, x, y, tooltip);
  ctx.restore();
}
