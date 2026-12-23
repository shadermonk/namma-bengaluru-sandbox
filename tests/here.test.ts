import { afterEach, describe, expect, it, vi } from 'vitest'; import fs from 'node:fs'; import { asksHere, locate, spotAt } from '../src/here'; import type { Place } from '../src/find';
const rd = (f: string) => JSON.parse(fs.readFileSync(`public/map/${f}.json`, 'utf8')), B = rd('base').bounds.map((v: number) => v / 10), list: Place[] = rd('find');
const gps = (f: (ok: (p: any) => void, no: (e: any) => void) => void) => vi.stubGlobal('navigator', { geolocation: { getCurrentPosition: f } }); afterEach(() => vi.unstubAllGlobals());
describe('my location', () => {
  it('lands on the right spot: Majestic station by its real coordinates', () => { const p = spotAt(77.5728, 12.9757, 12, B)!, m = list.find(q => q[1] === 'Metro station' && /Majestic|Kempegowda/i.test(q[0]))!; expect(Math.hypot(p[2] - m[2], p[3] - m[3]) / 10).toBeLessThan(250); expect(p[1]).toBe('within 15 m'); });
  it('shows more of the map when the position is rough', () => { const a = spotAt(77.6, 12.97, 8, B)!, b = spotAt(77.6, 12.97, 2400, B)!; expect(b[4]).toBeGreaterThan(a[4]); expect(b[1]).toBe('within about 3 km'); });
  it('says no outside the map, on every side', () => { for (const [lon, lat] of [[80.27, 13.08], [77.3, 12.97], [77.6, 12.5], [77.6, 13.6]]) expect(spotAt(lon, lat, 10, B)).toBeNull(); });
  it('explains what went wrong', async () => { gps(ok => ok({ coords: { longitude: 72.88, latitude: 19.07, accuracy: 20 } })); await expect(locate(B)).rejects.toMatch(/outside/); for (const [code, say] of [[1, /blocked/], [2, /turned on/], [3, /too long/]] as const) { gps((_, no) => no({ code })); await expect(locate(B)).rejects.toMatch(say); } });
  it('is offered for what people type, without getting in the way of places', () => { for (const q of ['my location', 'my l', 'near me', 'gps', 'where am i']) expect(asksHere(q), q).toBe(true); for (const q of ['my', 'hebbal', 'nea', 'mysore road', 'gp']) expect(asksHere(q), q).toBe(false); });
});
