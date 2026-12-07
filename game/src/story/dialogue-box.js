// The dialogue box: bottom-centre over the scene, a speaker portrait circle, the name
// in red caps, the line in 24 px, and numbered reply options. It appears within 250 ms
// of the click that opens it; click or Space advances, 1/2/3 pick a reply.
import { PALETTE } from '../config.js';
import { drawPaperPanel } from '../paint/batik-borders.js';

const BOX = { x: 320, y: 500, w: 640, h: 158 };

/** Open a dialogue: { name, portrait, lines, choicesAt, choices }. Lines are flattened one level, so a nested line list can never break the box. */
export function showLine(state, name, portrait, lines, choices) {
  const flat = (Array.isArray(lines) ? lines : [lines]).flat().map((line) => String(line));
  state.dialogue = {
    name,
    portrait,
    lines: flat,
    index: 0,
    choices: choices || null,
    choicesShown: false,
  };
}

/** Advance the dialogue; returns 'closed' when the last line was shown. */
export function advanceDialogue(state) {
  const dlg = state.dialogue;
  if (!dlg) return 'none';
  if (dlg.choices && dlg.index >= dlg.lines.length - 1 && !dlg.choicesShown) {
    dlg.choicesShown = true;
    return 'choices';
  }
  if (dlg.index < dlg.lines.length - 1) {
    dlg.index += 1;
    return 'next';
  }
  state.dialogue = null;
  return 'closed';
}

/** The choice boxes currently on screen, for click hit-testing. */
export function choiceBoxes(state) {
  const dlg = state.dialogue;
  if (!dlg || !dlg.choices || !dlg.choicesShown) return [];
  return dlg.choices.map((choice, i) => ({
    choice,
    x: BOX.x + 70,
    y: BOX.y + 96 + i * 30,
    w: BOX.w - 90,
    h: 26,
  }));
}

/** Draw the dialogue box and its current line (or its choices). */
export function drawDialogueBox(ctx, state) {
  const dlg = state.dialogue;
  if (!dlg) return;
  ctx.save();
  drawPaperPanel(ctx, BOX.x, BOX.y, BOX.w, BOX.h, 12);
  // Speaker portrait circle.
  ctx.fillStyle = portraitColor(dlg.portrait);
  ctx.beginPath();
  ctx.arc(BOX.x + 44, BOX.y + 44, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = PALETTE.paper;
  ctx.font = 'bold 28px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(portraitInitial(dlg.portrait), BOX.x + 44, BOX.y + 46);
  // Name in red caps.
  ctx.fillStyle = PALETTE.scarf;
  ctx.font = 'bold 22px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(dlg.name.toUpperCase(), BOX.x + 86, BOX.y + 30);
  // The line, wrapped to the box.
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '24px Georgia, serif';
  const line = dlg.lines[dlg.index];
  wrapText(ctx, line, BOX.x + 86, BOX.y + 62, BOX.w - 110, 30);
  // Choices, or the continue hint.
  if (dlg.choices && dlg.choicesShown) {
    dlg.choices.forEach((choice, i) => {
      ctx.fillStyle = i === 0 ? PALETTE.scarf : PALETTE.ink;
      ctx.font = 'bold 22px Georgia, serif';
      ctx.fillText(`${i + 1}. ${choice.label}`, BOX.x + 70, BOX.y + 112 + i * 30);
    });
  } else {
    ctx.fillStyle = 'rgba(42, 28, 20, 0.6)';
    ctx.font = 'italic 18px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText('click / Space ▸', BOX.x + BOX.w - 16, BOX.y + BOX.h - 14);
  }
  ctx.restore();
}

function portraitColor(portrait) {
  if (portrait === 'darto') return '#6B4A2F';
  if (portrait === 'sri') return '#7A3B4F';
  if (portrait === 'cat') return '#D98A3D';
  return '#2F7A72';
}

function portraitInitial(portrait) {
  if (portrait === 'darto') return 'D';
  if (portrait === 'sri') return 'S';
  if (portrait === 'cat') return 'B';
  return 'L';
}

/** Word-wrap a string into lines inside `maxWidth`, drawn from (x, y) downward. */
export function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let cy = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, cy);
      line = word;
      cy += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, cy);
  return cy;
}

export function dialogueBoxRect() {
  return { ...BOX };
}
