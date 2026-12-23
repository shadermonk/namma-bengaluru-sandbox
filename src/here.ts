// "My location" in the search box: asks the browser where the player is, once per tap, and finds that spot on the map.
import { fromLonLat } from './livetraffic'; import type { Place } from './find';
/** Browsers only give a position to https pages (and localhost). */
export const canLocate = () => isSecureContext && 'geolocation' in navigator;
/** The spot as a place to fly to, or null outside the map. Accuracy is a radius in metres; the bounds are too. */
export function spotAt(lon: number, lat: number, accuracy: number, b: number[]): Place | null {
  const [x, z] = fromLonLat(lon, lat); if (!(x >= b[0] && x <= b[2] && z >= b[1] && z <= b[3])) return null;
  const near = accuracy < 950 ? `within ${Math.max(5, Math.ceil(accuracy / 5) * 5)} m` : `within about ${Math.ceil(accuracy / 1000)} km`;
  return ['You are here', near, Math.round(x * 10), Math.round(z * 10), Math.max(350, accuracy * 3), 0, 0];
}
/** Rejects with a sentence to show the player. */
export const locate = (b: number[]) => new Promise<Place>((ok, no) => navigator.geolocation.getCurrentPosition(
  ({ coords: c }) => { const p = spotAt(c.longitude, c.latitude, c.accuracy, b); if (p) ok(p); else no('You are outside the area this map covers. Search for a place instead.'); },
  e => no(e.code === 1 ? 'Location is blocked. Allow it for this page in your browser’s settings, then try again.' : e.code === 3 ? 'Finding you took too long. Try again, near a window if you are indoors.' : 'Your device could not work out where it is. Check that location is turned on, then try again.'),
  { enableHighAccuracy: true, timeout: 15000, maximumAge: 30000 }));
/** Typing "my location", "near me" or "gps" offers it too. */
export const asksHere = (q: string) => q === 'gps' || q.length > 3 && ['my location', 'current location', 'location', 'near me', 'where am i'].some(s => s.startsWith(q));
