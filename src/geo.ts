import * as THREE from 'three';
export type P2 = [number, number];
/** [id, kind, height dm, min dm, heritage, name, outer dm, holes dm] */
export type RawB = [string, number, number, number, number, string | 0, number[], number[][]];
/** The part of the map that is always loaded: ground, parks, metro and the list of tiles. Decimetres, x = east, z = south. */
export interface Base { v: number; origin: number[]; bounds: number[]; /** tile size */ size: number; /** column, row, buildings, bytes, number of its first small street, how many of them */ tiles: [number, number, number, number, number, number][]; areas: [string, number[], number[][], string | 0][]; /** name of this map, and its runways and taxiways; maps before the airport one have neither */ map?: string; air?: RawStrip[]; metro: RawLine[]; stations: RawStation[]; exits: number[]; buildings: number }
/** 0 runway or 1 taxiway, width, name painted on it, points along the middle */
export type RawStrip = [number, number, string | 0, number[]];
/** Pieces of track in running order: 1 raised, 0 underground, 2 at ground level. */
export interface RawLine { name: string; col: string; parts: [number, number[]][] }
/** x, z, name, Kannada name, raised?, lines that stop here */
export type RawStation = [number, number, string, string | 0, number, number[]];
/** A 2 km square. Positions are relative to the tile corner, then each to the point before. */
export interface RawTile { b: [string, number, number, number, number, string | 0, number[], number[][]?][]; r: [number, number, number, number, number[]][]; t: number[]; f?: Record<string, unknown>; /** small streets outside the inner city */ s?: RawSmall[]; /** smaller named grounds, in map positions */ p?: unknown[] }
/** junctions (below 0: one that only small streets meet at), class, lanes, one-way, metres, flags, name, points */
export type RawSmall = [number, number, number, number, number, number, number, string | 0, number[]];

export const pts = (f: number[]): P2[] => { const o: P2[] = []; for (let i = 0; i < f.length; i += 2) o.push([f[i] / 10, f[i + 1] / 10]); return o; };
export const area = (r: P2[]) => { let a = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) a += r[j][0] * r[i][1] - r[i][0] * r[j][1]; return a / 2; };
export const centroid = (r: P2[]): P2 => { let x = 0, z = 0; for (const p of r) { x += p[0]; z += p[1]; } return [x / r.length, z / r.length]; };
export const inRing = (r: P2[], x: number, z: number) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const a = r[i], b = r[j]; if ((a[1] > z) !== (b[1] > z) && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
export const segDist = (x: number, z: number, a: P2, b: P2) => { const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(x - a[0] - t * dx, z - a[1] - t * dz); };
export const rng = (s: number) => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
export const hash = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };

export function obb(r: P2[]) { // smallest box aligned to one of the edges
  let best = { a: Infinity, cx: 0, cz: 0, w: 0, d: 0, ang: 0 };
  for (let i = 0; i < r.length; i++) { const p = r[i], q = r[(i + 1) % r.length], g = Math.atan2(q[1] - p[1], q[0] - p[0]), c = Math.cos(g), s = Math.sin(g); let a = 1e9, b = -1e9, e = 1e9, f = -1e9;
    for (const [x, z] of r) { const u = x * c + z * s, v = -x * s + z * c; a = Math.min(a, u); b = Math.max(b, u); e = Math.min(e, v); f = Math.max(f, v); }
    const A = (b - a) * (f - e); if (A < best.a) { const u = (a + b) / 2, v = (e + f) / 2; best = { a: A, cx: u * c - v * s, cz: u * s + v * c, w: b - a, d: f - e, ang: g }; } }
  if (best.d > best.w) { [best.w, best.d] = [best.d, best.w]; best.ang += Math.PI / 2; } return best;
}
export function clipRing(r: P2[], b: number[]): P2[] {
  const side = (p: P2, k: number) => k === 0 ? p[0] - b[0] : k === 1 ? p[1] - b[1] : k === 2 ? b[2] - p[0] : b[3] - p[1];
  for (let k = 0; k < 4 && r.length; k++) { const o: P2[] = []; for (let i = 0; i < r.length; i++) { const p = r[i], q = r[(i + 1) % r.length], a = side(p, k), c = side(q, k); if (a >= 0) o.push(p); if ((a >= 0) !== (c >= 0)) { const t = a / (a - c); o.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } } r = o; } return r;
}
export function clipLine(l: P2[], b: number[]): P2[][] {
  const out: P2[][] = []; let cur: P2[] = []; const ins = (p: P2) => p[0] >= b[0] && p[0] <= b[2] && p[1] >= b[1] && p[1] <= b[3];
  for (let i = 1; i < l.length; i++) { const p = l[i - 1], q = l[i], dx = q[0] - p[0], dz = q[1] - p[1]; let t0 = 0, t1 = 1, ok = true;
    for (const [d, e] of [[-dx, p[0] - b[0]], [dx, b[2] - p[0]], [-dz, p[1] - b[1]], [dz, b[3] - p[1]]]) { if (!d) { if (e < 0) ok = false; } else { const t = e / d; if (d < 0) t0 = Math.max(t0, t); else t1 = Math.min(t1, t); } }
    if (!ok || t0 >= t1) { if (cur.length > 1) out.push(cur); cur = []; continue; }
    const at = (t: number): P2 => [p[0] + dx * t, p[1] + dz * t]; if (!cur.length) cur.push(at(t0)); cur.push(at(t1)); if (!ins(q)) { out.push(cur); cur = []; } }
  if (cur.length > 1) out.push(cur); return out;
}
export const lineLen = (l: P2[]) => { let s = 0; for (let i = 1; i < l.length; i++) s += Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]); return s; };

