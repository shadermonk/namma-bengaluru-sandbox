// Namma Metro: the open lines with their real routes, raised tracks and stations, underground stretches, and trains.
import * as THREE from 'three';
import { Mesher, type Base, type P2, pts } from './geo'; import { inky } from './ink'; import { C, type World } from './world';
export interface Station { x: number; z: number; name: string; kn: string; up: boolean; lines: number[]; here: boolean }
type P3 = [number, number, number]; // x, z, height of the track
interface Line { name: string; col: string; p: P3[]; up: boolean[]; cum: number[]; len: number; stops: number[]; open: (p: number) => boolean }
interface Train { line: Line; s: number; dir: 1 | -1; wait: number; next: number }
const TOP = 10.5, CAR = 21, CARS = 6, SPEED = 17, GAP = 2600;
/** Trains run from about 5 am to 11 pm. */
export const running = (hour: number) => hour >= 5 && hour < 23;

/** Track heights: level on raised stretches, sloping where the track is at ground level or about to go under. */
export function profile(parts: [number, P2[]][]): { p: P3[]; up: boolean[] } {
  const p: P3[] = [], up: boolean[] = [];
  parts.forEach(([k, raw], n) => {
    const l: P2[] = [raw[0]]; for (let i = 1; i < raw.length; i++) { const a = raw[i - 1], b = raw[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.ceil(L / 14)); for (let q = 1; q <= m; q++) l.push([a[0] + (b[0] - a[0]) * q / m, a[1] + (b[1] - a[1]) * q / m]); }
    let len = 0; const at = l.map((q, i) => i ? len += Math.hypot(q[0] - l[i - 1][0], q[1] - l[i - 1][1]) : 0), prev = parts[n - 1]?.[0], next = parts[n + 1]?.[0], ramp = Math.min(260, len / 2);
    const y = (s: number) => { if (k === 0) return 0; const a = prev === undefined ? 1 : prev === 1 || k === 1 && prev === 2 ? 1 : 0, b = next === undefined ? 1 : next === 1 || k === 1 && next === 2 ? 1 : 0; if (k === 2) return TOP * (a + (b - a) * (len ? s / len : 0)); return TOP * Math.min(a ? 1 : Math.min(1, s / ramp), b ? 1 : Math.min(1, (len - s) / ramp)); };
    l.forEach((q, i) => { if (i === 0 && p.length) return; p.push([q[0], q[1], y(at[i])]); up.push(k !== 0); });
  });
  return { p, up };
}

