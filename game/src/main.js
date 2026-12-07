// boot() and the game loop: input becomes intent, intent becomes state, state becomes
// one painted frame. The canvas is a fixed 1280x800 logical field; the loop runs at a
// fixed 60 Hz step whatever the display's rate.
import { FIELD, PALETTE, STEP } from './config.js';
import { createState, moveLarasTo, stepLaras } from './state/game-state.js';
import { clearSave, hasSave, loadGame, saveGame } from './state/save-load.js';
import { currentHotspots, currentRoomName } from './rooms/room-registry.js';
import { paintJetty } from './rooms/jetty-dusk.js';
import { paintWarung } from './rooms/warung-sri.js';
import { paintClockRoom } from './rooms/clock-room.js';
import { paintEpilogue } from './rooms/epilogue.js';
import { drawLaras } from './actors/laras.js';
import { nearestPoint } from './actors/walkbox.js';
import { hotspotAt, nextHotspot, tagAt } from './interact/hotspots.js';
import { iconFor, verbFor } from './interact/verbs.js';
import { cursorFor, drawCursor, drawShotCursor } from './interact/cursor.js';
import { wireInput } from './interact/input.js';
import { advanceDialogue, choiceBoxes, drawDialogueBox, showLine } from './story/dialogue-box.js';
import { drawInventory, itemAtPoint } from './ui/inventory-strip.js';
import { drawTopBar } from './ui/top-bar.js';
import { drawEventBanner, showBanner } from './ui/event-banner.js';
import { drawToasts, pushToast } from './ui/toasts.js';
import { drawJournal, journalRect } from './ui/journal.js';
import { drawHotspotTag, drawPaperPanel } from './paint/batik-borders.js';
import { paintSky } from './paint/sky-gradient.js';
import { paintSea } from './paint/sea-waves.js';
import { endingFor } from './story/endings.js';
import { setupShot } from './shots/shot-setups.js';
import { ensureAudio, playPluck } from './audio/synth.js';

let state = createState(1);
let canvas = null;
let ctx = null;
let pendingAction = null;
let tagBoxes = {};
let lastTime = 0;
let accumulator = 0;

/** The api the room actions close over: say, toast, banner, save, travel, endings. */
const api = {
  say(name, portrait, lines, choices) {
    showLine(state, name, portrait, lines, choices);
  },
  toast(text, color) {
    pushToast(state, text, color);
  },
  banner(text, sub) {
    showBanner(state, text, sub);
  },
  save() {
    saveGame(state);
  },
  goRoom(room, entryX) {
    state.room = room;
    state.dialogue = null;
    state.journalOpen = false;
    pendingAction = null;
    const x = entryX !== undefined ? entryX : { jetty: 300, warung: 1150, clockroom: 300, epilogue: 640 }[room] || 300;
    state.laras.x = x;
    state.laras.y = FIELD.groundY;
    state.laras.tx = x;
    state.laras.ty = FIELD.groundY;
    state.laras.walking = false;
    saveGame(state);
  },
  endGame() {
    state.room = 'epilogue';
    state.ending = endingFor(state);
    state.dialogue = null;
    saveGame(state);
  },
  newGame() {
    clearSave();
    const seed = state.seed;
    state = createState(seed);
    state.screen = 'play';
    state.startedAt = Date.now();
  },
};

function hotspots() {
  return currentHotspots(state, api);
}

function hoverHotspot() {
  if (state.screen !== 'play' || state.dialogue || state.journalOpen) return null;
  return hotspotAt(hotspots(), state.mouse.x, state.mouse.y)
    || tagAt(hotspots(), state.mouse.x, state.mouse.y, tagBoxes);
}

/** Run a hotspot's verb now (Laras is already there, or the click was a double-click). */
function runHotspotAction(hotspot, verb, item) {
  if (!hotspot) return;
  if (verb === 'look' && hotspot.look) {
    hotspot.look();
    return;
  }
  if (item && hotspot.useWith) {
    hotspot.useWith(item);
    return;
  }
  if (verb === 'talk' && hotspot.talk) {
    hotspot.talk();
    return;
  }
  if (hotspot.use) {
    hotspot.use();
    return;
  }
  // An NPC with no use of its own answers a use with a talk.
  if (hotspot.talk) hotspot.talk();
}

