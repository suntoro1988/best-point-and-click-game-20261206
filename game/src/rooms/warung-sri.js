// Mbok Sri's Warung: a lamp-lit interior. The kerupuk tin hides the spectacles, the
// radio mutters the tide forecast, the almanac hangs on the wall, and Sri remembers
// whether the kerupuk was paid for or only promised.
import { FIELD, PALETTE } from '../config.js';
import { paintGlow } from '../paint/lighting.js';
import { drawMbokSri } from '../actors/mbok-sri.js';
import { addItem, addJournal, checkJournal, hasFlag, hasItem, setFlag } from '../state/game-state.js';
import { greetingForSri, rememberDeed } from '../state/npc-memory.js';
import { showLine } from '../story/dialogue-box.js';
import { LINES } from '../story/dialogue-lines.js';
import { pushToast } from '../ui/toasts.js';
import { showBanner } from '../ui/event-banner.js';
import { playSuccess } from '../audio/synth.js';

export function paintWarung(ctx, state) {
  // Warm walls and floor.
  ctx.save();
  const wall = ctx.createLinearGradient(0, FIELD.sceneTop, 0, 540);
  wall.addColorStop(0, '#6B3A24');
  wall.addColorStop(1, '#4A2C1D');
  ctx.fillStyle = wall;
  ctx.fillRect(0, FIELD.sceneTop, FIELD.width, 476);
  ctx.fillStyle = '#7A4A2C';
  ctx.fillRect(0, 540, FIELD.width, 140);
  ctx.strokeStyle = '#4A2C1D';
  ctx.lineWidth = 3;
  for (let x = 0; x < FIELD.width; x += 110) {
    ctx.beginPath();
    ctx.moveTo(x, 540);
    ctx.lineTo(x, 680);
    ctx.stroke();
  }
  // Hanging lamps.
  for (const lx of [240, 640, 1040]) {
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(lx, 64);
    ctx.lineTo(lx, 120);
    ctx.stroke();
    paintGlow(ctx, lx, 140, 90, 0.5);
    ctx.fillStyle = PALETTE.lampGlow;
    ctx.beginPath();
    ctx.arc(lx, 140, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.woodDark;
    ctx.beginPath();
    ctx.moveTo(lx - 18, 122);
    ctx.lineTo(lx + 18, 122);
    ctx.lineTo(lx + 10, 108);
    ctx.lineTo(lx - 10, 108);
    ctx.closePath();
    ctx.fill();
  }
  // A dusk window on the left wall: the sea and the waiting boats outside,
  // so the middle of the wall is not one flat brown field. It sits below the
  // banner ribbon, which dips to about y 210 at this x.
  ctx.save();
  const dusk = ctx.createLinearGradient(0, 230, 0, 360);
  dusk.addColorStop(0, '#8E3B5E');
  dusk.addColorStop(0.6, '#F2A35E');
  dusk.addColorStop(1, '#2F6F86');
  ctx.fillStyle = dusk;
  ctx.fillRect(110, 230, 150, 130);
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 8;
  ctx.strokeRect(110, 230, 150, 130);
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(185, 230);
  ctx.lineTo(185, 360);
  ctx.moveTo(110, 300);
  ctx.lineTo(260, 300);
  ctx.stroke();
  ctx.fillStyle = PALETTE.woodDark;
  ctx.beginPath();
  ctx.moveTo(150, 340);
  ctx.lineTo(220, 340);
  ctx.lineTo(212, 350);
  ctx.lineTo(158, 350);
  ctx.closePath();
  ctx.fill();
  paintGlow(ctx, 185, 338, 26, 0.7);
  ctx.fillStyle = PALETTE.lampGlow;
  ctx.beginPath();
  ctx.arc(185, 338, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // A shelf of jars on the right wall, between the almanac and the radio.
  ctx.save();
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(640, 306, 280, 12);
  for (let i = 0; i < 3; i += 1) {
    const jx = 680 + i * 90;
    ctx.fillStyle = 'rgba(244, 230, 200, 0.85)';
    ctx.beginPath();
    ctx.roundRect(jx - 20, 258, 40, 48, 6);
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#B03A2E';
    ctx.fillRect(jx - 20, 252, 40, 8);
    ctx.fillStyle = '#E8B04B';
    ctx.beginPath();
    ctx.arc(jx, 282, 9, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  // The tide almanac, pinned to the wall below the banner ribbon, so its
  // title is never covered: the banner ends near y 182.
  ctx.fillStyle = PALETTE.paper;
  ctx.beginPath();
  ctx.roundRect(470, 210, 120, 150, 6);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('ALMANAK', 530, 236);
  ctx.font = '18px Georgia, serif';
  ctx.fillText('PASANG', 530, 264);
  ctx.fillText('Bulan ◐ HALF', 530, 292);
  ctx.fillText('Pasang ● FULL', 530, 318);
  ctx.fillText('Angin ○ NEW', 530, 344);
  // The radio on its shelf.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(1000, 300, 110, 60);
  ctx.fillStyle = PALETTE.paper;
  ctx.beginPath();
  ctx.arc(1028, 330, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(1080, 300);
  ctx.lineTo(1100, 260);
  ctx.stroke();
  // The kerupuk tin on the counter's end, clear of the dialogue box's left
  // edge (the box starts at x 320, so the tin and its label sit left of it).
  ctx.fillStyle = '#B03A2E';
  ctx.beginPath();
  ctx.roundRect(246, 500, 64, 56, 8);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  ctx.fillStyle = PALETTE.paper;
  ctx.font = 'bold 17px Georgia, serif';
  // The label sits below the tin, as a caption: the shot cursor hovers the tin
  // itself, and a label on it would hide behind the cursor.
  ctx.fillText('KERUPUK', 278, 572);
  // The spare oil tin behind the counter.
  ctx.fillStyle = '#5A7A8A';
  ctx.beginPath();
  ctx.roundRect(800, 520, 44, 50, 6);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  ctx.fillStyle = PALETTE.paper;
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText('OIL', 822, 550);
  // The back door, out to the jetty.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.beginPath();
  ctx.roundRect(1160, 420, 90, 160, 8);
  ctx.fill();
  ctx.fillStyle = PALETTE.lampGlow;
  ctx.beginPath();
  ctx.arc(1170, 500, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.paper;
  ctx.font = 'bold 17px Georgia, serif';
  // Below the tag ribbon, so the back-door tag never covers it.
  ctx.fillText('JETTY →', 1205, 478);
  ctx.restore();

  // Warm light behind Mbok Sri, so her dark silhouette reads against the wall.
  paintGlow(ctx, 1020, 470, 130, 0.35);
  drawMbokSri(ctx, state, 1020, FIELD.groundY, state.time);
}

export function warungHotspots(state, api) {
  return [
    {
      id: 'kerupukTin', label: 'Kerupuk tin', icon: 'hand',
      rect: { x: 246, y: 500, w: 64, h: 56 }, tag: { x: 278, y: 480 },
      walkTo: { x: 290, y: FIELD.groundY },
      look() {
        showLine(state, 'Laras', 'laras', ['A red tin of kerupuk, two coins a bag. Something small glints under it.']);
      },
      use() {
        if (hasFlag(state, 'glasses_found')) {
          showLine(state, 'Mbok Sri', 'sri', LINES.kerupukTinAgain);
          return;
        }
        setFlag(state, 'glasses_found');
        addItem(state, 'spectacles', 'Spectacles', 'spectacles');
        addItem(state, 'kerupuk', 'Kerupuk', 'kerupuk');
        addJournal(state, 'glasses', 'Darto\'s spectacles, under the kerupuk tin.');
        showLine(state, 'Mbok Sri', 'sri', LINES.kerupukTin);
        pushToast(state, '+ SPECTACLES  + KERUPUK', '#FFC861');
        playSuccess();
        api.save();
      },
    },
    {
      id: 'mbokSri', label: 'Mbok Sri', icon: 'speech',
      rect: { x: 940, y: 420, w: 160, h: 180 }, tag: { x: 1000, y: 380 },
      walkTo: { x: 940, y: FIELD.groundY },
      look() {
        showLine(state, 'Laras', 'laras', ['Mbok Sri, round as a moon, tray always full. She misses nothing in her warung.']);
      },
      talk() {
        if (hasFlag(state, 'glasses_found') && !hasFlag(state, 'sri_paid') && !hasFlag(state, 'sri_promise')) {
          const canPay = state.coins >= 2;
          const choices = [
            {
              label: canPay ? 'Pay 2 coins' : 'Pay 2 coins (you have none)',
              run() {
                if (!canPay) {
                  showLine(state, 'Mbok Sri', 'sri', ['"Two coins, Nduk — and your purse is empty. The net on the jetty, remember?"']);
                  return;
                }
                state.coins -= 2;
                if (state.coins <= 0) {
                  const at = state.inventory.findIndex((item) => item.id === 'coins');
                  if (at !== -1) state.inventory.splice(at, 1);
                }
                setFlag(state, 'sri_paid');
                rememberDeed(state, 'sri', 'paid', 'MBOK SRI REMEMBERS: you paid');
                showLine(state, 'Mbok Sri', 'sri', LINES.sriPay);
                showBanner(state, 'MBOK SRI WILL REMEMBER THIS', 'PAID IN FULL');
                pushToast(state, '- 2 COINS', '#E0572B');
                playSuccess();
                api.save();
              },
            },
            {
              label: 'Promise to pay later',
              run() {
                setFlag(state, 'sri_promise');
                rememberDeed(state, 'sri', 'promise', 'MBOK SRI REMEMBERS: you promised');
                showLine(state, 'Mbok Sri', 'sri', LINES.sriPromise);
                api.save();
              },
            },
          ];
          showLine(state, 'Mbok Sri', 'sri', [
            '"You knocked my kerupuk over, Nduk. Two coins — or a promise I can hold you to."',
          ], choices);
          return;
        }
        showLine(state, 'Mbok Sri', 'sri', [greetingForSri(state)]);
      },
    },
    {
      id: 'radio', label: 'Radio', icon: 'hand',
      rect: { x: 1000, y: 260, w: 110, h: 100 }, tag: { x: 1055, y: 244 },
      walkTo: { x: 1000, y: FIELD.groundY },
      look() {
        showLine(state, 'Laras', 'laras', LINES.radio);
      },
      use() {
        showLine(state, 'Laras', 'laras', LINES.radio);
        pushToast(state, 'TIDE COMING EARLY', '#E0572B');
      },
    },
    {
      id: 'almanacWall', label: 'Tide almanac', icon: 'hand',
      rect: { x: 470, y: 210, w: 120, h: 150 }, tag: { x: 360, y: 285 },
      walkTo: { x: 530, y: FIELD.groundY },
      look() {
        showLine(state, 'Laras', 'laras', LINES.almanacWall);
        addJournal(state, 'almanac', 'Tonight: moon HALF, tide FULL, wind NEW.');
      },
      use() {
        if (hasFlag(state, 'almanac_torn')) {
          showLine(state, 'Laras', 'laras', ['The page is already in your satchel. Moon HALF, tide FULL, wind NEW.']);
          return;
        }
        if (hasFlag(state, 'sri_paid')) {
          setFlag(state, 'almanac_torn');
          addItem(state, 'almanac_page', 'Almanac page', 'almanac_page');
          checkJournal(state, 'almanac');
          showLine(state, 'Laras', 'laras', LINES.almanacTorn);
          pushToast(state, '+ ALMANAC PAGE', '#FFC861');
          playSuccess();
          api.save();
          return;
        }
        showLine(state, 'Mbok Sri', 'sri', LINES.almanacRefused);
      },
    },
    {
      id: 'oilTin', label: 'Spare oil tin', icon: 'hand',
      rect: { x: 800, y: 520, w: 44, h: 50 }, tag: { x: 860, y: 430 },
      walkTo: { x: 800, y: FIELD.groundY },
      look() {
        showLine(state, 'Laras', 'laras', ['The spare oil tin for the lighthouse lamp. Sri keeps it behind the counter.']);
      },
      use() {
        if (hasItem(state, 'oil')) {
          showLine(state, 'Laras', 'laras', ['You already carry the oil.']);
          return;
        }
        addItem(state, 'oil', 'Lamp oil', 'oil');
        setFlag(state, 'oil_found');
        showLine(state, 'Mbok Sri', 'sri', LINES.oilLamp);
        pushToast(state, '+ LAMP OIL', '#FFC861');
        api.save();
      },
    },
    {
      id: 'backDoor', label: 'Back to the jetty', icon: 'door', door: true,
      rect: { x: 1160, y: 420, w: 90, h: 160 }, tag: { x: 1210, y: 430 },
      walkTo: { x: 1150, y: FIELD.groundY },
      look() {
        showLine(state, 'Laras', 'laras', ['The back door, out to the jetty and the dark sea.']);
      },
      use() {
        api.goRoom('jetty', 130);
      },
    },
  ];
}