export class Metro {
  lines: Line[]; stations: Station[]; trains: Train[] = []; group = new THREE.Group(); private meshes: THREE.InstancedMesh[] = []; private on = true;
  constructor(private w: World, base: Base) {
    const b = w.b, S = this.stations = base.stations.map(([x, z, name, kn, up, lines]) => ({ x: x / 10, z: z / 10, name, kn: kn || '', up: !!up, lines, here: x / 10 > b[0] + 40 && x / 10 < b[2] - 40 && z / 10 > b[1] + 40 && z / 10 < b[3] - 40 }));
    this.lines = base.metro.map((l, n) => { const { p, up } = profile(l.parts.map(([k, f]) => [k, pts(f)])); const cum = [0]; for (let i = 1; i < p.length; i++) cum.push(cum[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const len = cum[cum.length - 1];
      const stops = S.filter(s => s.lines.includes(n)).map(s => { let d = 1e9, at = 0; p.forEach((q, i) => { const e = Math.hypot(q[0] - s.x, q[1] - s.z); if (e < d) { d = e; at = cum[i]; } }); return at; }).sort((a, b) => a - b); return { name: l.name, col: l.col, p, up, cum, len, stops, open: i => up[i] }; });
    this.track(base.exits); this.beyond(); this.thick(); w.scene.add(this.group);
    for (const line of this.lines) { const n = Math.max(2, Math.round(line.len / GAP)); for (const dir of [1, -1] as const) for (let i = 0; i < n; i++) this.trains.push({ line, dir, s: (i + (dir > 0 ? .25 : .75)) / n * line.len, wait: 0, next: 0 }); }
    this.meshes = this.lines.map(l => { const car = new Mesher(); car.box(0, .3, 0, 20, 3.3, 2.8, 0, C('#e9e6ee')); car.box(0, 1.5, 0, 20.1, 1.1, 2.9, 0, C('#3a3145')); car.box(0, .7, 0, 20.12, .6, 2.92, 0, C(l.col)); car.box(0, 3.6, 0, 19, .3, 2.2, 0, C(l.col)); const m = new THREE.InstancedMesh(car.geo(), w.plain, this.trains.filter(t => t.line === l).length * CARS); m.frustumCulled = false; m.castShadow = true; m.count = 0; w.scene.add(m); return m; });
  }
  private inside(x: number, z: number) { const b = this.w.b; return x > b[0] && x < b[2] && z > b[1] && z < b[3]; }
  private track(exits: number[]) {
    const g = new Mesher(), st = new Mesher(), deck = C('#e4e1dc'), pier = C('#d3cfc9'), rail = C('#9a909f');
    for (const l of this.lines) {
      const col = C(l.col), pale = col.clone().lerp(C('#ffffff'), .25); let run: number[] = [];
      const flush = () => { // one stretch above ground inside the map
        if (run.length > 1) { const P = run.map(i => l.p[i]), line = P.map(q => [q[0], q[1]] as P2), y0 = l.cum[run[0]], hs = run.map(i => l.cum[i] - y0), Y = (s: number) => { let i = 1; while (i < hs.length - 1 && hs[i] < s) i++; const t = (s - hs[i - 1]) / (hs[i] - hs[i - 1] || 1); return P[i - 1][2] + (P[i][2] - P[i - 1][2]) * Math.max(0, Math.min(1, t)); };
          g.ribbon(line, 9.4, s => Y(s) + .3, deck); for (const o of [-2.2, 2.2]) g.ribbon(line, 1.6, s => Y(s) + .38, rail, o); let next = 6;
          for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!L) continue; const an = Math.atan2(b[1] - a[1], b[0] - a[0]), h = (a[2] + b[2]) / 2, mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2, sl = Math.atan2(b[2] - a[2], L), bar = (o: number, y: number, hh: number, ww: number, c: THREE.Color) => g.add(new THREE.BoxGeometry(L + .5, hh, ww), new THREE.Matrix4().makeRotationY(-an).multiply(new THREE.Matrix4().makeRotationZ(sl)).setPosition(mx - Math.sin(an) * o, y, mz + Math.cos(an) * o), c);
            bar(0, h - .45, 1.4, 9, deck); bar(-4.7, h + .75, .9, .3, pale); bar(4.7, h + .75, .9, .3, pale); if (hs[i] > next && h > 3) { next = hs[i] + 24; g.box(mx, 0, mz, 1.9, h - 1.1, 2.4, an, pier); g.box(mx, h - 2.1, mz, 2, 1, 6.4, an, pier); } } } run = []; };
      for (let i = 0; i < l.p.length; i++) { if (l.up[i] && this.inside(l.p[i][0], l.p[i][1])) run.push(i); else flush(); } flush();
      // underground: dashes on the surface above the tunnel
      let d = 0; for (let i = 1; i < l.p.length; i++) { const a = l.p[i - 1], b = l.p[i]; d += l.cum[i] - l.cum[i - 1]; if (l.up[i] || !this.inside(a[0], a[1]) || !this.inside(b[0], b[1]) || i % 2) continue; g.ribbon([[a[0], a[1]], [b[0], b[1]]], 3.2, .27, col); }
      void d;
    }
    for (const s of this.stations) {
      if (!s.here) continue; const l = this.lines[s.lines[0]], cols = s.lines.map(i => C(this.lines[i].col)), at = this.close(l, s.x, s.z), a = l.p[Math.max(0, at - 1)], b = l.p[Math.min(l.p.length - 1, at + 1)], an = Math.atan2(b[1] - a[1], b[0] - a[0]), [x, z] = l.p[at];
      if (s.up) { st.box(x, TOP - 1.6, z, 130, 1.6, 22, an, C('#cfc8c0')); for (const o of [-8.2, 8.2]) st.box(x - Math.sin(an) * o, TOP, z + Math.cos(an) * o, 128, 1.2, 5, an, C('#ece7e0')); st.add(new THREE.CylinderGeometry(11, 11, 124, 12, 1, true, 0, Math.PI), new THREE.Matrix4().makeRotationY(-an).multiply(new THREE.Matrix4().makeRotationZ(Math.PI / 2)).setPosition(x, TOP + 3.6, z), C('#e7e1ee')); for (const o of [-11, 11]) st.box(x - Math.sin(an) * o, TOP + 2.8, z + Math.cos(an) * o, 126, 1.1, .5, an, cols[0]); for (const t of [-46, -16, 16, 46]) for (const o of [-8, 8]) st.box(x + Math.cos(an) * t - Math.sin(an) * o, 0, z + Math.sin(an) * t + Math.cos(an) * o, 1.8, TOP - 1.6, 1.8, an, pier); for (const o of [-17, 17]) st.box(x + Math.cos(an) * 30 - Math.sin(an) * o, 0, z + Math.sin(an) * 30 + Math.cos(an) * o, 16, 7, 7, an, C('#f4f0f7')); }
      else cols.forEach((c, i) => { st.disc(s.x, s.z, 15 - i * 5, .29 + i * .02, c, 28); if (i === cols.length - 1) st.disc(s.x, s.z, 15 - i * 5 - 3.4, .33, C('#ffffff'), 28); });
    }
    // glass canopies over the stairs down
    for (let i = 0; i < exits.length; i += 2) { const x = exits[i] / 10, z = exits[i + 1] / 10; let s = this.stations[0], d = 1e9; for (const q of this.stations) { const e = Math.hypot(q.x - x, q.z - z); if (e < d) { d = e; s = q; } } if (s.up) continue; const an = Math.atan2(s.z - z, s.x - x), c = C(this.lines[s.lines[0]].col); st.box(x, 0, z, 8, 1.1, 4.4, an, C('#cfc8c0')); st.box(x, 1.1, z, 7.4, 2.3, 3.8, an, C('#b9d8e4')); st.box(x, 3.4, z, 9, .5, 5.2, an, c); }
    const add = (M: Mesher, m: THREE.Material) => { if (!M.count) return; const q = new THREE.Mesh(M.geo(), m); q.castShadow = q.receiveShadow = true; this.group.add(q); }; add(g, this.w.plain); add(st, inky(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide })));
  }
  /** The rest of each line, drawn on the paper around the map. */
  private beyond() { const g = new Mesher(), w = C('#ffffff'); this.lines.forEach((l, i) => g.ribbon(l.p.filter((_, k) => k % 6 === 0 || k === l.p.length - 1).map(q => [q[0], q[1]] as P2), 70, -29.2 + i * .15, C(l.col))); for (const s of this.stations) if (!s.here) { g.disc(s.x, s.z, 85, -28.4, C(this.lines[s.lines[0]].col), 20); g.disc(s.x, s.z, 52, -28.2, w, 20); } this.group.add(new THREE.Mesh(g.geo(), this.w.plain)); }
  private bold: [number, THREE.Mesh][] = [];
  /** From far away the tracks are too thin to see, so the lines are drawn thick like on a metro map. */
  private thick() { const b = this.w.b, near = (q: P3) => q[0] > b[0] - 40 && q[0] < b[2] + 40 && q[1] > b[1] - 40 && q[1] < b[3] + 40; for (const [from, w] of [[2400, 20], [4200, 36], [7500, 62]]) { const g = new Mesher(); this.lines.forEach((l, i) => { let r: P2[] = []; const put = () => { if (r.length > 1) g.ribbon(r, w, 34 + i, C(l.col)); r = []; }; l.p.forEach((q, k) => { if (!near(q)) put(); else if (k % 4 === 0 || !r.length || !near(l.p[k + 1] || [1e9, 0, 0])) r.push([q[0], q[1]]); }); put(); }); const m = new THREE.Mesh(g.geo(), this.w.plain); m.visible = false; this.group.add(m); this.bold.push([from, m]); } }
  zoom(vh: number) { this.bold.forEach(([from, m], i) => { m.visible = vh >= from && vh < (this.bold[i + 1]?.[0] ?? 1e9); }); }
  private close(l: Line, x: number, z: number) { let d = 1e9, k = 0; l.p.forEach((q, i) => { const e = Math.hypot(q[0] - x, q[1] - z); if (e < d) { d = e; k = i; } }); return k; }
  private pos(l: Line, s: number): [number, number, number, number, boolean] { let lo = 1, hi = l.cum.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (l.cum[m] < s) lo = m + 1; else hi = m; } const a = l.p[lo - 1], b = l.p[lo], L = l.cum[lo] - l.cum[lo - 1] || 1, t = Math.max(0, Math.min(1, (s - l.cum[lo - 1]) / L)); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, Math.atan2(b[1] - a[1], b[0] - a[0]), l.up[lo] && l.up[lo - 1]]; }
  /** Stop for the night, start in the morning. */
  hours(hour: number) { const on = running(hour); if (on === this.on) return; this.on = on; if (!on) for (const m of this.meshes) m.count = 0; }
  step(dt: number, seen = true) {
    if (!this.on) return; const n = this.meshes.map(() => 0), m = new THREE.Matrix4();
    for (const t of this.trains) {
      const l = t.line, k = this.lines.indexOf(l); if (t.wait > 0) t.wait -= dt; else { const from = t.s, to = t.s + dt * SPEED * t.dir, mid = CARS * CAR / 2; t.s = to; const stop = l.stops.find(q => { const c = q + t.dir * mid; return t.dir > 0 ? c > from && c <= to : c < from && c >= to; }); if (stop !== undefined) t.wait = 9; if (t.s > l.len || t.s < 0) { t.dir = -t.dir as 1 | -1; t.s = Math.max(0, Math.min(l.len, t.s)) + t.dir * CARS * CAR; t.wait = 14; } }
      if (!seen) continue; for (let i = 0; i < CARS; i++) { const s = t.s - t.dir * (i + .5) * CAR; if (s < 0 || s > l.len) continue; const [x, z, y, a, up] = this.pos(l, s); if (!up || y < 1 || !this.inside(x, z)) continue; const o = 2.2 * t.dir; m.makeRotationY(-a).setPosition(x + Math.sin(a) * o, y + .4, z - Math.cos(a) * o); /* keeps left, like the roads */ this.meshes[k].setMatrixAt(n[k]++, m); }
    }
    this.meshes.forEach((q, i) => { q.count = n[i]; q.instanceMatrix.needsUpdate = true; });
  }
  /** How far along line i a station is, in metres. */
  along(i: number, s: Station) { const l = this.lines[i]; return l.cum[this.close(l, s.x, s.z)]; }
  /** Station within r metres, if any. */
  station(x: number, z: number, r: number): Station | null { let b: Station | null = null, d = r; for (const s of this.stations) { const e = Math.hypot(s.x - x, s.z - z); if (e < d) { d = e; b = s; } } return b; }
  names(s: Station) { return s.lines.map(i => this.lines[i].name); }
}