/** Click a hotspot: walk there first, then act on arrival (or at once if close). */
function clickHotspot(hotspot, verb, item, instant) {
  const target = nearestPoint(state.room, hotspot.walkTo.x, hotspot.walkTo.y);
  const dist = Math.hypot(target.x - state.laras.x, target.y - state.laras.y);
  if (instant || dist <= 40) {
    state.laras.x = target.x;
    state.laras.y = target.y;
    state.laras.walking = false;
    pendingAction = null;
    runHotspotAction(hotspot, verb, item);
    return;
  }
  pendingAction = { hotspot, verb, item };
  moveLarasTo(state, target.x, target.y);
}

function onMove(pos) {
  state.mouse = { x: pos.x, y: pos.y, inside: pos.inside !== false };
}

function onClick(pos) {
  ensureAudio();
  if (state.screen === 'title') {
    for (const button of state.titleButtons || []) {
      if (pos.x >= button.x && pos.x <= button.x + button.w && pos.y >= button.y && pos.y <= button.y + button.h) {
        if (button.action === 'continue' && hasSave()) {
          loadGame(state);
          state.screen = 'play';
        } else {
          clearSave();
          const seed = state.seed;
          state = createState(seed);
          state.screen = 'play';
          state.startedAt = Date.now();
        }
        return;
      }
    }
    return;
  }
  // A dialogue is open: choices first, then advance.
  if (state.dialogue) {
    const boxes = choiceBoxes(state);
    for (const box of boxes) {
      if (pos.x >= box.x && pos.x <= box.x + box.w && pos.y >= box.y && pos.y <= box.y + box.h) {
        const before = state.dialogue;
        box.choice.run();
        if (state.dialogue === before) state.dialogue = null;
        saveGame(state);
        return;
      }
    }
    advanceDialogue(state);
    return;
  }
  // The journal is open: a click outside it closes it.
  if (state.journalOpen) {
    const panel = journalRect();
    if (pos.x < panel.x || pos.x > panel.x + panel.w || pos.y < panel.y || pos.y > panel.y + panel.h) {
      state.journalOpen = false;
    }
    return;
  }
  // The journal chip in the strip toggles the journal.
  if (pos.x >= 1100 && pos.x <= 1264 && pos.y >= 698 && pos.y <= 782) {
    state.journalOpen = true;
    return;
  }
  // The inventory strip: select or deselect an item.
  if (pos.y >= 680) {
    const item = itemAtPoint(state, pos.x, pos.y);
    if (item && !item.given) {
      state.selected = state.selected === item.id ? null : item.id;
      playPluck(660);
    }
    return;
  }
  // A hotspot tag or body.
  const list = hotspots();
  const hotspot = hotspotAt(list, pos.x, pos.y) || tagAt(list, pos.x, pos.y, tagBoxes);
  if (hotspot) {
    const selected = state.selected ? state.inventory.find((entry) => entry.id === state.selected) : null;
    clickHotspot(hotspot, verbFor(hotspot, selected), selected, false);
    state.selected = null;
    return;
  }
  // Empty ground: walk there.
  const target = nearestPoint(state.room, pos.x, pos.y);
  pendingAction = null;
  moveLarasTo(state, target.x, target.y);
}

function onRightClick(pos) {
  if (state.screen !== 'play' || state.dialogue || state.journalOpen) return;
  const list = hotspots();
  const hotspot = hotspotAt(list, pos.x, pos.y) || tagAt(list, pos.x, pos.y, tagBoxes);
  if (hotspot) clickHotspot(hotspot, 'look', null, false);
}

function onDoubleClick(pos) {
  if (state.screen !== 'play' || state.dialogue || state.journalOpen) return;
  const list = hotspots();
  const hotspot = hotspotAt(list, pos.x, pos.y) || tagAt(list, pos.x, pos.y, tagBoxes);
  if (hotspot) {
    const selected = state.selected ? state.inventory.find((entry) => entry.id === state.selected) : null;
    clickHotspot(hotspot, verbFor(hotspot, selected), selected, true);
    state.selected = null;
    return;
  }
  const target = nearestPoint(state.room, pos.x, pos.y);
  state.laras.x = target.x;
  state.laras.y = target.y;
  state.laras.walking = false;
}

