import type { Live } from '../livetraffic'; import { arcTime, blend, buildArcs, finish, gather, HOURS, inherit, ITERS, K0, noMods, rhythm, runs, spread, typical, type Arcs, type Mods, type RawNet, type Runs } from './engine';
const dec = (s: string) => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new Uint16Array(u.buffer); };
/** Holds original and current volumes for 8 times of day x weekday/weekend and recomputes them in workers after each edit. */
export class Flow {
  seed: Uint16Array; ref: Float32Array[] = []; cur: Float32Array[] = []; arcs: Arcs; arcs0: Arcs; mods = noMods(); weekend = false; hour = 9; pending = 0; dirty = false; job = 0;
  private ws: Worker[] = []; private wait = new Map<number, (d: { y: Float64Array; lost: number } | null) => void>(); private id = 0; private going = new Set<number>(); private plan: { R: Runs; A: Arcs; grow: number } | null = null; private stale = new Set<number>(); onchange = () => {}; m0: number; /** share of trips with no route at all */ lost = 0; private before: Float32Array[] = []; private R0: Runs;
  v: Float32Array; v0: Float32Array; /** measured speeds in the real city, and the same laid over the player's streets */ live: Live | null = null; private lr: Float32Array | null = null; private ls: Float32Array | null = null;
  constructor(public net: RawNet, public cal: any) {
    this.seed = dec(cal.seed); const r = dec(cal.ref); this.m0 = net.edges.length * 2; const mm = (net.main ?? net.edges.length) * 2; this.arcs0 = buildArcs(net, this.mods, cal.speedFactor); const R = this.R0 = runs(net, this.arcs0); if (cal.runs !== R.m) throw new Error('traffic does not fit this map'); for (let k = 0; k < 16; k++) this.cur.push(this.ref[k] = typical(net, k, cal.trips, spread(R, r.subarray(k * R.m, k * R.m + R.m), mm)));
    this.before = this.ref; this.arcs = this.arcs0; /* the solver needs no names or shapes */ const bare: RawNet = { nodes: net.nodes, zones: net.zones, main: net.main, edges: net.edges.map(e => [e[0], e[1], e[2], e[3], e[4], e[5], e[6], e[7], '', []]) }; this.v = new Float32Array(this.m0); this.v0 = new Float32Array(this.m0);
    for (let i = 0; i < Math.max(2, Math.min(globalThis.innerWidth < 600 || globalThis.innerHeight < 600 ? 3 : 6, (navigator.hardwareConcurrency || 4) - 3)); i++) { const w = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' }); w.postMessage({ net: bare, sf: cal.speedFactor }); w.onmessage = e => { const f = this.wait.get(e.data.id); this.wait.delete(e.data.id); f?.(e.data); }; this.ws.push(w); }
    this.sample();
  }
  slots(): [number, number, number] { let i = HOURS.findIndex(h => h > this.hour); if (i < 0) i = 0; const a = (i + 7) % 8, ha = HOURS[a], hb = HOURS[i], span = (hb - ha + 24) % 24, t = ((this.hour - ha + 24) % 24) / span, o = this.weekend ? 8 : 0; return [a + o, i + o, t]; }
  sample() { const [a, b, t] = this.slots(); const mix = (S: Float32Array[], n: number) => { const o = new Float32Array(n), A = S[a], B = S[b]; for (let i = 0; i < n; i++) o[i] = (A[i] || 0) * (1 - t) + (B[i] || 0) * t; return o; }; this.v = mix(this.cur, this.arcs.m); this.v0 = mix(this.before, this.arcs.m); for (let i = 0; i < this.arcs.m; i++) if (!this.arcs.on[i]) this.v[i] = 0; }
  setHour(h: number) { this.hour = ((h % 24) + 24) % 24; this.sample(); if (this.stale.size) { this.pending = this.todo().length; this.work(); } }
  /** An answer, with typical traffic on the small streets now in view: those may have changed since the question was asked. */
  private fit(v: Float32Array, k: number) { const o = this.before[k].slice(), n = this.m0 + (this.mods.front ?? 0) * 2; o.set(v.subarray(0, n)); return o; }
  private start() { return this.ref.map((r, k) => inherit(this.arcs, this.mods, this.net.edges.length, r, rhythm(this.cal.trips, k))); }
  /** The view moved and other small streets came into use. Nothing about the traffic itself has changed. */
  swap(mods: Mods) { const was = this.before, cur = this.cur; this.mods = mods; this.arcs = buildArcs(this.net, mods, this.cal.speedFactor); this.before = this.start(); this.cur = cur.map((c, k) => c === was[k] ? this.before[k] : this.fit(c, k)); this.setLive(this.live); this.sample(); }
  update(mods: Mods, zones: Record<number, [number, number]>) {
    this.mods = mods; this.job++; for (const f of this.wait.values()) f(null); this.wait.clear(); this.going.clear(); this.arcs = buildArcs(this.net, mods, this.cal.speedFactor); this.dirty = !!(mods.closed.length || mods.front || Object.keys(mods.dir).length || Object.keys(mods.lanes).length || mods.bans.length || Object.keys(zones).length); this.lost = 0; this.before = this.start(); this.setLive(this.live);
    this.stale.clear(); this.cur = this.before.slice(); if (this.dirty) for (let k = 0; k < 16; k++) this.stale.add(k); this.pending = this.todo().length; this.sample(); this.onchange();
    if (!this.dirty) return; let H0 = 0, H1 = 0; const zs = this.net.zones.map((z, i) => { const q = zones[i]; H0 += z[2] + z[3]; const h = Math.max(0, z[2] + (q?.[0] ?? 0)), j = Math.max(0, z[3] + (q?.[1] ?? 0)); H1 += h + j; return [z[0], z[1], h, j, z[4]]; }); const A = this.arcs; this.plan = { A, R: runs({ ...this.net, zones: zs as RawNet['zones'] }, A), grow: H1 / H0 }; for (const w of this.ws) w.postMessage({ job: this.job, mods, zones: zs }); this.work();
  }
  /** Hours still to work out for today, the ones on screen first. The other kind of day waits until it comes. */
  private todo() { const [a, b] = this.slots(), o = this.weekend ? 8 : 0; return [...this.stale].filter(k => k >= o && k < o + 8).sort((x, y) => (x === a || x === b ? 0 : 1) - (y === a || y === b ? 0 : 1)); }
  private work() { for (const k of this.todo()) { if (this.going.size > 1) return; if (!this.going.has(k)) { this.going.add(k); void this.solve(k); } } }
  /** Work out one hour: every helper takes a share of the trips in each pass. A newer change stops it. */
  private async solve(k: number) {
    const job = this.job, { A, R, grow } = this.plan!, start = inherit(A, this.mods, this.net.edges.length, this.ref[k], rhythm(this.cal.trips, k)), v = gather(R, A, this.warm(k, A)), trips = this.cal.trips[k] * grow, nz = this.net.zones.length, W = this.ws.length;
    for (let it = 0; it < ITERS; it++) {
      const parts = await Promise.all(this.ws.map((w, i) => new Promise<{ y: Float64Array; lost: number } | null>(ok => { const id = ++this.id; this.wait.set(id, ok); w.postMessage({ id, job, k, v, trips, from: Math.floor(nz * i / W), to: Math.floor(nz * (i + 1) / W) }); }))); if (job !== this.job) return;
      const y = new Float64Array(R.m); let lost = 0; for (const p of parts) { lost += p!.lost; for (let i = 0; i < y.length; i++) y[i] += p!.y[i]; } blend(v, y, it, K0); const end = it === ITERS - 1;
      if (end || it % 6 === 3 && this.slots().includes(k)) { this.cur[k] = this.fit(finish(A, R, v, start, trips, lost).v, k); this.lost = lost / trips; if (end) { this.stale.delete(k); this.going.delete(k); this.pending = this.todo().length; } this.sample(); this.onchange(); }
    }
    this.work();
  }
  /** Where the solver starts: the same unrounded volumes the reference was made from, so an untouched city gives no difference. */
  private warm(k: number, A: Arcs) { const mm = (this.net.main ?? this.net.edges.length) * 2, R = this.R0; return inherit(A, this.mods, this.net.edges.length, typical(this.net, k, this.cal.trips, spread(R, this.seed.subarray(k * R.m, k * R.m + R.m), mm)), rhythm(this.cal.trips, k)); }
  ready() { const [a, b] = this.slots(); return !this.stale.has(a) && !this.stale.has(b); }
  refDay(k: number) { return this.before[k]; }
  dayReady() { const o = this.weekend ? 8 : 0; for (let k = o; k < o + 8; k++) if (this.stale.has(k)) return false; return true; }
  /** Speed ratio 0..1 (1 = free flow) for an arc. */
  private model(i: number, now: boolean) { const v = now ? this.v : this.v0, A = now || i >= this.m0 ? this.arcs : this.arcs0; return A.t0[i] / arcTime(A, i, v[i]); }
  setLive(l: Live | null) { this.live = l; const n0 = this.net.edges.length; this.lr = l && inherit(this.arcs, this.mods, n0, l.r); this.ls = l && inherit(this.arcs, this.mods, n0, l.s); }
  /** Is this arc's speed measured? */
  seen(i: number) { return !!this.lr && this.lr[i] > 0; }
  /** Where the street is measured, today's speed is the measured one, and the player's changes shift it by as much as the model says they would. */
  ratio(i: number, now = true) { const m = this.model(i, now), l = this.lr ? this.lr[i] : 0; return !(l > 0) ? m : !now || !this.dirty ? l : Math.max(.04, Math.min(1, l * m / this.model(i, false))); }
  /** Free-flow speed in km/h: worked back from the measured speed if there is one. On bus streets this is a bus's best speed, stops included. */
  free(i: number, now = true) { const s = this.ls ? this.ls[i] : 0, A = now || i >= this.m0 ? this.arcs : this.arcs0; return s > 0 && !this.live!.shut[i] ? s / this.lr![i] : A.len[i] / 1000 / (A.t0[i] / 60); }
  /** Average speed (km/h) and hours lost to congestion per hour, central area only. */
  core(now: boolean, W?: Float32Array) { const V = W || (now ? this.v : this.v0), A = now ? this.arcs : this.arcs0; let L = 0, T = 0, F = 0; for (let i = 0; i < A.mE; i++) { if (!(V[i] > 0) || !A.on[i]) continue; const e = i >> 1; if (e >= this.net.edges.length && A === this.arcs && this.mods.added[e - this.net.edges.length]?.out !== undefined) continue; if (e < this.net.edges.length && (!this.net.edges[e][6] || e >= (this.net.main ?? 1e9))) continue; const km = A.len[i] / 1000, f = W || this.live?.bus ? A.t0[i] / 60 : km / this.free(i, now); /* bus speeds include stops, so they set how slow a road is, not how fast cars go */ L += V[i] * km; T += V[i] * (W ? arcTime(A, i, V[i]) / 60 : f / this.ratio(i, now)); F += V[i] * f; } return { speed: L / T, lost: T - F }; }
  /** Vehicle-hours lost over a whole day in the central area, now vs original. */
  day() { const o = this.weekend ? 8 : 0; let a = 0, b = 0; for (let k = 0; k < 8; k++) { const span = ((HOURS[(k + 1) % 8] - HOURS[(k + 7) % 8]) + 24) % 24 / 2; a += this.core(true, this.cur[k + o]).lost * span; b += this.core(false, this.ref[k + o]).lost * span; } return { now: a, was: b }; }
}
