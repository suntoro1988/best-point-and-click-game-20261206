// The Epilogue: boats come home. The lighthouse beam sweeps the sea, boat lanterns
// approach one by one, and the paper card lists every memory outcome, the stats, and
// the three alternative endings a replay could earn.
import { FIELD, PALETTE } from '../config.js';
import { paintSky } from '../paint/sky-gradient.js';
import { paintSea } from '../paint/sea-waves.js';
import { paintBeam, paintGlow } from '../paint/lighting.js';
import { puzzlesSolved } from '../state/game-state.js';
import { alternativeEndings, endingFor, endingLine, endingOutcomes, ENDING_TITLES } from '../story/endings.js';
import { showLine } from '../story/dialogue-box.js';
import { drawPaperPanel } from '../paint/batik-borders.js';

export function paintEpilogue(ctx, state) {
  paintSky(ctx, state, 0, FIELD.sceneTop, FIELD.width, 336);
  paintSea(ctx, state, 0, 400, FIELD.width, 140);
  // The lighthouse, now lit, with its sweeping beam.
  ctx.save();
  ctx.fillStyle = '#3A3345';
  ctx.beginPath();
  ctx.moveTo(1064, 540);
  ctx.lineTo(1084, 190);
  ctx.lineTo(1164, 190);
  ctx.lineTo(1184, 540);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#2A2438';
  ctx.fillRect(1076, 150, 96, 44);
  paintBeam(ctx, 1124, 168, state.time, true, 900);
  ctx.fillStyle = PALETTE.lampGlow;
  ctx.beginPath();
  ctx.arc(1124, 168, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // The planks, quiet now.
  ctx.fillStyle = '#7A4A2C';
  ctx.fillRect(0, 540, FIELD.width, 140);
  // Boat lanterns approaching, one by one, on the sea — kept in the strip
  // left of the epilogue card (the card starts at x 300), so they stay visible.
  for (let i = 0; i < 3; i += 1) {
    const bx = 70 + i * 80 + Math.sin(state.time * 0.5 + i) * 8;
    const by = 445 + i * 20;
    paintGlow(ctx, bx, by - 30, 46, 0.7);
    ctx.fillStyle = PALETTE.lampGlow;
    ctx.beginPath();
    ctx.arc(bx, by - 30, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.woodDark;
    ctx.beginPath();
    ctx.moveTo(bx - 30, by);
    ctx.lineTo(bx + 30, by);
    ctx.lineTo(bx + 20, by + 10);
    ctx.lineTo(bx - 20, by + 10);
    ctx.closePath();
    ctx.fill();
  }
  // The epilogue card: narrower than the full scene, so the boats on the left
  // and the lighthouse on the right both stay visible around it.
  const ending = endingFor(state);
  ctx.save();
  drawPaperPanel(ctx, 300, 120, 680, 420, 14);
  ctx.fillStyle = PALETTE.scarf;
  ctx.font = 'bold 36px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(ENDING_TITLES[ending], 640, 172);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '23px Georgia, serif';
  wrapCentre(ctx, endingLine(state), 640, 210, 600, 30);
  const outcomes = endingOutcomes(state);
  ctx.font = '22px Georgia, serif';
  ctx.textAlign = 'left';
  outcomes.forEach((line, i) => {
    const check = line.includes('trusted') || line.includes('paid in full') || line.includes('fed, and happy');
    ctx.fillStyle = check ? '#3FA34D' : PALETTE.ink;
    ctx.fillText((check ? '✓ ' : '· ') + line, 340, 300 + i * 32);
  });
  const minutes = Math.max(1, Math.round((Date.now() - state.startedAt) / 60000));
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 24px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(`9/9 puzzles · 18/18 hotspots · ${minutes} min`, 640, 420);
  ctx.font = 'italic 21px Georgia, serif';
  ctx.fillStyle = 'rgba(42, 28, 20, 0.75)';
  ctx.fillText('Replay to see a different village:', 640, 462);
  ctx.font = '20px Georgia, serif';
  ctx.fillText(alternativeEndings(state).join('  ·  '), 640, 492);
  ctx.restore();
}

function wrapCentre(ctx, text, cx, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let cy = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, cx, cy);
      line = word;
      cy += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, cx, cy);
}

export function epilogueHotspots(state, api) {
  return [
    {
      id: 'boats', label: 'The boats come home', icon: 'eye',
      rect: { x: 40, y: 420, w: 240, h: 80 }, tag: { x: 165, y: 405 },
      walkTo: { x: 600, y: FIELD.groundY },
      look() {
        showLine(state, 'Laras', 'laras', ['Three lanterns on the water, coming home to the light you lit.']);
      },
      use() {
        showLine(state, 'Laras', 'laras', ['Three lanterns on the water, coming home to the light you lit.']);
      },
    },
    {
      id: 'lighthouseBeam', label: 'The lighthouse beam', icon: 'eye',
      rect: { x: 1060, y: 150, w: 130, h: 390 }, tag: { x: 1124, y: 132 },
      walkTo: { x: 1000, y: FIELD.groundY },
      look() {
        showLine(state, 'Laras', 'laras', ['The beam sweeps the sea, steady as a heartbeat. It will not stop again.']);
      },
      use() {
        showLine(state, 'Laras', 'laras', ['The beam sweeps the sea, steady as a heartbeat. It will not stop again.']);
      },
    },
    {
      id: 'replay', label: 'Play again', icon: 'door', door: true,
      rect: { x: 560, y: 500, w: 160, h: 40 }, tag: { x: 640, y: 520 },
      walkTo: { x: 640, y: FIELD.groundY },
      look() {
        showLine(state, 'Laras', 'laras', ['A new night, a new village: give the glasses, or keep them, and see what changes.']);
      },
      use() {
        api.newGame();
      },
    },
  ];
}