function onKey(key) {
  if (key === 'Escape') {
    if (state.dialogue) {
      state.dialogue = null;
      return;
    }
    if (state.journalOpen) {
      state.journalOpen = false;
      return;
    }
    if (state.screen === 'play') state.screen = 'title';
    return;
  }
  if (state.screen !== 'play') return;
  if (state.dialogue) {
    if (key === ' ' || key === 'Enter') advanceDialogue(state);
    const boxes = choiceBoxes(state);
    const n = parseInt(key, 10);
    if (boxes.length > 0 && n >= 1 && n <= boxes.length) {
      const before = state.dialogue;
      boxes[n - 1].choice.run();
      if (state.dialogue === before) state.dialogue = null;
      saveGame(state);
    }
    return;
  }
  if (key === 'Tab' || key === 'ArrowUp' || key === 'ArrowDown') {
    const next = nextHotspot(hotspots(), state.focus);
    state.focus = next ? next.id : null;
    return;
  }
  if (key === 'Enter' && state.focus) {
    const hotspot = hotspots().find((hs) => hs.id === state.focus);
    if (hotspot) clickHotspot(hotspot, verbFor(hotspot, null), null, false);
    return;
  }
  if (key === 'ArrowLeft' || key === 'ArrowRight') {
    const box = { x1: 90, x2: 1190 };
    const step = key === 'ArrowLeft' ? -48 : 48;
    const x = Math.max(box.x1, Math.min(box.x2, state.laras.tx + step));
    pendingAction = null;
    moveLarasTo(state, x, FIELD.groundY);
    return;
  }
  if (key === 'i' || key === 'I') {
    const usable = state.inventory.filter((item) => !item.given);
    if (usable.length === 0) return;
    const at = usable.findIndex((item) => item.id === state.selected);
    state.selected = usable[(at + 1) % usable.length].id;
    return;
  }
  if (key === 'j' || key === 'J') {
    state.journalOpen = !state.journalOpen;
  }
}

function update(dt) {
  if (state.screen !== 'play') return;
  if (!state.shotMode) {
    state.time += dt;
    state.tideSeconds = Math.max(0, state.tideSeconds - dt);
  }
  const wasWalking = state.laras.walking;
  stepLaras(state, dt);
  if (wasWalking && !state.laras.walking && pendingAction) {
    const action = pendingAction;
    pendingAction = null;
    runHotspotAction(action.hotspot, action.verb, action.item);
  }
  state.toasts = state.toasts.filter((toast) => state.time <= toast.until);
  if (state.banner && state.time > state.banner.until) state.banner = null;
}

function drawTitle() {
  paintSky(ctx, state, 0, 0, FIELD.width, 400);
  paintSea(ctx, state, 0, 400, FIELD.width, 180);
  ctx.fillStyle = '#7A4A2C';
  ctx.fillRect(0, 580, FIELD.width, 220);
  ctx.save();
  drawPaperPanel(ctx, 240, 90, 800, 300, 16);
  ctx.fillStyle = PALETTE.scarf;
  ctx.font = 'bold 54px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('THE TIDE CLOCK', 640, 160);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText('OF KAMPUNG SENJA', 640, 210);
  ctx.font = 'italic 23px Georgia, serif';
  ctx.fillText('a point-and-click mystery — relight the lighthouse before high tide', 640, 258);
  ctx.font = '20px Georgia, serif';
  ctx.fillText('4 painted rooms · 18 hotspots · 9 story puzzles · 3 NPCs who remember', 640, 300);
  ctx.fillText('LMB walk / use · RMB look · Tab cycle · I inventory · J journal · Esc menu', 640, 336);
  ctx.restore();
  const buttons = [];
  const canContinue = hasSave();
  const list = canContinue
    ? [{ label: 'Continue', action: 'continue' }, { label: 'New Game', action: 'new' }]
    : [{ label: 'New Game', action: 'new' }];
  list.forEach((button, i) => {
    const y = 440 + i * 76;
    ctx.save();
    drawPaperPanel(ctx, 490, y, 300, 56, 10);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = 'bold 28px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(button.label, 640, y + 29);
    ctx.restore();
    buttons.push({ x: 490, y, w: 300, h: 56, action: button.action });
  });
  state.titleButtons = buttons;
}

