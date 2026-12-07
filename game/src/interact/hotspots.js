// Hotspot lookup: which hotspot a point is over, Tab-cycling, and the visible ring.
// A hotspot is { id, label, icon, rect, tag, walkTo, look, use, talk, useWith }.
export function hotspotAt(hotspots, x, y) {
  for (let i = hotspots.length - 1; i >= 0; i -= 1) {
    const hs = hotspots[i];
    if (x >= hs.rect.x && x <= hs.rect.x + hs.rect.w && y >= hs.rect.y && y <= hs.rect.y + hs.rect.h) {
      return hs;
    }
  }
  return null;
}

/** The next hotspot in Tab order after `currentId` (wraps around). */
export function nextHotspot(hotspots, currentId) {
  if (hotspots.length === 0) return null;
  const at = hotspots.findIndex((hs) => hs.id === currentId);
  return hotspots[(at + 1) % hotspots.length];
}

/** The hotspot whose tag a point is over (tags are clickable too). */
export function tagAt(hotspots, x, y, tagBoxes) {
  for (const hs of hotspots) {
    const box = tagBoxes[hs.id];
    if (box && x >= box.x && x <= box.x + box.w && y >= box.y && y <= box.y + box.h) return hs;
  }
  return null;
}
