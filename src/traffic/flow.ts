import type { Live } from '../livetraffic'; import { arcTime, buildArcs, HOURS, inherit, noMods, typical, type Arcs, type Mods, type RawNet } from './engine';
const dec = (s: string) => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new Uint16Array(u.buffer); };
/** Holds original and current volumes for 8 times of day x weekday/weekend and recomputes them in workers after each edit. */
export class Flow {
  seed: Uint16Array; ref: Float32Array[] = []; cur: Float32Array[] = []; arcs: Arcs; arcs0: Arcs; mods = noMods(); weekend = false; hour = 9; pending = 0; dirty = false; job = 0;
  private ws: Worker[] = []; private busy: boolean[] = []; private queue: number[] = []; private zones = {}; private stale = new Set<number>(); onchange = () => {}; m0: number; /** share of trips with no route at all */ lost = 0; private before: Float32Array[] = [];
  v: Float32Array; v0: Float32Array; /** measured speeds in the real city, and the same laid over the player's streets */ live: Live | null = null; private lr: Float32Array | null = null; private ls: Float32Array | null = null;
  constructor(public net: RawNet, public cal: any) {
    this.seed = dec(cal.seed); const r = dec(cal.ref); this.m0 = net.edges.length * 2; const mm = (net.main ?? net.edges.length) * 2; for (let k = 0; k < 16; k++) this.cur.push(this.ref[k] = typical(net, k, cal.trips, r.subarray(k * mm, k * mm + mm)));
    this.before = this.ref; this.arcs = this.arcs0 = buildArcs(net, this.mods, cal.speedFactor); this.v = new Float32Array(this.m0); this.v0 = new Float32Array(this.m0);
    for (let i = 0; i < Math.max(2, Math.min(4, (navigator.hardwareConcurrency || 4) - 2)); i++) { const w = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' }); w.postMessage({ init: 1, net, seed: this.seed, cal: { speedFactor: cal.speedFactor, trips: cal.trips } }); w.onmessage = e => { if (e.data.part) { if (e.data.job === this.job) { this.cur[e.data.k] = e.data.v; this.lost = e.data.lost; this.sample(); this.onchange(); } return; } this.busy[i] = false; if (e.data.job === this.job) { this.cur[e.data.k] = e.data.v; this.lost = e.data.lost; this.stale.delete(e.data.k); this.pending = this.stale.size; this.sample(); this.onchange(); } this.pump(); }; this.ws.push(w); this.busy.push(false); }
    this.sample();
  }
  slots(): [number, number, number] { let i = HOURS.findIndex(h => h > this.hour); if (i < 0) i = 0; const a = (i + 7) % 8, ha = HOURS[a], hb = HOURS[i], span = (hb - ha + 24) % 24, t = ((this.hour - ha + 24) % 24) / span, o = this.weekend ? 8 : 0; return [a + o, i + o, t]; }
  sample() { const [a, b, t] = this.slots(); const mix = (S: Float32Array[], n: number) => { const o = new Float32Array(n), A = S[a], B = S[b]; for (let i = 0; i < n; i++) o[i] = (A[i] || 0) * (1 - t) + (B[i] || 0) * t; return o; }; this.v = mix(this.cur, this.arcs.m); this.v0 = mix(this.before, this.arcs.m); for (let i = 0; i < this.arcs.m; i++) if (!this.arcs.on[i]) this.v[i] = 0; }
  setHour(h: number) { this.hour = ((h % 24) + 24) % 24; this.sample(); if (this.stale.size) this.order(); }
  update(mods: Mods, zones: Record<number, [number, number]>) {
    this.mods = mods; this.zones = zones; this.job++; this.arcs = buildArcs(this.net, mods, this.cal.speedFactor); this.dirty = !!(mods.closed.length || mods.added.length || Object.keys(mods.dir).length || Object.keys(mods.lanes).length || mods.bans.length || Object.keys(zones).length); this.lost = 0; this.before = this.ref.map(r => inherit(this.arcs, mods, this.net.edges.length, r)); this.setLive(this.live);
    this.stale.clear(); this.cur = this.before.slice(); if (this.dirty) for (let k = 0; k < 16; k++) this.stale.add(k); this.pending = this.stale.size; this.sample(); this.order(); this.pump(); this.onchange();
  }
  private order() { const [a, b] = this.slots(), o = this.weekend ? 8 : 0, day = (k: number) => k >= o && k < o + 8 ? 1 : 2; this.queue = [...this.stale].sort((x, y) => (x === a || x === b ? 0 : day(x)) - (y === a || y === b ? 0 : day(y))); }
  private pump() { const [a, b] = this.slots(); for (let i = 0; i < this.ws.length; i++) if (!this.busy[i] && this.queue.length) { this.busy[i] = true; const k = this.queue.shift()!; this.ws[i].postMessage({ job: this.job, k, soon: k === a || k === b, mods: this.mods, zones: this.zones }); } }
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
  core(now: boolean, W?: Float32Array) { const V = W || (now ? this.v : this.v0), A = now ? this.arcs : this.arcs0; let L = 0, T = 0, F = 0; for (let i = 0; i < A.mE; i++) { if (!(V[i] > 0) || !A.on[i]) continue; const e = i >> 1; if (e < this.net.edges.length && (!this.net.edges[e][6] || e >= (this.net.main ?? 1e9))) continue; const km = A.len[i] / 1000, f = W || this.live?.bus ? A.t0[i] / 60 : km / this.free(i, now); /* bus speeds include stops, so they set how slow a road is, not how fast cars go */ L += V[i] * km; T += V[i] * (W ? arcTime(A, i, V[i]) / 60 : f / this.ratio(i, now)); F += V[i] * f; } return { speed: L / T, lost: T - F }; }
  /** Vehicle-hours lost over a whole day in the central area, now vs original. */
  day() { const o = this.weekend ? 8 : 0; let a = 0, b = 0; for (let k = 0; k < 8; k++) { const span = ((HOURS[(k + 1) % 8] - HOURS[(k + 7) % 8]) + 24) % 24 / 2; a += this.core(true, this.cur[k + o]).lost * span; b += this.core(false, this.ref[k + o]).lost * span; } return { now: a, was: b }; }
}
