// The walkbox: the ground line Laras walks on, and the straight-line path she takes to
// a clicked point. A walkbox is one horizontal segment per room; Laras walks along it,
// never through the sea or the walls.
import { FIELD } from '../config.js';

/** The walkable ground segment for a room: [x1, x2] at the room's ground Y. */
export function walkboxFor(room) {
  if (room === 'jetty') return { x1: 90, x2: 1190, y: FIELD.groundY };
  if (room === 'warung') return { x1: 150, x2: 1130, y: FIELD.groundY };
  if (room === 'clockroom') return { x1: 300, x2: 980, y: FIELD.groundY };
  return { x1: 90, x2: 1190, y: FIELD.groundY };
}

/** Clamp a point onto the walkbox, so a click anywhere still gives a reachable target. */
export function nearestPoint(room, x, y) {
  const box = walkboxFor(room);
  return { x: Math.max(box.x1, Math.min(box.x2, x)), y: box.y };
}

/** The straight path from Laras to a target on the walkbox: one segment, no corners. */
export function pathTo(room, from, to) {
  const target = nearestPoint(room, to.x, to.y);
  return [from, target];
}
