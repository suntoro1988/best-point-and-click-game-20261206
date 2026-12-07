// The Jetty at Dusk: the cover room. Sky and sea behind, wooden planks underfoot, the
// dark lighthouse on the right with its dead lamp, Pak Darto on his upturned boat,
// Belang on its crate, the net, the lantern post and the warung door.
import { FIELD, PALETTE } from '../config.js';
import { paintSky } from '../paint/sky-gradient.js';
import { paintSea } from '../paint/sea-waves.js';
import { paintGlow } from '../paint/lighting.js';
import { drawPakDarto } from '../actors/pak-darto.js';
import { drawKucingBelang } from '../actors/kucing-belang.js';
import { addItem, addJournal, checkJournal, hasFlag, hasItem, markGiven, setFlag } from '../state/game-state.js';
import { greetingForCat, greetingForDarto, rememberDeed } from '../state/npc-memory.js';
import { showLine } from '../story/dialogue-box.js';
import { LINES } from '../story/dialogue-lines.js';
import { pushToast } from '../ui/toasts.js';
import { showBanner } from '../ui/event-banner.js';
import { playSuccess } from '../audio/synth.js';

export function paintJetty(ctx, state) {
  paintSky(ctx, state, 0, FIELD.sceneTop, FIELD.width, 336);
  paintSea(ctx, state, 0, 400, FIELD.width, 140);
  // The waiting boats, still out on the water: one distant lantern on the
  // horizon, so the sea is not empty and the tide gauge's promise reads true.
  ctx.save();
  paintGlow(ctx, 350, 386, 34, 0.6);
  ctx.fillStyle = PALETTE.lampGlow;
  ctx.beginPath();
  ctx.arc(350, 386, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.woodDark;
  ctx.beginPath();
  ctx.moveTo(322, 398);
  ctx.lineTo(378, 398);
  ctx.lineTo(368, 408);
  ctx.lineTo(332, 408);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(350, 398);
  ctx.lineTo(350, 372);
  ctx.stroke();
  // Warm-lit dusk clouds, low in the sky where the banner does not reach.
  ctx.fillStyle = 'rgba(242, 163, 94, 0.30)';
  for (const [cx, cy, cw] of [[420, 250, 150], [720, 225, 170], [150, 215, 120]]) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, cw, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(cx + 40, cy - 12, cw * 0.6, 14, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // A second waiting boat, mid-sea, its lantern lit like the first.
  paintGlow(ctx, 700, 446, 30, 0.6);
  ctx.fillStyle = PALETTE.lampGlow;
  ctx.beginPath();
  ctx.arc(700, 446, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.woodDark;
  ctx.beginPath();
  ctx.moveTo(666, 472);
  ctx.lineTo(734, 472);
  ctx.lineTo(724, 483);
  ctx.lineTo(676, 483);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(700, 472);
  ctx.lineTo(700, 450);
  ctx.stroke();
  // Birds over the dusk sky, clear of the banner ribbon.
  ctx.strokeStyle = 'rgba(42, 28, 20, 0.8)';
  ctx.lineWidth = 2.5;
  for (const [bx, by] of [[150, 130], [1220, 110]]) {
    ctx.beginPath();
    ctx.moveTo(bx - 10, by);
    ctx.quadraticCurveTo(bx - 4, by - 7, bx, by);
    ctx.quadraticCurveTo(bx + 4, by - 7, bx + 10, by);
    ctx.stroke();
  }
  ctx.restore();
  // Stilt house on the left, over the water.
  ctx.save();
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(70, 330, 190, 130);
  ctx.fillStyle = PALETTE.roofTeal;
  ctx.beginPath();
  ctx.moveTo(52, 332);
  ctx.lineTo(165, 268);
  ctx.lineTo(278, 332);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.lampGlow;
  ctx.fillRect(120, 370, 34, 40);
  ctx.fillRect(200, 370, 34, 40);
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 6;
  for (const sx of [90, 150, 210, 250]) {
    ctx.beginPath();
    ctx.moveTo(sx, 460);
    ctx.lineTo(sx, 540);
    ctx.stroke();
  }
  ctx.restore();

  // The lighthouse: a dark tower on rocks at the right, lamp dead.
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
  ctx.fillStyle = '#241F30';
  ctx.beginPath();
  ctx.moveTo(1070, 152);
  ctx.lineTo(1124, 118);
  ctx.lineTo(1178, 152);
  ctx.closePath();
  ctx.fill();
  // The dead lamp: dark glass, no glow.
  ctx.fillStyle = '#191423';
  ctx.fillRect(1096, 158, 56, 30);
  // Rocks at its base.
  ctx.fillStyle = '#4A3A30';
  ctx.beginPath();
  ctx.ellipse(1124, 540, 110, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // The tide clock door, set into the lighthouse base.
  ctx.save();
  ctx.fillStyle = PALETTE.woodDark;
  ctx.beginPath();
  ctx.roundRect(1080, 420, 88, 120, 8);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = PALETTE.paper;
  ctx.beginPath();
  ctx.arc(1124, 452, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(1124, 452);
  ctx.lineTo(1124, 438);
  ctx.moveTo(1124, 452);
  ctx.lineTo(1134, 456);
  ctx.stroke();
  ctx.fillStyle = PALETTE.lampGlow;
  ctx.beginPath();
  ctx.arc(1160, 480, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // The jetty planks: the foreground the village walks on.
  ctx.save();
  ctx.fillStyle = PALETTE.woodMid;
  ctx.fillRect(0, 540, FIELD.width, 140);
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 3;
  for (let y = 556; y < 680; y += 24) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(FIELD.width, y);
    ctx.stroke();
  }
  for (let x = 40; x < FIELD.width; x += 90) {
    ctx.beginPath();
    ctx.moveTo(x, 540);
    ctx.lineTo(x - 14, 680);
    ctx.stroke();
  }
  ctx.restore();

  // The lantern post, burning low on the left.
  ctx.save();
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(180, 600);
  ctx.lineTo(180, 470);
  ctx.stroke();
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(164, 448, 32, 26);
  paintGlow(ctx, 180, 462, 70, 0.55);
  ctx.fillStyle = PALETTE.lampGlow;
  ctx.beginPath();
  ctx.arc(180, 462, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // The tangled fishing net, draped over the planks.
  ctx.save();
  ctx.strokeStyle = '#C8B98A';
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i += 1) {
    ctx.beginPath();
    ctx.moveTo(400 + i * 14, 560);
    ctx.lineTo(410 + i * 14, 600);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(400 + i * 14, 600);
    ctx.lineTo(416 + i * 14, 566);
    ctx.stroke();
  }
  ctx.fillStyle = '#7FB3C8';
  ctx.beginPath();
  ctx.ellipse(452, 588, 16, 7, 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // The coil of rope on the boat's edge.
  ctx.save();
  ctx.strokeStyle = '#8A6D3B';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(560, 592, 14, 0, Math.PI * 1.6);
  ctx.stroke();
  ctx.restore();

  // The warung doorway, far left: a warm arch and a sign.
  ctx.save();
  ctx.fillStyle = PALETTE.woodDark;
  ctx.beginPath();
  ctx.roundRect(24, 480, 96, 120, 10);
  ctx.fill();
  paintGlow(ctx, 72, 540, 60, 0.4);
  ctx.fillStyle = PALETTE.paper;
  ctx.font = 'bold 19px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('WARUNG', 72, 500);
  ctx.fillText('SRI →', 72, 524);
  ctx.restore();

  // The people: Darto on his boat, Belang on its crate.
  drawPakDarto(ctx, state, 1000, FIELD.groundY, state.flags.darto_trust === 'give', state.time);
  drawKucingBelang(ctx, state, 880, FIELD.groundY, hasFlag(state, 'cat_fed'), state.time);
}

export function jettyHotspots(state, api) {
  return [
    {
      id: 'clockDoor', label: 'Tide Clock door', icon: 'door', door: true,
      rect: { x: 1080, y: 420, w: 88, h: 120 }, tag: { x: 1124, y: 396 },
      walkTo: { x: 1030, y: FIELD.groundY },
      look() {
        setFlag(state, 'clock_looked');
        addJournal(state, 'clock', 'The tide clock stopped at half past six.');
        showLine(state, 'Laras', 'laras', LINES.clockDoorLocked);
        api.save();
      },
      use() {
        if (hasItem(state, 'brass_key') || hasFlag(state, 'clock_open')) {
          setFlag(state, 'clock_open');
          showLine(state, 'Laras', 'laras', LINES.clockDoorOpen);
          pushToast(state, '+ CLOCK ROOM', '#3FA34D');
          api.save();
          setTimeout(() => api.goRoom('clockroom', 300), 900);
          return;
        }
        showLine(state, 'Laras', 'laras', LINES.clockDoorNoKey);
      },
      useWith(item) {
        if (item.id === 'brass_key') {
          setFlag(state, 'clock_open');
          showLine(state, 'Laras', 'laras', LINES.clockDoorOpen);
          pushToast(state, '+ CLOCK ROOM', '#3FA34D');
          playSuccess();
          api.save();
          setTimeout(() => api.goRoom('clockroom', 300), 900);
        } else {
          showLine(state, 'Laras', 'laras', [`The ${item.label} does not fit the clock door.`]);
        }
      },
    },
    {
      id: 'fishingNet', label: 'Fishing net', icon: 'hand',
      rect: { x: 396, y: 552, w: 110, h: 52 }, tag: { x: 430, y: 460 },
      walkTo: { x: 451, y: FIELD.groundY },
      look() {
        showLine(state, 'Laras', 'laras', LINES.netEmpty);
      },
      use() {
        if (hasFlag(state, 'net_used')) {
          showLine(state, 'Laras', 'laras', ['The net is empty now, drying in the dusk.']);
          return;
        }
        setFlag(state, 'net_used');
        state.coins += 2;
        addItem(state, 'coins', 'Coins', 'coins');
        addJournal(state, 'net', 'Two coins in the fisherman\'s box.');
        checkJournal(state, 'net');
        showLine(state, 'Laras', 'laras', LINES.netFreed);
        pushToast(state, '+ 2 COINS', '#FFC861');
        playSuccess();
        api.save();
      },
    },
    {
      id: 'cat', label: 'Belang the cat', icon: 'speech',
      rect: { x: 842, y: 520, w: 76, h: 80 }, tag: { x: 848, y: 470 },
      walkTo: { x: 820, y: FIELD.groundY },
      look() {
        showLine(state, 'Laras', 'laras', [greetingForCat(state)]);
      },
      talk() {
        if (hasFlag(state, 'brass_key')) {
          showLine(state, 'Belang', 'cat', ['Belang watches you go, the empty collar jingling once.']);
          return;
        }
        if (hasFlag(state, 'cat_fed')) {
          showLine(state, 'Belang', 'cat', LINES.catFed);
          return;
        }
        // Approaching Belang startles it: it darts up to the roof with the key — only
        // the rope (or kerupuk, used on it directly) brings the key back down.
        if (!hasFlag(state, 'cat_on_roof')) {
          setFlag(state, 'cat_on_roof');
          showLine(state, 'Belang', 'cat', LINES.catNeedsRope);
          pushToast(state, 'BELANG IS ON THE ROOF', '#E0572B');
          api.save();
          return;
        }
        showLine(state, 'Belang', 'cat', [greetingForCat(state)]);
      },
      use() {
        if (hasFlag(state, 'brass_key')) {
          showLine(state, 'Laras', 'laras', ['Belang is done guarding — the key is already yours.']);
          return;
        }
        // A plain click startles Belang: it runs to the roof with the key, and only the
        // rope (or kerupuk, used on it directly) brings the key back down.
        if (hasFlag(state, 'cat_on_roof') && hasItem(state, 'rope')) {
          setFlag(state, 'brass_key');
          addItem(state, 'brass_key', 'Brass key', 'brass_key');
          showLine(state, 'Laras', 'laras', ['You loop the rope, climb, and lift the brass key from Belang\'s collar while it naps.']);
          pushToast(state, '+ BRASS KEY', '#FFC861');
          playSuccess();
          api.save();
          return;
        }
        if (hasFlag(state, 'cat_on_roof')) {
          showLine(state, 'Laras', 'laras', ['Belang is on the roof with the key. The rope from the boat could reach it — or kerupuk could lure it down.']);
          return;
        }
        setFlag(state, 'cat_on_roof');
        showLine(state, 'Belang', 'cat', LINES.catNeedsRope);
        pushToast(state, 'BELANG IS ON THE ROOF', '#E0572B');
        api.save();
      },
      useWith(item) {
        if (item.id === 'kerupuk') {
          setFlag(state, 'cat_fed');
          setFlag(state, 'brass_key');
          state.flags.cat_on_roof = false;
          addItem(state, 'brass_key', 'Brass key', 'brass_key');
          showLine(state, 'Belang', 'cat', LINES.catFed);
          pushToast(state, '+ BRASS KEY', '#FFC861');
          rememberDeed(state, 'cat', 'fed', 'BELANG REMEMBERS: you fed it');
          playSuccess();
          api.save();
        } else if (item.id === 'rope') {
          this.use();
        } else {
          showLine(state, 'Laras', 'laras', [`Belang sniffs the ${item.label} and looks away, unimpressed.`]);
        }
      },
    },
    {
      id: 'lanternPost', label: 'Lantern post', icon: 'hand',
      rect: { x: 160, y: 448, w: 40, h: 152 }, tag: { x: 180, y: 428 },
      walkTo: { x: 200, y: FIELD.groundY },
      look() {
        showLine(state, 'Laras', 'laras', LINES.lanternPost);
      },
      use() {
        showLine(state, 'Laras', 'laras', LINES.lanternPost);
      },
    },
    {
      id: 'pakDarto', label: 'Pak Darto', icon: 'speech',
      rect: { x: 950, y: 470, w: 100, h: 130 }, tag: { x: 1010, y: 430 },
      walkTo: { x: 940, y: FIELD.groundY },
      look() {
        showLine(state, 'Laras', 'laras', ['Pak Darto, the retired keeper — tall, thin, white peci, and blind without his glasses.']);
      },
      talk() {
        if (hasItem(state, 'spectacles') && !state.flags.darto_trust) {
          showLine(state, 'Pak Darto', 'darto', [
            greetingForDarto(state),
            'Will you give them back, Nduk — or keep them and read the almanac yourself?',
          ], [
            {
              label: 'Give him the glasses',
              run() {
                markGiven(state, 'spectacles');
                state.flags.darto_trust = 'give';
                setFlag(state, 'darto_clue');
                addJournal(state, 'darto', 'The winding key is on Belang\'s collar.');
                checkJournal(state, 'darto');
                rememberDeed(state, 'darto', 'glasses', 'PAK DARTO REMEMBERS: you returned his glasses');
                showLine(state, 'Pak Darto', 'darto', LINES.dartoGiveGlasses);
                showBanner(state, 'THE LAMP REMEMBERS', 'PAK DARTO TRUSTS YOU');
                playSuccess();
                api.save();
              },
            },
            {
              label: 'Keep them for now',
              run() {
                state.flags.darto_trust = 'keep';
                setFlag(state, 'darto_clue');
                addJournal(state, 'darto', 'Read the almanac page at Sri\'s yourself.');
                checkJournal(state, 'darto');
                rememberDeed(state, 'darto', 'kept', 'PAK DARTO REMEMBERS: you kept the glasses');
                showLine(state, 'Pak Darto', 'darto', LINES.dartoKeepGlasses);
                api.save();
              },
            },
          ]);
          return;
        }
        if (!hasFlag(state, 'darto_clue')) setFlag(state, 'darto_clue');
        addJournal(state, 'darto', 'Darto\'s glasses are at Sri\'s warung.');
        showLine(state, 'Pak Darto', 'darto', [greetingForDarto(state)]);
        api.save();
      },
    },
    {
      id: 'ropeCoil', label: 'Coil of rope', icon: 'hand',
      rect: { x: 540, y: 572, w: 40, h: 28 }, tag: { x: 640, y: 440 },
      walkTo: { x: 560, y: FIELD.groundY },
      look() {
        showLine(state, 'Laras', 'laras', ['A coil of rope, salt-stiff and strong. Useful, if the cat climbs somewhere.']);
      },
      use() {
        if (hasItem(state, 'rope')) {
          showLine(state, 'Laras', 'laras', ['You already carry the rope.']);
          return;
        }
        addItem(state, 'rope', 'Coil of rope', 'rope');
        showLine(state, 'Laras', 'laras', ['You take the coil of rope. It smells of salt and tar.']);
        pushToast(state, '+ ROPE', '#FFC861');
        api.save();
      },
    },
    {
      id: 'warungDoor', label: 'Warung Sri', icon: 'door', door: true,
      rect: { x: 24, y: 480, w: 96, h: 120 }, tag: { x: 72, y: 462 },
      walkTo: { x: 130, y: FIELD.groundY },
      look() {
        showLine(state, 'Laras', 'laras', LINES.warungDoor);
      },
      use() {
        api.goRoom('warung', 1150);
      },
    },
    {
      id: 'seaView', label: 'The dark sea', icon: 'eye',
      rect: { x: 300, y: 400, w: 500, h: 60 }, tag: { x: 550, y: 392 },
      walkTo: { x: 550, y: FIELD.groundY },
      look() {
        showLine(state, 'Laras', 'laras', LINES.seaView);
      },
      use() {
        showLine(state, 'Laras', 'laras', LINES.seaView);
      },
    },
  ];
}
