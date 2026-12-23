// Live road speeds, matched to our streets. Normally these are bus speeds measured by reclaim.city from BMTC's public tracking:
// open data (CC BY 4.0), no key. With a TomTom key, TomTom's traffic tiles are used instead. Those stay in memory only, because
// TomTom's terms do not allow storing them or passing them on, so they never go into a save or the repo.
import type { RawNet } from './traffic/engine';
/** Optional: made at developer.tomtom.com and put in .env.local. */
export const KEY: string = (import.meta as any).env?.VITE_TOMTOM_KEY || '';
const LAT0 = 12.9765, LON0 = 77.6025, KX = 111320 * Math.cos(LAT0 * Math.PI / 180), KY = 110650;
export const tileAt = (x: number, z: number, zoom: number): [number, number] => { const n = 2 ** zoom, la = (LAT0 - z / KY) * Math.PI / 180; return [(LON0 + x / KX + 180) / 360 * n, (1 - Math.asinh(Math.tan(la)) / Math.PI) / 2 * n]; };
const ground = (tx: number, ty: number, zoom: number): [number, number] => { const n = 2 ** zoom; return [(tx / n * 360 - 180 - LON0) * KX, -(Math.atan(Math.sinh(Math.PI * (1 - 2 * ty / n))) * 180 / Math.PI - LAT0) * KY]; };
export interface Bit { lines: [number, number][][]; tags: Record<string, string | number | boolean>; /** how many buses this rests on; lines with this set are averaged where they overlap */ w?: number }
/** Read a vector tile (Mapbox format) into lines in game metres. */
export function readTile(u: Uint8Array, zoom: number, tx: number, ty: number): Bit[] {
  const dv = new DataView(u.buffer, u.byteOffset, u.byteLength), td = new TextDecoder(), out: Bit[] = []; let p = 0;
  const vi = () => { let r = 0, m = 1, b; do { if (p >= u.length) throw new Error('cut-off tile'); b = u[p++]; r += (b & 127) * m; m *= 128; } while (b > 127); return r; };
  const each = (end: number, f: (tag: number, wire: number, len: number) => void) => { while (p < end) { const k = vi(), w = k & 7, len = w === 2 ? vi() : w === 1 ? 8 : w === 5 ? 4 : 0; if (w === 0) { f(k >> 3, w, 0); continue; } const stop = p + len; if (stop > end) throw new Error('cut-off tile'); f(k >> 3, w, len); p = stop; } };
  each(u.length, (t, _, len) => {
    if (t !== 3) return vi0(_); const keys: string[] = [], vals: (string | number | boolean)[] = [], raw: [number, number][] = []; let ext = 4096;
    each(p + len, (q, w, l) => { if (q === 2) raw.push([p, p + l]); else if (q === 3) keys.push(td.decode(u.subarray(p, p + l))); else if (q === 4) { let v: string | number | boolean = ''; each(p + l, (y, yw, yl) => { if (y === 1) v = td.decode(u.subarray(p, p + yl)); else if (y === 2) v = dv.getFloat32(p, true); else if (y === 3) v = dv.getFloat64(p, true); else { const n = vi(); v = y === 7 ? !!n : y === 6 ? (n % 2 ? -(n + 1) / 2 : n / 2) : n; } }); vals.push(v); } else if (q === 5) ext = vi(); else vi0(w); });
    for (const [a, b] of raw) { p = a; const tags: Bit['tags'] = {}, lines: [number, number][][] = []; let type = 0; each(b, (q, w, l) => {
      if (q === 2) { const e = p + l; while (p < e) { const k = vi(); tags[keys[k]] = vals[vi()]; } } else if (q === 3) type = vi(); else if (q === 4) { const e = p + l; let x = 0, y = 0; const zz = () => { const n = vi(); return n % 2 ? -(n + 1) / 2 : n / 2; }; while (p < e) { const c = vi(), op = c & 7, n = c >> 3; if (op === 7) continue; for (let i = 0; i < n; i++) { x += zz(); y += zz(); const g = ground(tx + x / ext, ty + y / ext, zoom); if (op === 1) lines.push([g]); else lines[lines.length - 1]?.push(g); } } } else vi0(w); }); if (type === 2) out.push({ lines, tags }); }
  }); return out;
  function vi0(w: number) { if (w === 0) vi(); }
}
/** For every direction of every street: share of free speed (0 = not measured), km/h, and whether it is closed. */
export interface Live { r: Float32Array; s: Float32Array; shut: Uint8Array; n: number; /** measured on buses: how many, and their average speed in the centre */ bus?: { n: Float32Array; avg: number } }
type Seg = [number, number, number, number, number, number, number, number, number, number]; // from, direction, length, value, one side only?, closed, buses, line number
const CELL = 60;
/** Lay measured lines over our streets: same place, same direction of travel. */
export function match(net: RawNet, bits: Bit[], pick: (e: number) => boolean, r: Float32Array, shut?: Uint8Array, tol = 18, buses?: Float32Array) {
  const grid = new Map<number, Seg[]>(), id = (x: number, z: number) => Math.floor(x / CELL) * 1e5 + Math.floor(z / CELL); let n = 0, no = 0;
  for (const b of bits) { const v = b.tags.road_closure === true ? 0 : Number(b.tags.traffic_level); if (!Number.isFinite(v)) continue; for (const l of b.lines) { no++; for (let i = 1; i < l.length; i++) { const [x, z] = l[i - 1], dx = l[i][0] - x, dz = l[i][1] - z, L = Math.hypot(dx, dz); if (L < .05) continue; const s: Seg = [x, z, dx / L, dz / L, L, v, b.tags.traffic_road_coverage === 'full' ? 0 : 1, b.tags.road_closure === true ? 1 : 0, b.w || 0, no], seen = new Set<number>(); for (let d = 0; ; d += CELL / 3) { const q = Math.min(d, L), k = id(x + s[2] * q, z + s[3] * q); if (!seen.has(k)) { seen.add(k); let g = grid.get(k); if (!g) grid.set(k, g = []); g.push(s); } if (d >= L) break; } } } }
  for (let e = 0; e < net.edges.length; e++) { if (!pick(e)) continue; const g = net.edges[e][9] as number[]; for (let d = 0; d < 2; d++) {
    let got = 0, all = 0, inv = 0, closed = 0, bn = 0; const o = net.edges[e][4]; if (o && (o === 1) !== (d === 0)) continue;
    for (let i = 2; i < g.length; i += 2) { const ax = g[i - 2] / 10, az = g[i - 1] / 10, bx = g[i] / 10, bz = g[i + 1] / 10, L = Math.hypot(bx - ax, bz - az); if (L < .05) continue; const ux = (bx - ax) / L * (d ? -1 : 1), uz = (bz - az) / L * (d ? -1 : 1), k = Math.max(1, Math.round(L / 20)); for (let j = 0; j < k; j++) { const t = (j + .5) / k, x = ax + (bx - ax) * t, z = az + (bz - az) * t; all += L / k; let best: Seg | null = null, bd = tol; const near = new Map<number, [number, Seg]>(); for (let cx = -1; cx < 2; cx++) for (let cz = -1; cz < 2; cz++) for (const s of grid.get(id(x + cx * CELL, z + cz * CELL)) || []) { const c = s[2] * ux + s[3] * uz, side = s[6] ? c : Math.abs(c); if (side < .82) continue; const a = Math.max(0, Math.min(s[4], (x - s[0]) * s[2] + (z - s[1]) * s[3])), q = Math.hypot(s[0] + s[2] * a - x, s[1] + s[3] * a - z) + (c < 0 ? 8 : 0) + (1 - side) * 20; if (s[8] && q < tol && q < (near.get(s[9])?.[0] ?? tol)) near.set(s[9], [q, s]); if (q < bd) { bd = q; best = s; } } if (best) { got += L / k; if (best[7]) closed += L / k; else if (best[8]) { let w = 0, t = 0; for (const [q, s] of near.values()) if (q < bd + 2.5) { w += s[8]; t += s[8] / Math.max(.02, s[5]); } inv += L / k * t / w; bn += L / k * w; } else inv += L / k / Math.max(.02, best[5]); } } }
    if (got < all * .5) continue; const i = 2 * e + d; n++; if (closed > got / 2) { r[i] = .04; if (shut) shut[i] = 1; } else r[i] = (got - closed) / inv; if (buses) buses[i] = bn / got; } } // average by time spent, not by distance
  return n;
}
const tiles = (box: number[], zoom: number) => { const [ax, ay] = tileAt(box[0], box[1], zoom), [bx, by] = tileAt(box[2], box[3], zoom), o: [number, number][] = []; for (let x = Math.floor(ax); x <= Math.floor(bx); x++) for (let y = Math.floor(ay); y <= Math.floor(by); y++) o.push([x, y]); return o; };
/** Longitude and latitude to game metres: x = east, z = south. */
export const fromLonLat = (lon: number, lat: number): [number, number] => [(lon - LON0) * KX, -(lat - LAT0) * KY];
const lonlat = (x: number, z: number) => [LON0 + x / KX, LAT0 - z / KY].map(v => v.toFixed(5));
/** Read reclaim.city's answer: one line per stop-to-stop road, in the direction the buses drive it. */
export function readBuses(j: any): { now: Bit[]; share: Bit[]; at: number; avg: number } {
  const now: Bit[] = [], share: Bit[] = []; let L = 0, T = 0; if (!Array.isArray(j?.features) || !(j.freshness?.source_updated > 0)) throw new Error('not bus speeds');
  for (const f of j.features) { const p = f?.properties || {}, v = p.speed_kmph_now, best = p.free_flow_kmph, w = p.buses_last_hour, c = f?.geometry?.type === 'LineString' ? f.geometry.coordinates : []; if (!(v > 0) || !(w > 0) || c.length < 2 || !c.every((q: any) => Number.isFinite(q?.[0]) && Number.isFinite(q?.[1]))) continue; const km = p.length_m > 0 ? p.length_m * w : 0; L += km; T += km / v; if (!(best > 0)) continue; const lines = [c.map((q: number[]) => fromLonLat(q[0], q[1]))], tags = { traffic_road_coverage: 'one_side' }; now.push({ lines, w, tags: { ...tags, traffic_level: v } }); share.push({ lines, w, tags: { ...tags, traffic_level: Math.min(1, v / best) } }); }
  return { now, share, at: j.freshness.source_updated * 1000, avg: T ? L / T : 0 };
}
const MIN = 6e4;
/** Keeps the live speeds fresh: buses every 10 minutes, or TomTom every 6, as each refresh takes about 70 tiles (its main roads outside the centre every 15). */
export class LiveTraffic {
  live: Live | null = null; /** when the speeds were true */ at = 0; /** why there is nothing live, in plain words */ why = 'Fetching live traffic…'; onchange = () => {}; credit: { text: string; href: string }; readonly by: 'bus' | 'tomtom'; private next = 0; private got = 0; private outer: { t: number; r: Float32Array } | null = null; private busy = false; private bad = 0; private box: number[];
  constructor(private net: RawNet, private core: number[], private key = KEY) { this.by = key ? 'tomtom' : 'bus'; this.credit = key ? { text: '© TomTom', href: 'https://www.tomtom.com' } : { text: 'BMTC buses, via reclaim.city, CC BY 4.0', href: 'https://reclaim.city/' }; let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const e of net.edges) { const g = e[9] as number[]; for (let i = 0; i < g.length; i += 2) { a = Math.min(a, g[i] / 10); c = Math.max(c, g[i] / 10); b = Math.min(b, g[i + 1] / 10); d = Math.max(d, g[i + 1] / 10); } } this.box = [a, b, c, d]; }
  /** TomTom's allowance is per tile, so close-up speeds are asked for in the inner city only. */
  private mid = [-5153, -3929, 5696, 5699];
  /** Call often; it only asks when an answer is due. Old answers are dropped rather than shown as live. */
  poll(now = Date.now()) { if (this.live && now - this.got > (this.by === 'bus' ? 20 : 12) * MIN) { this.live = null; this.why = 'Live traffic can’t be reached right now.'; this.onchange(); } if (!this.busy && now >= this.next) void this.ask(now); }
  private async get(type: string, zoom: number, box: number[]) { const L = await Promise.all(tiles(box, zoom).map(async ([x, y]) => { const r = await fetch(`https://api.tomtom.com/traffic/map/4/tile/flow/${type}/${zoom}/${x}/${y}.pbf?key=${encodeURIComponent(this.key)}`); if (!r.ok) throw r.status; return readTile(new Uint8Array(await r.arrayBuffer()), zoom, x, y); })); return L.flat(); }
  private async ask(now: number) {
    this.busy = true; try { if (this.by === 'bus') await this.buses(now); else await this.tomtom(now); this.got = now; this.why = ''; this.bad = 0; }
    catch (e) { this.bad++; this.next = now + (e === 401 || e === 403 || e === 429 ? 30 : Math.min(15, 2 ** this.bad)) * MIN; const few = e === 'few'; if (few) { this.live = null; this.next = now + 10 * MIN; } if (!this.live) this.why = few ? 'Too few buses are running for live speeds.' : e === 429 && this.by === 'tomtom' ? 'Today’s live traffic allowance is used up.' : 'Live traffic can’t be reached right now.'; }
    this.busy = false; this.onchange();
  }
  private async buses(now: number) {
    const m = this.net.edges.length * 2, r = new Float32Array(m), s = new Float32Array(m), n = new Float32Array(m), inC = (e: number) => !!this.net.edges[e][6], [w, no] = lonlat(this.core[0], this.core[1]), [ea, so] = lonlat(this.core[2], this.core[3]);
    const q = await fetch(`https://api.reclaim.city/traffic/v1/bengaluru/speeds?bbox=${w},${so},${ea},${no}&min_buses=2&limit=20000`); if (!q.ok) throw q.status; const d = readBuses(await q.json()); if (now - d.at > 25 * MIN) throw 0;
    const k = match(this.net, d.share, inC, r, undefined, 8, n); match(this.net, d.now, inC, s, undefined, 8); if (k < 60) throw 'few'; this.live = { r, s, shut: new Uint8Array(m), n: k, bus: { n, avg: d.avg } }; this.at = d.at; this.next = now + 10 * MIN;
  }
  private async tomtom(now: number) {
    const E = this.net.edges, M = this.mid, inC = (e: number) => { const g = E[e][9]; return g[0] / 10 > M[0] && g[0] / 10 < M[2] && g[1] / 10 > M[1] && g[1] / 10 < M[3]; }, m = E.length * 2, r = new Float32Array(m), s = new Float32Array(m), shut = new Uint8Array(m), [rel, abs] = await Promise.all([this.get('relative', 14, M), this.get('absolute', 14, M)]);
    if (!this.outer || now - this.outer.t > 14.5 * MIN) { const o = new Float32Array(m); try { match(this.net, await this.get('relative', 11, this.box), e => !inC(e) && E[e][2] < 5, o); this.outer = { t: now, r: o }; } catch { this.outer = null; } }
    if (this.outer) r.set(this.outer.r); const n = match(this.net, rel, inC, r, shut); match(this.net, abs, inC, s); if (n < 40) throw 0; for (let i = 0; i < m; i++) r[i] = Math.min(1, r[i]); this.live = { r, s, shut, n }; this.at = now; this.next = now + 6 * MIN;
    if (this.credit.text === '© TomTom') void fetch(`https://api.tomtom.com/map/2/copyrights/caption.json?key=${encodeURIComponent(this.key)}`).then(q => q.ok ? q.json() : null).then(j => { if (typeof j?.copyrightsCaption === 'string' && /tomtom/i.test(j.copyrightsCaption)) { this.credit.text = j.copyrightsCaption.slice(0, 60); this.onchange(); } }).catch(() => {});
  }
}
