// Batik-dusk gouache UI chrome: kawung and parang borders, paper panels with a dark
// outline, and the in-world paper hotspot tags with leader lines. Everything is drawn
// in code; no image file is loaded anywhere.
import { PALETTE } from '../config.js';

/** A rounded rectangle path, used by every paper panel in the game. */
export function roundRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

/** A paper panel: warm fill, ink outline, soft shadow. Returns nothing; draws in place. */
export function drawPaperPanel(ctx, x, y, w, h, r) {
  ctx.save();
  ctx.shadowColor = 'rgba(20, 10, 5, 0.45)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 4;
  ctx.fillStyle = PALETTE.paper;
  roundRectPath(ctx, x, y, w, h, r || 10);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  roundRectPath(ctx, x, y, w, h, r || 10);
  ctx.stroke();
}

/** A kawung border: four-petal flowers along the top and bottom edges of a rect. */
export function drawKawungBorder(ctx, x, y, w, h) {
  ctx.save();
  ctx.strokeStyle = PALETTE.border;
  ctx.lineWidth = 2;
  ctx.fillStyle = 'rgba(139, 90, 43, 0.25)';
  const step = 34;
  const petal = (cx, cy, r) => {
    for (let k = 0; k < 4; k += 1) {
      const a = (k * Math.PI) / 2;
      ctx.beginPath();
      ctx.ellipse(cx + Math.cos(a) * r * 0.55, cy + Math.sin(a) * r * 0.55, r * 0.55, r * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  };
  for (let px = x + step / 2; px < x + w; px += step) {
    petal(px, y + 8, 7);
    petal(px, y + h - 8, 7);
  }
  ctx.restore();
}

/** A diagonal parang stripe along one edge, used on banners and the title ribbon. */
export function drawParangStripe(ctx, x, y, w, h) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.strokeStyle = 'rgba(139, 90, 43, 0.5)';
  ctx.lineWidth = 3;
  for (let px = x - h; px < x + w; px += 18) {
    ctx.beginPath();
    ctx.moveTo(px, y + h);
    ctx.lineTo(px + h, y);
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * An in-world paper tag with a leader line to its hotspot: the label in bold 24 px,
 * with a small verb icon (eye / hand / speech) on its left.
 */
export function drawHotspotTag(ctx, tagX, tagY, label, icon, anchorX, anchorY, hovered) {
  ctx.save();
  ctx.font = 'bold 24px Georgia, serif';
  const labelW = ctx.measureText(label).width;
  const w = labelW + 52;
  const h = 38;
  // Clamp the tag inside the scene, below the top bar and above the inventory strip,
  // so a tag at the right edge is never cut off.
  const x = Math.max(4, Math.min(tagX - w / 2, 1280 - w - 4));
  const y = Math.max(68, Math.min(tagY - h / 2, 676 - h));
  if (hovered) {
    ctx.shadowColor = PALETTE.hotspotRing;
    ctx.shadowBlur = 16;
  }
  drawPaperPanel(ctx, x, y, w, h, 8);
  ctx.shadowBlur = 0;
  // Leader line from the tag down to the hotspot.
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y + h);
  ctx.lineTo(anchorX, anchorY);
  ctx.stroke();
  // Verb icon.
  drawVerbIcon(ctx, x + 22, y + h / 2, icon);
  // Label.
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + 40, y + h / 2 + 1);
  ctx.restore();
  return { x, y, w, h };
}

/** The three verb icons: eye (look), hand (use), speech (talk), drawn as strokes. */
export function drawVerbIcon(ctx, cx, cy, icon) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = PALETTE.ink;
  ctx.fillStyle = PALETTE.ink;
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (icon === 'eye') {
    ctx.beginPath();
    ctx.moveTo(-10, 0);
    ctx.quadraticCurveTo(0, -11, 10, 0);
    ctx.quadraticCurveTo(0, 11, -10, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 4, 0, Math.PI * 2);
    ctx.fill();
  } else if (icon === 'hand') {
    ctx.beginPath();
    ctx.moveTo(-8, 4);
    ctx.lineTo(-8, -4);
    ctx.lineTo(-3, -4);
    ctx.lineTo(-3, -8);
    ctx.lineTo(2, -8);
    ctx.lineTo(2, -4);
    ctx.lineTo(7, -4);
    ctx.lineTo(7, 2);
    ctx.quadraticCurveTo(7, 9, 0, 9);
    ctx.quadraticCurveTo(-8, 9, -8, 4);
    ctx.stroke();
  } else if (icon === 'speech') {
    ctx.beginPath();
    ctx.moveTo(-10, -8);
    ctx.lineTo(10, -8);
    ctx.lineTo(10, 4);
    ctx.lineTo(2, 4);
    ctx.lineTo(-2, 10);
    ctx.lineTo(-4, 4);
    ctx.lineTo(-10, 4);
    ctx.closePath();
    ctx.stroke();
  } else if (icon === 'door') {
    ctx.beginPath();
    ctx.moveTo(-6, -10);
    ctx.lineTo(6, -10);
    ctx.lineTo(6, 10);
    ctx.lineTo(-6, 10);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(6, 0);
    ctx.lineTo(14, 0);
    ctx.lineTo(10, -4);
    ctx.moveTo(14, 0);
    ctx.lineTo(10, 4);
    ctx.stroke();
  }
  ctx.restore();
}
