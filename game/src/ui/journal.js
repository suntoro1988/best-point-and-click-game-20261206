// The journal: a paper panel on the right side of the scene listing every clue Laras
// has found, checked or unchecked, with the next puzzle's hint at the bottom. J opens
// it; Esc or J closes it. It sits on the right so the gears stay visible in the
// clock room while it is open.
import { PALETTE } from '../config.js';
import { nextPuzzle } from '../story/puzzle-chain.js';
import { drawPaperPanel, drawKawungBorder } from '../paint/batik-borders.js';
import { wrapText } from '../story/dialogue-box.js';

const PANEL = { x: 940, y: 110, w: 300, h: 470 };

/** Draw the journal panel over the scene. */
export function drawJournal(ctx, state) {
  if (!state.journalOpen) return;
  ctx.save();
  ctx.fillStyle = 'rgba(20, 10, 5, 0.45)';
  ctx.fillRect(0, 64, 1280, 616);
  drawPaperPanel(ctx, PANEL.x, PANEL.y, PANEL.w, PANEL.h, 14);
  drawKawungBorder(ctx, PANEL.x, PANEL.y, PANEL.w, PANEL.h);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 28px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Journal', PANEL.x + 22, PANEL.y + 34);
  ctx.font = 'italic 17px Georgia, serif';
  ctx.fillStyle = 'rgba(42, 28, 20, 0.7)';
  ctx.fillText('J to close', PANEL.x + 22, PANEL.y + 60);
  ctx.font = '19px Georgia, serif';
  let y = PANEL.y + 96;
  if (state.journal.length === 0) {
    ctx.fillStyle = PALETTE.ink;
    wrapText(ctx, 'No clues yet. Look around, talk to people.', PANEL.x + 22, y, PANEL.w - 44, 24);
    y += 60;
  }
  for (const clue of state.journal) {
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.strokeRect(PANEL.x + 22, y - 10, 18, 18);
    if (clue.done) {
      ctx.beginPath();
      ctx.moveTo(PANEL.x + 25, y);
      ctx.lineTo(PANEL.x + 30, y + 5);
      ctx.lineTo(PANEL.x + 39, y - 7);
      ctx.stroke();
    }
    ctx.fillStyle = clue.done ? 'rgba(42, 28, 20, 0.55)' : PALETTE.ink;
    const endY = wrapText(ctx, clue.text, PANEL.x + 50, y, PANEL.w - 72, 23);
    y = endY + 30;
    if (y > PANEL.y + PANEL.h - 90) break;
  }
  const next = nextPuzzle(state);
  ctx.fillStyle = PALETTE.scarf;
  ctx.font = 'bold 19px Georgia, serif';
  if (next) {
    const endY = wrapText(ctx, `Next: ${next.name}`, PANEL.x + 22, PANEL.y + PANEL.h - 62, PANEL.w - 44, 23);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = '17px Georgia, serif';
    wrapText(ctx, next.hint, PANEL.x + 22, endY + 6, PANEL.w - 44, 21);
  } else {
    ctx.fillText('Every puzzle is solved.', PANEL.x + 22, PANEL.y + PANEL.h - 50);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = '17px Georgia, serif';
    ctx.fillText('Light the lamp!', PANEL.x + 22, PANEL.y + PANEL.h - 26);
  }
  ctx.restore();
}

/** The journal panel's rect, for click hit-testing. */
export function journalRect() {
  return { ...PANEL };
}