/** Growable mesh buffers with colour and a 4-float extra attribute used by the facade and road shaders. */
export class Mesher {
  p: number[] = []; n: number[] = []; c: number[] = []; x: number[] = []; i: number[] = [];
  get count() { return this.p.length / 3; }
  v(x: number, y: number, z: number, nx: number, ny: number, nz: number, c: THREE.Color, a = 0, b = 0, d = 0, e = 0) { this.p.push(x, y, z); this.n.push(nx, ny, nz); this.c.push(c.r, c.g, c.b); this.x.push(a, b, d, e); return this.count - 1; }
  /** Ribbon along a line. off = sideways shift (+ = right of travel), extra = [lanes, oneway]. */
  ribbon(l: P2[], w: number, y: number | ((s: number) => number), c: THREE.Color, off = 0, ex: [number, number] = [0, 0]) {
    const h = w / 2; let s = 0; const st = this.count; const Y = typeof y === 'number' ? () => y : y;
    for (let i = 0; i < l.length; i++) { const p = l[i], a = l[Math.max(0, i - 1)], b = l[Math.min(l.length - 1, i + 1)]; if (i) s += Math.hypot(p[0] - a[0], p[1] - a[1]);
      let d1x = p[0] - a[0], d1z = p[1] - a[1], d2x = b[0] - p[0], d2z = b[1] - p[1]; const m1 = Math.hypot(d1x, d1z), m2 = Math.hypot(d2x, d2z); if (m1) { d1x /= m1; d1z /= m1; } if (m2) { d2x /= m2; d2z /= m2; } if (!m1) { d1x = d2x; d1z = d2z; } if (!m2) { d2x = d1x; d2z = d1z; }
      let nx = -(d1z + d2z), nz = d1x + d2x; const nl = Math.hypot(nx, nz) || 1; nx /= nl; nz /= nl; const k = 1 / Math.max(0.45, nx * -d1z + nz * d1x);
      this.v(p[0] + nx * (off - h) * k, Y(s), p[1] + nz * (off - h) * k, 0, 1, 0, c, -h, s, ex[0], ex[1]); this.v(p[0] + nx * (off + h) * k, Y(s), p[1] + nz * (off + h) * k, 0, 1, 0, c, h, s, ex[0], ex[1]);
      if (i) { const q = st + i * 2; this.i.push(q - 2, q - 1, q, q - 1, q + 1, q); } }
  }
  disc(x: number, z: number, r: number, y: number, c: THREE.Color, k = 12) { const o = this.v(x, y, z, 0, 1, 0, c); for (let i = 0; i <= k; i++) { const a = i / k * Math.PI * 2; this.v(x + Math.cos(a) * r, y, z + Math.sin(a) * r, 0, 1, 0, c); if (i) this.i.push(o, o + i + 1, o + i); } }
  poly(o: P2[], holes: P2[][], y: number, c: THREE.Color) {
    if (o.length < 3) return; if (area(o) > 0) o = o.slice().reverse(); const H = holes.map(h => area(h) < 0 ? h.slice().reverse() : h);
    const V = (r: P2[]) => r.map(p => new THREE.Vector2(p[0], p[1])); const t = THREE.ShapeUtils.triangulateShape(V(o), H.map(V)); const st = this.count; for (const r of [o, ...H]) for (const p of r) this.v(p[0], y, p[1], 0, 1, 0, c);
    for (const f of t) { const [a, b, d] = f.map(k => k + st); const P = this.p; const s = (P[b * 3] - P[a * 3]) * (P[d * 3 + 2] - P[a * 3 + 2]) - (P[b * 3 + 2] - P[a * 3 + 2]) * (P[d * 3] - P[a * 3]); if (s < 0) this.i.push(a, b, d); else this.i.push(a, d, b); }
  }
  add(g: THREE.BufferGeometry, m: THREE.Matrix4, c: THREE.Color) { const q = g.index ? g.toNonIndexed() : g; q.computeVertexNormals(); const P = q.getAttribute('position'), v = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), d = new THREE.Vector3(), n = new THREE.Vector3();
    for (let i = 0; i < P.count; i += 3) { a.fromBufferAttribute(P, i).applyMatrix4(m); b.fromBufferAttribute(P, i + 1).applyMatrix4(m); d.fromBufferAttribute(P, i + 2).applyMatrix4(m); n.copy(b).sub(a).cross(v.copy(d).sub(a)).normalize(); for (const w of [a, b, d]) this.i.push(this.v(w.x, w.y, w.z, n.x, n.y, n.z, c, 0, -1)); } }
  box(x: number, y: number, z: number, w: number, h: number, d: number, ang: number, c: THREE.Color) { this.add(new THREE.BoxGeometry(w, h, d), new THREE.Matrix4().makeRotationY(-ang).setPosition(x, y + h / 2, z), c); }
  geo() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(Int8Array.from(this.n, v => Math.round(v * 127)), 3, true)); g.setAttribute('color', new THREE.BufferAttribute(Uint8Array.from(this.c, v => Math.round(v * 255)), 3, true)); g.setAttribute('ex', new THREE.Float32BufferAttribute(this.x, 4)); g.setIndex(this.i); g.computeBoundingSphere(); return g; }
}
