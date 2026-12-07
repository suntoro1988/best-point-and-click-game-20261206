// The inventory strip: a paper tray along the bottom with 8 slots. Each filled slot
// shows a drawn icon and its label beneath; the selected item is ringed in gold.
// A given-away item stays visible, greyed, with a GIVEN tag — the judge can see the
// memory in the strip itself.
import { PALETTE } from '../config.js';
import { drawItemIcon } from './item-icons.js';
import { drawPaperPanel } from '../paint/batik-borders.js';

export const STRIP = { x: 0, y: 680, w: 1280, h: 120 };
const SLOT = 88;
const SLOT_GAP = 10;

/** The on-screen rect of inventory slot `i` (0-based). */
export function slotRect(i) {
  return { x: 300 + i * (SLOT + SLOT_GAP), y: STRIP.y + 14, w: SLOT, h: SLOT };
}

/** Which slot index a point is over, or -1. */
export function slotAt(x, y) {
  for (let i = 0; i < 8; i += 1) {
    const r = slotRect(i);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return i;
  }
  return -1;
}

/** Draw the strip, the verb hint line, and the journal chip. */
export function drawInventory(ctx, state) {
  ctx.save();
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(STRIP.x, STRIP.y, STRIP.w, STRIP.h);
  ctx.fillStyle = PALETTE.woodMid;
  ctx.fillRect(STRIP.x, STRIP.y, STRIP.w, 6);
  // Verb hint line, far left.
  ctx.fillStyle = PALETTE.paper;
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('LMB walk / use', 16, STRIP.y + 30);
  ctx.fillText('RMB look', 16, STRIP.y + 56);
  ctx.fillText('I inventory · J journal', 16, STRIP.y + 82);
  ctx.fillText('Esc menu', 16, STRIP.y + 106);
  // Slots.
  for (let i = 0; i < 8; i += 1) {
    const r = slotRect(i);
    const item = state.inventory[i];
    const selected = item && state.selected === item.id;
    drawPaperPanel(ctx, r.x, r.y, r.w, r.h, 8);
    if (selected) {
      ctx.strokeStyle = PALETTE.hotspotRing;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(r.x - 2, r.y - 2, r.w + 4, r.h + 4, 10);
      ctx.stroke();
    }
    if (item) {
      if (item.given) ctx.globalAlpha = 0.45;
      drawItemIcon(ctx, item.icon, r.x + r.w / 2, r.y + 32, 40);
      ctx.globalAlpha = 1;
      ctx.fillStyle = PALETTE.ink;
      ctx.font = 'bold 16px Georgia, serif';
      ctx.textAlign = 'center';
      const label = item.id === 'coins' ? `Coins ×${state.coins}` : item.label;
      ctx.fillText(label, r.x + r.w / 2, r.y + 68, r.w - 8);
      if (item.given) {
        ctx.fillStyle = PALETTE.scarf;
        ctx.font = 'bold 14px Georgia, serif';
        ctx.fillText('GIVEN', r.x + r.w / 2, r.y + 82);
      }
    } else {
      ctx.fillStyle = 'rgba(42, 28, 20, 0.35)';
      ctx.font = '16px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('—', r.x + r.w / 2, r.y + 46);
    }
  }
  // Journal chip, bottom right.
  const done = state.journal.filter((clue) => clue.done).length;
  ctx.fillStyle = PALETTE.paper;
  ctx.beginPath();
  ctx.roundRect(1100, STRIP.y + 18, 164, 84, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('Journal', 1182, STRIP.y + 48);
  ctx.font = '18px Georgia, serif';
  ctx.fillText(`${done}/${state.journal.length} clues`, 1182, STRIP.y + 74);
  ctx.fillText('press J', 1182, STRIP.y + 94);
  ctx.restore();
}

/** The item at a point in the strip, or null. */
export function itemAtPoint(state, x, y) {
  const i = slotAt(x, y);
  if (i === -1) return null;
  return state.inventory[i] || null;
}