function render() {
  ctx.clearRect(0, 0, FIELD.width, FIELD.height);
  if (state.screen === 'title') {
    drawTitle();
    return;
  }
  paintRoom();
  if (state.room !== 'epilogue') drawLaras(ctx, state, state.time);
  drawHotspotLayer();
  drawDialogueBox(ctx, state);
  drawEventBanner(ctx, state);
  drawTopBar(ctx, state);
  drawInventory(ctx, state);
  drawJournal(ctx, state);
  // Toasts last (before the cursor) so a feedback line stays bright even while
  // the journal's dim overlay is up.
  drawToasts(ctx, state);
  if (state.shotCursor) {
    drawShotCursor(ctx, state.shotCursor.x, state.shotCursor.y, state.shotCursor.icon, state.shotCursor.tooltip);
  } else {
    const cursor = cursorFor(hoverHotspot(), state.selected ? state.inventory.find((i) => i.id === state.selected) : null, !!state.dialogue);
    drawCursor(ctx, state, cursor);
  }
}

// Static room painters, so the dossier's outline names them plainly.
function paintRoom() {
  if (state.room === 'jetty') paintJetty(ctx, state);
  else if (state.room === 'warung') paintWarung(ctx, state);
  else if (state.room === 'clockroom') paintClockRoom(ctx, state);
  else paintEpilogue(ctx, state);
}

/** Hover glow, focus ring, and the in-world paper tags for every hotspot. */
function drawHotspotLayer() {
  const list = hotspots();
  const hover = hoverHotspot();
  tagBoxes = {};
  for (const hotspot of list) {
    const isHover = hover === hotspot || state.focus === hotspot.id;
    if (isHover) {
      ctx.save();
      ctx.strokeStyle = PALETTE.hotspotRing;
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.roundRect(hotspot.rect.x - 4, hotspot.rect.y - 4, hotspot.rect.w + 8, hotspot.rect.h + 8, 10);
      ctx.stroke();
      ctx.restore();
    }
    const anchor = { x: hotspot.rect.x + hotspot.rect.w / 2, y: hotspot.rect.y };
    tagBoxes[hotspot.id] = drawHotspotTag(ctx, hotspot.tag.x, hotspot.tag.y, hotspot.label, iconFor(hotspot), anchor.x, anchor.y, isHover);
  }
}

function frame(now) {
  const dt = Math.min(0.1, (now - lastTime) / 1000 || 0);
  lastTime = now;
  accumulator += dt;
  while (accumulator >= STEP) {
    update(STEP);
    accumulator -= STEP;
  }
  render();
  if (state.shotMode && !window.__shotReady) {
    window.__shotReady = true;
    document.title = `shot ${state.shotName} ready`;
  }
  requestAnimationFrame(frame);
}

/** Boot the game: read ?shot=&seed=, wire input, paint the first frame. */
export function boot() {
  canvas = document.getElementById('stage');
  ctx = canvas.getContext('2d');
  const params = new URLSearchParams(window.location.search);
  const seed = parseInt(params.get('seed') || '1', 10) || 1;
  state = createState(seed);
  const shot = params.get('shot');
  if (shot) {
    setupShot(shot, state);
  }
  wireInput(canvas, { onMove, onClick, onRightClick, onDoubleClick, onKey });
  // Test hooks: the playthrough script drives the real handlers through these.
  window.__game = {
    version: '1.0.0',
    get state() {
      return state;
    },
    hotspots: () => hotspots().map((hs) => ({ id: hs.id, label: hs.label, rect: hs.rect, tag: hs.tag })),
    clickHotspot(id, verb, itemId) {
      const hotspot = hotspots().find((hs) => hs.id === id);
      if (!hotspot) return { ok: false, error: `no hotspot ${id}` };
      const item = itemId ? state.inventory.find((entry) => entry.id === itemId) : null;
      clickHotspot(hotspot, verb || verbFor(hotspot, item), item, true);
      return { ok: true };
    },
    clickAt(x, y) {
      onClick({ x, y });
      return { ok: true };
    },
    pressKey(key) {
      onKey(key);
      return { ok: true };
    },
    advance() {
      return advanceDialogue(state);
    },
    roomName() {
      return currentRoomName(state);
    },
  };
  requestAnimationFrame((now) => {
    lastTime = now;
    frame(now);
  });
}

// The page loads this module and the game starts at once: there is no other entry point.
boot();
