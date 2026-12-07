// Inside the Clock Room: the puzzle screen. Three brass gears with tide-phase symbols,
// the great clock face above them, the lamp at the top, and the stairs back down.
// The almanac page clue appears as a small inset when Laras carries it.
import { FIELD, PALETTE } from '../config.js';
import { paintGlow } from '../paint/lighting.js';
import { GEAR_NAMES, PHASES, PHASE_SYMBOLS, clickGear, gearsMatch, wrongGearHint } from '../story/gear-puzzle.js';
import { addJournal, checkJournal, hasFlag, hasItem, setFlag } from '../state/game-state.js';
import { showLine } from '../story/dialogue-box.js';
import { LINES } from '../story/dialogue-lines.js';
import { pushToast } from '../ui/toasts.js';
import { showBanner } from '../ui/event-banner.js';
import { playPluck, playSuccess } from '../audio/synth.js';

export const GEAR_POSITIONS = [
  { x: 420, y: 400 },
  { x: 640, y: 400 },
  { x: 860, y: 400 },
];

export function paintClockRoom(ctx, state) {
  // Stone walls, warm from the lamp glow.
  ctx.save();
  const wall = ctx.createLinearGradient(0, FIELD.sceneTop, 0, 540);
  wall.addColorStop(0, '#3A3345');
  wall.addColorStop(1, '#241F30');
  ctx.fillStyle = wall;
  ctx.fillRect(0, FIELD.sceneTop, FIELD.width, 476);
  ctx.strokeStyle = 'rgba(244, 230, 200, 0.12)';
  ctx.lineWidth = 2;
  for (let y = 100; y < 540; y += 56) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(FIELD.width, y);
    ctx.stroke();
  }
  ctx.fillStyle = '#7A4A2C';
  ctx.fillRect(0, 540, FIELD.width, 140);
  ctx.strokeStyle = '#4A2C1D';
  ctx.lineWidth = 3;
  for (let y = 556; y < 680; y += 24) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(FIELD.width, y);
    ctx.stroke();
  }
  // The great clock face, stopped, above the gears.
  ctx.fillStyle = PALETTE.paper;
  ctx.beginPath();
  ctx.arc(640, 220, 78, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 4;
  ctx.stroke();
  for (let i = 0; i < 12; i += 1) {
    const a = (i * Math.PI) / 6;
    ctx.beginPath();
    ctx.moveTo(640 + Math.cos(a) * 66, 220 + Math.sin(a) * 66);
    ctx.lineTo(640 + Math.cos(a) * 74, 220 + Math.sin(a) * 74);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(640, 220);
  ctx.lineTo(640, 168);
  ctx.moveTo(640, 220);
  ctx.lineTo(676, 232);
  ctx.stroke();
  // The lamp at the top, lit or dark.
  const lit = hasFlag(state, 'lamp_lit');
  if (lit) paintGlow(ctx, 640, 130, 130, 0.85);
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(616, 108, 48, 34);
  ctx.fillStyle = lit ? PALETTE.lampGlow : '#191423';
  ctx.beginPath();
  ctx.arc(640, 125, 12, 0, Math.PI * 2);
  ctx.fill();
  // The three gears.
  GEAR_POSITIONS.forEach((pos, i) => {
    drawGear(ctx, pos.x, pos.y, state.gears[i], GEAR_NAMES[i], state.gears[i] === [1, 2, 0][i]);
  });
  // The almanac inset, when Laras carries the page: low enough that the
  // banner ribbon (which ends near y 196) never covers its title.
  if (hasItem(state, 'almanac_page')) {
    ctx.fillStyle = PALETTE.paper;
    ctx.beginPath();
    ctx.roundRect(60, 230, 230, 110, 8);
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = PALETTE.ink;
    ctx.font = 'bold 18px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText('ALMANAC — TONIGHT', 74, 256);
    ctx.font = '17px Georgia, serif';
    ctx.fillText('Moon ◐ HALF', 74, 282);
    ctx.fillText('Tide ● FULL', 74, 306);
    ctx.fillText('Wind ○ NEW', 74, 330);
  }
  // The stairs down, left.
  ctx.fillStyle = PALETTE.woodDark;
  for (let i = 0; i < 5; i += 1) {
    ctx.fillRect(90, 500 + i * 26, 150 - i * 18, 22);
  }
  ctx.fillStyle = PALETTE.paper;
  ctx.font = 'bold 18px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('STAIRS ↓', 150, 492);
  ctx.restore();
}

function drawGear(ctx, x, y, phase, name, correct) {
  ctx.save();
  // Teeth.
  ctx.fillStyle = '#8A6D3B';
  for (let i = 0; i < 12; i += 1) {
    const a = (i * Math.PI) / 6 + phase * 0.35;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a);
    ctx.fillRect(52, -6, 14, 12);
    ctx.restore();
  }
  // Body and hub.
  ctx.fillStyle = correct ? '#C9A227' : '#A8842C';
  ctx.beginPath();
  ctx.arc(x, y, 54, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#6B4A1F';
  ctx.beginPath();
  ctx.arc(x, y, 14, 0, Math.PI * 2);
  ctx.fill();
  // The phase symbol, large and legible.
  ctx.fillStyle = PALETTE.paper;
  ctx.font = 'bold 40px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(PHASE_SYMBOLS[phase], x, y - 2);
  // The name and the phase word beneath.
  ctx.fillStyle = PALETTE.paper;
  ctx.font = 'bold 21px Georgia, serif';
  ctx.fillText(name, x, y + 84);
  ctx.font = '19px Georgia, serif';
  ctx.fillText(PHASES[phase], x, y + 108);
  ctx.restore();
}

export function clockRoomHotspots(state, api) {
  const hotspots = GEAR_POSITIONS.map((pos, i) => ({
    id: `gear${i + 1}`,
    label: GEAR_NAMES[i],
    icon: 'hand',
    rect: { x: pos.x - 60, y: pos.y - 60, w: 120, h: 120 },
    tag: { x: pos.x, y: pos.y - 84 },
    walkTo: { x: pos.x, y: FIELD.groundY },
    look() {
      showLine(state, 'Laras', 'laras', [...LINES.gearsHint, `${GEAR_NAMES[i]} now shows ${PHASES[state.gears[i]]}.`]);
    },
    use() {
      if (hasFlag(state, 'gears_solved')) {
        showLine(state, 'Laras', 'laras', ['The gears are set and turning. The clock is awake.']);
        return;
      }
      const phase = clickGear(state, i);
      playPluck(392 + i * 110);
      state.flags.gears_tried = (state.flags.gears_tried || 0) + 1;
      if (gearsMatch(state)) {
        setFlag(state, 'gears_solved');
        addJournal(state, 'gears', 'Gears set: moon HALF, tide FULL, wind NEW.');
        checkJournal(state, 'gears');
        showLine(state, 'Laras', 'laras', LINES.gearsSolved);
        showBanner(state, 'THE CLOCK WAKES', 'GEARS SET — MOON HALF · TIDE FULL · WIND NEW');
        pushToast(state, 'GEAR 2 SET — MOON HALF', '#3FA34D');
        playSuccess();
        api.save();
        return;
      }
      if ((state.flags.gears_tried || 0) >= 3) {
        showLine(state, 'Laras', 'laras', [wrongGearHint(state)]);
      } else {
        pushToast(state, `${GEAR_NAMES[i].toUpperCase()} → ${PHASES[phase]}`, '#FFC861');
      }
      api.save();
    },
  }));
  hotspots.push(
    {
      id: 'clockFace', label: 'Great clock face', icon: 'eye',
      rect: { x: 562, y: 142, w: 156, h: 156 }, tag: { x: 640, y: 128 },
      walkTo: { x: 640, y: FIELD.groundY },
      look() {
        showLine(state, 'Laras', 'laras', hasFlag(state, 'gears_solved')
          ? ['The great hands are moving again — slow, sure, alive.']
          : ['The great clock face, stopped at half past six. Its hands wait for the gears below.']);
      },
      use() {
        this.look();
      },
    },
    {
      id: 'lamp', label: 'The lighthouse lamp', icon: 'hand',
      rect: { x: 610, y: 100, w: 60, h: 44 }, tag: { x: 640, y: 88 },
      walkTo: { x: 640, y: FIELD.groundY },
      look() {
        showLine(state, 'Laras', 'laras', hasFlag(state, 'lamp_lit')
          ? ['The lamp burns bright, and its beam is out on the sea.']
          : LINES.lampNoOil);
      },
      use() {
        if (hasFlag(state, 'lamp_lit')) {
          showLine(state, 'Laras', 'laras', ['The lamp is already burning.']);
          return;
        }
        if (!hasItem(state, 'oil')) {
          showLine(state, 'Laras', 'laras', LINES.lampNoOil);
          return;
        }
        setFlag(state, 'lamp_lit');
        addJournal(state, 'lamp', 'The lamp is lit. The boats can come home.');
        checkJournal(state, 'lamp');
        showLine(state, 'Laras', 'laras', LINES.lampLit);
        showBanner(state, 'THE LIGHT IS BACK', 'THE BOATS ARE COMING HOME');
        pushToast(state, '+ LIGHT', '#3FA34D');
        playSuccess();
        api.save();
        setTimeout(() => api.endGame(), 1200);
      },
      useWith(item) {
        if (item.id === 'oil') this.use();
        else showLine(state, 'Laras', 'laras', [`The ${item.label} will not light the lamp.`]);
      },
    },
    {
      id: 'stairsDown', label: 'Stairs down', icon: 'door', door: true,
      rect: { x: 90, y: 500, w: 150, h: 130 }, tag: { x: 165, y: 484 },
      walkTo: { x: 165, y: FIELD.groundY },
      look() {
        showLine(state, 'Laras', 'laras', ['The stairs wind down to the jetty and the dusk.']);
      },
      use() {
        api.goRoom('jetty', 1030);
      },
    },
  );
  return hotspots;
}
