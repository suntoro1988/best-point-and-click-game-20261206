// Keyboard and mouse input, translated into game intents. The canvas never shows the
// system cursor (CSS hides it); the game draws its own. Every handler is registered once
// at boot and reads the live state, so a reload mid-game keeps working.
import { FIELD } from '../config.js';

/**
 * Wire the canvas and window to the game. `handlers` is { onMove, onClick, onRightClick,
 * onKey, onDoubleClick }. Positions are converted from page pixels to the 1280x800
 * logical field, whatever the window size.
 */
export function wireInput(canvas, handlers) {
  const toLogical = (event) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = FIELD.width / rect.width;
    const scaleY = FIELD.height / rect.height;
    return { x: (event.clientX - rect.left) * scaleX, y: (event.clientY - rect.top) * scaleY };
  };

  canvas.addEventListener('mousemove', (event) => {
    handlers.onMove(toLogical(event));
  });
  canvas.addEventListener('mouseleave', () => handlers.onMove({ x: -100, y: -100, inside: false }));
  canvas.addEventListener('click', (event) => {
    handlers.onClick(toLogical(event), event);
  });
  canvas.addEventListener('dblclick', (event) => {
    handlers.onDoubleClick(toLogical(event));
  });
  canvas.addEventListener('contextmenu', (event) => {
    event.preventDefault();
    handlers.onRightClick(toLogical(event));
  });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') event.preventDefault();
    handlers.onKey(event.key, event);
  });
  return toLogical;
}
