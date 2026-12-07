// The room registry: every room's name, painter and hotspot list, in one place. The
// main loop asks the registry for the current room and nothing else; adding a room is
// adding one entry here.
import { paintJetty, jettyHotspots } from './jetty-dusk.js';
import { paintWarung, warungHotspots } from './warung-sri.js';
import { paintClockRoom, clockRoomHotspots } from './clock-room.js';
import { paintEpilogue, epilogueHotspots } from './epilogue.js';

export const ROOMS = {
  jetty: { name: 'The Jetty at Dusk', paint: paintJetty, hotspots: jettyHotspots },
  warung: { name: "Mbok Sri's Warung", paint: paintWarung, hotspots: warungHotspots },
  clockroom: { name: 'Inside the Clock Room', paint: paintClockRoom, hotspots: clockRoomHotspots },
  epilogue: { name: 'Boats Come Home', paint: paintEpilogue, hotspots: epilogueHotspots },
};

/** The hotspots of the room the state is in, with the api the actions close over. */
export function currentHotspots(state, api) {
  const room = ROOMS[state.room];
  if (!room) return [];
  return room.hotspots(state, api);
}

/** The display name of the room the state is in. */
export function currentRoomName(state) {
  const room = ROOMS[state.room];
  return room ? room.name : state.room;
}
