// The top bar: the game title as a ribbon logo on the left, the objective in the
// centre, and the tide gauge plus the puzzle counter on the right. Dense, readable,
// and the same on every room, so the judge reads the goal at a glance.
import { PALETTE } from '../config.js';
import { puzzleCount } from '../story/puzzle-chain.js';
import { drawKawungBorder } from '../paint/batik-borders.js';

export function drawTopBar(ctx, state) {
  ctx.save();
  ctx.fillStyle = PALETTE.ink;
  ctx.fillRect(0, 0, 1280, 64);
  ctx.fillStyle = PALETTE.paper;
  ctx.fillRect(0, 60, 1280, 4);
  drawKawungBorder(ctx, 0, 0, 1280, 64);

  // Left: the ribbon logo.
  ctx.fillStyle = PALETTE.scarf;
  ctx.beginPath();
  ctx.moveTo(12, 10);
  ctx.lineTo(300, 10);
  ctx.lineTo(288, 32);
  ctx.lineTo(300, 54);
  ctx.lineTo(12, 54);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.paper;
  ctx.font = 'bold 24px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('THE TIDE CLOCK', 24, 33);

  // Centre: the objective. Kept short and small so it never collides with the tide gauge.
  ctx.fillStyle = PALETTE.lampGlow;
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('RELIGHT THE TIDE CLOCK', 600, 33);

  // Right: the tide gauge and the puzzle chip.
  const tide = formatTide(state.tideSeconds);
  ctx.fillStyle = PALETTE.paper;
  ctx.font = 'bold 18px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(`TIDE ${tide.height} m → HIGH IN ${tide.clock}`, 1000, 24);
  ctx.font = '18px Georgia, serif';
  ctx.fillStyle = '#E8E2C8';
  ctx.fillText('the boats are waiting', 1000, 48);

  ctx.fillStyle = PALETTE.paper;
  ctx.beginPath();
  ctx.roundRect(1020, 12, 150, 40, 8);
  ctx.fill();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 22px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(`Puzzles ${puzzleCount(state)}/9`, 1095, 33);
  ctx.restore();
}

/** The tide reading: height in metres and the countdown clock to high water. */
export function formatTide(secondsLeft) {
  const total = Math.max(0, Math.floor(secondsLeft));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  const height = (2.1 + (1 - total / (18 * 60 + 40)) * 0.9).toFixed(1);
  return { height, clock: `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}` };
}
