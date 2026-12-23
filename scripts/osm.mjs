// Reads an OpenStreetMap extract (.osm.pbf) and gives back the parts of it inside a box, in the same shape as an Overpass answer
// (`out body geom`). Nothing but Node is needed. The file is ODbL data from https://download.openstreetmap.fr/extracts/asia/india/.
import fs from 'fs'; import zlib from 'zlib';
const td = new TextDecoder();
class Rd { // protocol buffers, just enough of them
  constructor(u, p = 0, e = u.length) { this.u = u; this.p = p; this.e = e; }
  vi() { let r = 0, m = 1, b; do { if (this.p >= this.e) throw new Error('cut-off file'); b = this.u[this.p++]; r += (b & 127) * m; m *= 128; } while (b > 127); return r; }
  sub() { const n = this.vi(), p = this.p; if (p + n > this.e) throw new Error('cut-off file'); this.p += n; return new Rd(this.u, p, p + n); }
  str() { const s = this.sub(); return td.decode(s.u.subarray(s.p, s.e)); }
  skip(w) { if (w === 0) this.vi(); else if (w === 1) this.p += 8; else if (w === 2) this.sub(); else if (w === 5) this.p += 4; else throw new Error('bad field'); }
  each(f) { while (this.p < this.e) { const k = this.vi(), w = k & 7; if (!f(k >> 3, w)) this.skip(w); } }
  list(f) { const s = this.sub(), o = []; while (s.p < s.e) o.push(f(s)); return o; }
}
const U = s => s.vi(), Z = s => { const n = s.vi(); return n % 2 ? -(n + 1) / 2 : n / 2; };
const big = s => { let r = 0n, m = 0n, b; do { b = s.u[s.p++]; r |= BigInt(b & 127) << m; m += 7n; } while (b > 127); return Number(BigInt.asIntN(64, r)); }; // plain int64, may be negative
function* blobs(file) {
  const fd = fs.openSync(file, 'r'), n = fs.fstatSync(fd).size, get = (p, l) => { const b = Buffer.alloc(l); fs.readSync(fd, b, 0, l, p); return b; };
  for (let p = 0; p < n;) { const hl = get(p, 4).readUInt32BE(0); if (hl > 65536) throw new Error('bad header'); let type = '', size = 0; const h = new Rd(get(p + 4, hl)); h.each((k, w) => k === 1 ? (type = h.str(), 1) : k === 3 ? (size = h.vi(), 1) : 0); if (size > 33554432) throw new Error('bad block'); const b = new Rd(get(p + 4 + hl, size)); let d = null; b.each((k, w) => { if (k === 1 && w === 2) { const s = b.sub(); d = s.u.subarray(s.p, s.e); return 1; } if (k === 3) { const s = b.sub(); d = zlib.inflateSync(s.u.subarray(s.p, s.e), { maxOutputLength: 67108864 }); return 1; } return 0; }); if (type === 'OSMData') yield d; p += 4 + hl + size; }
  fs.closeSync(fd);
}
/** Walks every object once. f gets ('n', id, lat, lon, tags) · ('w', id, refs, tags) · ('r', id, members, tags). */
function walk(file, f) {
  for (const d of blobs(file)) {
    let S = [], g = 100, la0 = 0, lo0 = 0; const groups = [], B = new Rd(d); B.each((k, w) => { if (k === 1) { const t = B.sub(); t.each(q => q === 1 ? (S.push(t.str()), 1) : 0); return 1; } if (k === 2) { groups.push(B.sub()); return 1; } if (k === 17) { g = B.vi(); return 1; } if (k === 19) { la0 = big(B); return 1; } if (k === 20) { lo0 = big(B); return 1; } return 0; });
    const tags = (K, V) => { const o = {}; K.forEach((k, i) => { o[S[k]] = S[V[i]]; }); return o; };
    for (const G of groups) G.each((k, w) => {
      if (k === 2) { const D = G.sub(); let I = [], A = [], O = [], T = []; D.each(q => q === 1 ? (I = D.list(Z), 1) : q === 8 ? (A = D.list(Z), 1) : q === 9 ? (O = D.list(Z), 1) : q === 10 ? (T = D.list(U), 1) : 0); let id = 0, la = 0, lo = 0, t = 0; for (let i = 0; i < I.length; i++) { id += I[i]; la += A[i]; lo += O[i]; let o = null; if (T.length) { while (T[t]) { (o ||= {})[S[T[t]]] = S[T[t + 1]]; t += 2; } t++; } f('n', id, (la0 + g * la) / 1e9, (lo0 + g * lo) / 1e9, o); } return 1; }
      if (k === 3 || k === 4) { const W = G.sub(); let id = 0, K = [], V = [], R = [], M = [], Y = []; W.each(q => q === 1 ? (id = W.vi(), 1) : q === 2 ? (K = W.list(U), 1) : q === 3 ? (V = W.list(U), 1) : q === 8 && (k === 3 ? (R = W.list(Z), 1) : (M = W.list(U), 1)) ? 1 : k === 4 && q === 9 ? (R = W.list(Z), 1) : k === 4 && q === 10 ? (Y = W.list(U), 1) : 0); let r = 0; R = R.map(x => r += x); f(k === 3 ? 'w' : 'r', id, k === 3 ? R : R.map((x, i) => ({ type: ['node', 'way', 'relation'][Y[i]], ref: x, role: S[M[i]] })), tags(K, V)); return 1; }
      return 0; });
  }
}
/** Everything in the box that `want(kind, tags)` asks for, with coordinates filled in. Ways that only relations need are looked up too. */
export function extract(file, [S, W, N, E], want) {
  const m = .02, out = []; let cap = 1 << 22, n = 0, ids = new Float64Array(cap), la = new Float64Array(cap), lo = new Float64Array(cap), last = -1, sorted = true;
  const ways = [], rels = [], all = new Map(), need = new Set();
  walk(file, (k, id, a, b, c) => {
    if (k === 'n') { if (a < S - m || a > N + m || b < W - m || b > E + m) return; if (id < last) sorted = false; last = id; if (n === cap) { cap *= 2; const g = o => { const q = new Float64Array(cap); q.set(o); return q; }; ids = g(ids); la = g(la); lo = g(lo); } ids[n] = id; la[n] = a; lo[n++] = b; if (c && want('node', c) && a >= S && a <= N && b >= W && b <= E) out.push({ type: 'node', id, lat: a, lon: b, tags: c }); }
    else if (k === 'w') { all.set(id, Float64Array.from(a)); if (want('way', b)) ways.push([id, a, b]); } else if (want('relation', b)) { rels.push([id, a, b]); }
  });
  if (!sorted) throw new Error('nodes are not in order');
  const at = id => { let l = 0, h = n - 1; while (l <= h) { const q = (l + h) >> 1; if (ids[q] < id) l = q + 1; else if (ids[q] > id) h = q - 1; else return { lat: la[q], lon: lo[q] }; } return null; }, geo = r => Array.from(r, at), inside = g => g.some(p => p && p.lat >= S && p.lat <= N && p.lon >= W && p.lon <= E);
  for (const [id, r, tags] of ways) { const g = geo(r); if (inside(g)) out.push({ type: 'way', id, nodes: Array.from(r), geometry: g, tags }); }
  for (const [id, M, tags] of rels) { const members = M.map(q => q.type === 'way' && all.has(q.ref) ? { ...q, geometry: geo(all.get(q.ref)) } : q); if (members.some(q => q.geometry && inside(q.geometry))) out.push({ type: 'relation', id, members, tags }); }
  return out;
}
/** What the map builders ask for, by kind. */
export const WANT = {
  exits: (k, t) => k === 'node' && t.railway === 'subway_entrance',
  roads: (k, t) => k === 'way' && !!t.highway,
  land: (k, t) => k === 'node' ? t.natural === 'tree' || t.amenity === 'place_of_worship' : !!(t.leisure || t.natural || t.landuse || t.amenity),
  buildings: (k, t) => k === 'way' && !!(t.building || t['building:part']) || k === 'relation' && !!t.building || k !== 'node' && /^(terminal|hangar)$/.test(t.aeroway || ''),
  aero: (k, t) => k !== 'node' && (/^(aerodrome|runway|taxiway|taxilane|apron|helipad)$/.test(t.aeroway || '') || t.military === 'airfield'),
  places: (k, t) => !!t.name && (k === 'node' && /^(suburb|neighbourhood|quarter|locality|square|village|town|hamlet)$/.test(t.place || '') || !!t.tourism || !!t.historic || /^(government|diplomatic|it|company)$/.test(t.office || '') || /^(place_of_worship|college|university|school|hospital|theatre|cinema|library|police|courthouse|townhall|marketplace|bus_station|arts_centre|post_office|fire_station)$/.test(t.amenity || '') || /^(mall|department_store|supermarket)$/.test(t.shop || '') || t.railway === 'station' && t.station !== 'subway' || t.aeroway === 'aerodrome' || k !== 'node' && !!(t.landuse || t.leisure || t.natural === 'water' || t.natural === 'wood')) };
/** Every kind at once, in one pass over the file. */
export function extractAll(file, box) { const all = extract(file, box, (k, t) => Object.values(WANT).some(f => f(k, t))), o = {}; for (const k in WANT) o[k] = all.filter(e => WANT[k](e.type, e.tags)); return o; }
