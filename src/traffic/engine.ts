// Traffic model: gravity-model trips between zones, congestion-dependent routes (BPR delay + averaged assignment).
// Runs in a worker in the game and in Node for calibration and tests.
export type RawEdge = [number, number, number, number, number, number, number, number, string, number[]]; // a,b,class,lanes,oneway,len m,core,flags,name,pts
export interface RawNet { nodes: number[]; edges: RawEdge[]; zones: [number, number, number, number, number[]][]; /** streets from this number on are small ones that carry typical traffic instead of modelled trips */ main?: number;}
/** The network as stored: names in a list, and each street's points as steps from its first junction. */
export function openNet(d: any): RawNet { if (!d.names) return d; const N: number[] = d.nodes, T: string[] = d.names; return { nodes: N, zones: d.zones, main: d.main, edges: d.edges.map(([a, b, c, l, o, L, k, f, n, g]: any[]) => { let x = N[2 * a], z = N[2 * a + 1]; const p = [x, z]; for (let i = 0; i < g.length; i += 2) p.push(x += g[i], z += g[i + 1]); return [a, b, c, l, o, L, k, f, T[n], p]; }) }; }
/** Numbers for small streets kept in the map's tiles start here; players' own roads are numbered below it. */
export const OUT = 1e6;
export interface NewEdge { a: number; b: number; cls: number; lanes: number; ow: number; len: number; /** original street this is a piece of, or -1 */ base?: number; /** flyover or underpass: no junctions on the way */ fast?: boolean; /** number of the small outer street this is, or is a piece of */ out?: number }
export interface Mods { closed: number[]; dir: Record<number, number>; lanes: Record<number, number>; added: NewEdge[]; extraNodes: number; /** [junction, incoming arc, outgoing arc] */ bans: [number, number, number][]; /** junctions with no right turns left: fewer signal phases */ boost: number[]; /** small streets near a change, which then carry modelled trips too */ wake?: number[]; /** how many of `added` are there because of changes; the rest are small streets that come and go with the view */ front?: number }
export const noMods = (): Mods => ({ closed: [], dir: {}, lanes: {}, added: [], extraNodes: 0, bans: [], boost: [] });

export const HOURS = [3, 7, 9, 12, 15, 18, 20, 23];
const SPEED = [65, 45, 34, 30, 26, 20, 13];           // free-flow km/h by road class, before calibration
const CAP = [1900, 1500, 1100, 950, 750, 450, 220];   // vehicle units per lane per hour
const ALPHA = 1.2, BETA = 3, XMAX = 3;
const BOOST = 1.15; // estimate: capacity gained on approaches when right turns are banned

export interface Arcs { n: number; m: number; /** arcs that are real streets; the rest are links inside junctions with turn bans */ mE: number; from: Int32Array; to: Int32Array; nfrom: Int32Array; nto: Int32Array; t0: Float64Array; cap: Float64Array; len: Float64Array; on: Uint8Array; /** arcs that modelled trips may use */ go: Uint8Array; head: Int32Array; next: Int32Array; sink: Map<number, number>; banned: Set<string> }

/** Arc 2e runs a->b, arc 2e+1 runs b->a. `dir`: 0 two-way, 1 a->b only, -1 b->a only. */
export function buildArcs(net: RawNet, mods: Mods, speedFactor = 1): Arcs {
  const n0 = net.edges.length, E = n0 + mods.added.length, mE = E * 2; let n = net.nodes.length / 2 + mods.extraNodes;
  const from: number[] = [], to: number[] = [], t0: number[] = [], cap: number[] = [], len: number[] = [], on: number[] = [], closed = new Set(mods.closed), boost = new Set(mods.boost), main = net.main ?? n0, wake = new Set(mods.wake), go: number[] = [];
  for (let e = 0; e < E; e++) {
    const r = net.edges[e], x = e >= n0 ? mods.added[e - n0] : null;
    const a = x ? x.a : r[0], b = x ? x.b : r[1], c = x ? x.cls : r[2], L = Math.max(5, x ? x.len : r[5]);
    const lanes = x ? x.lanes : mods.lanes[e] ?? r[3], dir = x ? x.ow : mods.dir[e] ?? r[4];
    const per = dir === 0 ? Math.max(0.5, lanes / 2) : lanes, sp = SPEED[c] * speedFactor;
    for (let d = 0; d < 2; d++) { const end = d ? a : b; from.push(d ? b : a); to.push(end); len.push(L); t0.push(L / 1000 / sp * 60); cap.push(CAP[c] * per * (boost.has(end) ? BOOST : 1)); on.push(!closed.has(e) && (dir === 0 || (dir === 1 ? d === 0 : d === 1)) ? 1 : 0); go.push(on[on.length - 1] && (e < main || x && (x.out !== undefined ? wake.has(x.out) : x.base === undefined || x.base < main || wake.has(x.base)) || !x && wake.has(e)) ? 1 : 0); }
  }
  const nfrom = Int32Array.from(from), nto = Int32Array.from(to), sink = new Map<number, number>(), banned = new Set(mods.bans.map(b => b[1] + '>' + b[2]));
  // a junction with banned turns is opened up into one point per arriving and leaving lane group, linked only where turning is allowed
  for (const j of new Set(mods.bans.map(b => b[0]))) {
    const inn: [number, number][] = [], out: [number, number][] = []; for (let i = 0; i < mE; i++) { if (!on[i]) continue; if (nto[i] === j) inn.push([i, n++]); if (nfrom[i] === j) out.push([i, n++]); }
    const end = n++; sink.set(j, end); const link = (a: number, b: number) => { from.push(a); to.push(b); t0.push(1e-4); cap.push(1e9); len.push(0); on.push(1); go.push(1); };
    for (const [i, p] of inn) { to[i] = p; link(p, end); for (const [o, q] of out) if (o !== (i ^ 1) && !banned.has(i + '>' + o)) link(p, q); }
    for (const [o, q] of out) { from[o] = q; link(j, q); }
  }
  const m = from.length, A: Arcs = { n, m, mE, from: Int32Array.from(from), to: Int32Array.from(to), nfrom, nto, t0: Float64Array.from(t0), cap: Float64Array.from(cap), len: Float64Array.from(len), on: Uint8Array.from(on), go: Uint8Array.from(go), head: new Int32Array(n + 1), next: new Int32Array(m), sink, banned };
  const cnt = A.head; for (let i = 0; i < m; i++) if (A.go[i]) cnt[A.from[i] + 1]++;
  for (let i = 0; i < n; i++) cnt[i + 1] += cnt[i];
  const p = cnt.slice(); for (let i = 0; i < m; i++) if (A.go[i]) A.next[p[A.from[i]]++] = i;
  return A;
}

export const delay = (x: number) => 1 + ALPHA * Math.pow(Math.min(XMAX, x), BETA);
export function arcTime(A: Arcs, i: number, v: number) { return A.t0[i] * delay(v / A.cap[i]); }

/** Home->work gravity matrix; row sums follow homes, total = 1. */
export function gravity(net: RawNet): Float64Array {
  const Z = net.zones, n = Z.length, M = new Float64Array(n * n); let H = 0; for (const z of Z) H += z[2];
  for (let i = 0; i < n; i++) {
    let s = 0; for (let j = 0; j < n; j++) { if (i === j) continue; const d = Math.hypot(Z[i][0] - Z[j][0], Z[i][1] - Z[j][1]) / 1e4; s += M[i * n + j] = Z[j][3] * Math.exp(-0.13 * d) * (d < 0.8 ? 0.15 : 1); }
    for (let j = 0; j < n; j++) M[i * n + j] *= Z[i][2] / H / s;
  }
  return M;
}
const TOWORK = [0.5, 0.75, 0.85, 0.5, 0.45, 0.17, 0.25, 0.4];
export function demand(G: Float64Array, slot: number, weekend: boolean): Float64Array {
  const n = Math.sqrt(G.length), w = weekend ? 0.5 : TOWORK[slot], D = new Float64Array(n * n);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) D[i * n + j] = w * G[i * n + j] + (1 - w) * G[j * n + i];
  return D;
}

/** The same network with every unbroken run of road as one arc. Main streets are cut wherever a small lane joins, which means nothing to
 *  through traffic, so the solver works on far fewer arcs and gives the same answer. `of` says which run each arc belongs to, or -1. */
export interface Runs { n: number; m: number; from: Int32Array; to: Int32Array; t0: Float64Array; cap: Float64Array; head: Int32Array; next: Int32Array; of: Int32Array; at: Int32Array }
export function runs(net: RawNet, A: Arcs): Runs {
  const { n, m } = A, keep = new Uint8Array(n), after = new Int32Array(m).fill(-1), first = new Uint8Array(m).fill(1), nin = new Int32Array(n), i1 = new Int32Array(n), i2 = new Int32Array(n);
  for (const z of net.zones) for (const p of z[4]) { keep[p] = 1; keep[A.sink.get(p) ?? p] = 1; } for (let i = 0; i < m; i++) if (A.go[i]) { const u = A.to[i]; if (nin[u]++ === 0) i1[u] = i; else i2[u] = i; }
  const tie = (a: number, b: number) => { after[a] = b; first[b] = 0; };
  for (let u = 0; u < n; u++) { if (keep[u]) continue; const h = A.head[u], k = A.head[u + 1] - h; if (k === 1 && nin[u] === 1) { const a = i1[u], b = A.next[h]; if (A.from[a] !== A.to[b] && A.cap[a] === A.cap[b]) tie(a, b); } else if (k === 2 && nin[u] === 2) { let a = i1[u], b = i2[u], c = A.next[h], d = A.next[h + 1]; if (A.from[a] === A.from[b]) continue; if (A.to[c] === A.from[a]) [c, d] = [d, c]; if (A.to[c] === A.from[b] && A.to[d] === A.from[a] && A.cap[a] === A.cap[c] && A.cap[b] === A.cap[d]) { tie(a, c); tie(b, d); } } }
  const of = new Int32Array(m).fill(-1), at = new Int32Array(n).fill(-1), F: number[] = [], T: number[] = [], t0: number[] = [], cap: number[] = []; let N = 0; const node = (u: number) => at[u] < 0 ? at[u] = N++ : at[u];
  for (const z of net.zones) for (const p of z[4]) { node(p); node(A.sink.get(p) ?? p); }
  for (let i = 0; i < m; i++) { if (!A.go[i] || !first[i]) continue; const k = F.length; let t = 0, j = i, last = i; while (j >= 0) { of[j] = k; t += A.t0[j]; last = j; j = after[j]; } F.push(node(A.from[i])); T.push(node(A.to[last])); t0.push(t); cap.push(A.cap[i]); }
  const M = F.length, head = new Int32Array(N + 1), next = new Int32Array(M); for (const u of F) head[u + 1]++; for (let i = 0; i < N; i++) head[i + 1] += head[i]; const p = head.slice(); for (let i = 0; i < M; i++) next[p[F[i]]++] = i;
  return { n: N, m: M, from: Int32Array.from(F), to: Int32Array.from(T), t0: Float64Array.from(t0), cap: Float64Array.from(cap), head, next, of, at };
}
/** Volumes stored once per run, given back to every main street. */
export const spread = (R: Runs, v: ArrayLike<number>, m: number) => { const o = new Float32Array(m); for (let i = 0; i < m; i++) if (R.of[i] >= 0) o[i] = v[R.of[i]]; return o; };

export interface Result { v: Float32Array; minPer10k: number; trips: number; unserved: number }
/** Solver steps used for both the reference city and every edit; they must match so unchanged streets cancel out. */
export const ITERS = 24, K0 = 4;
export const rhythm = (trips: number[], k: number) => trips[k] / Math.max(...trips);
const small = (c: number, ow: number, f: number) => (c === 6 ? 18 : c === 5 ? 45 : 160) * f * (ow ? 1.6 : 1);
/** Typical vehicles an hour, each way, on small streets that are not modelled: our own estimate, following the city's daily rhythm. */
export function typical(net: RawNet, k: number, trips: number[], main: ArrayLike<number>): Float32Array { const n = net.edges.length, a = net.main ?? n, v = new Float32Array(n * 2), f = rhythm(trips, k); for (let i = 0; i < a * 2; i++) v[i] = main[i]; for (let e = a; e < n; e++) { const r = net.edges[e], q = small(r[2], r[4], f); if (r[4] >= 0) v[e * 2] = q; if (r[4] <= 0) v[e * 2 + 1] = q; } return v; }
/** Starting volumes for a changed network: pieces of a split street inherit the street's volume. */
export function inherit(A: Arcs, mods: Mods, n0: number, base: ArrayLike<number>, f = 0): Float32Array { const v = new Float32Array(A.m); for (let i = 0; i < n0 * 2; i++) v[i] = base[i]; mods.added.forEach((x, k) => { if (x.out !== undefined) { const q = small(x.cls, x.ow, f); if (x.ow >= 0) v[(n0 + k) * 2] = q; if (x.ow <= 0) v[(n0 + k) * 2 + 1] = q; } else if (x.base !== undefined && x.base >= 0) for (const d of [0, 1]) v[(n0 + k) * 2 + d] = base[x.base * 2 + d]; }); return v; }
/** Volumes of runs from volumes of arcs, averaged by driving time. */
export function gather(R: Runs, A: Arcs, v0: ArrayLike<number>): Float64Array { const v = new Float64Array(R.m), w = new Float64Array(R.m); for (let i = 0; i < A.m; i++) { const k = R.of[i]; if (k >= 0) { v[k] += (v0[i] ?? 0) * A.t0[i]; w[k] += A.t0[i]; } } for (let k = 0; k < R.m; k++) v[k] /= w[k] || 1; return v; }
/** One pass sends every trip along its quickest way at today's speeds. Trips from different places can be worked out separately and added up, so passes can be shared out. */
export function router(net: RawNet, A: Arcs, R: Runs) {
  const { n, m } = R, nz = net.zones.length, cost = new Float64Array(m);
  const dist = new Float64Array(n), via = new Int32Array(n), load = new Float64Array(n), seen = new Int32Array(n); let order = new Int32Array(n * 2), stamp = 0;
  // Junctions wait in narrow time slots instead of a sorted list. One that gets a better time after its turn simply has another turn, so times stay exact.
  const SLOT = .08, NB = 6000, slot = new Int32Array(NB); let link = new Int32Array(m + n), who = new Int32Array(m + n), when = new Float64Array(m + n), used = 0, top = 0;
  const push = (k: number, x: number) => { const b = k < SLOT * (NB - 1) ? k / SLOT | 0 : NB - 1; if (used === who.length) { const g = <T extends Int32Array | Float64Array>(a: T): T => { const c = new (a.constructor as any)(a.length * 2); c.set(a); return c; }; link = g(link); who = g(who); when = g(when); } who[used] = x; when[used] = k; link[used] = slot[b]; slot[b] = ++used; if (b > top) top = b; };
  // access legs from zone centre to its entry junctions, at walking-pace local streets (12 km/h)
  const acc = net.zones.map(z => z[4].map(p => Math.hypot(net.nodes[2 * p] - z[0], net.nodes[2 * p + 1] - z[1]) / 1e4 / 12 * 60));
  const start = net.zones.map(z => z[4].map(p => R.at[p])), goal = net.zones.map(z => z[4].map(p => R.at[A.sink.get(p) ?? p]));
  /** Adds the trips that start in zones from..to on to y. Returns how many have no way through. */
  return (v: Float64Array, D: Float64Array, trips: number, y: Float64Array, from = 0, to = nz): number => {
    let unserved = 0; for (let i = 0; i < m; i++) cost[i] = R.t0[i] * delay(v[i] / R.cap[i]);
    for (let o = from; o < to; o++) {
      dist.fill(1e18); via.fill(-1); used = top = 0; let cntDone = 0;
      const zo = start[o]; for (let q = 0; q < zo.length; q++) { const p = zo[q]; if (acc[o][q] < dist[p]) { dist[p] = acc[o][q]; push(dist[p], p); } }
      for (let b = 0; b <= top; b++) while (slot[b]) {
        const q = slot[b] - 1; slot[b] = link[q]; const u = who[q], du = dist[u]; if (when[q] > du) continue; if (cntDone === order.length) { const g = new Int32Array(cntDone * 2); g.set(order); order = g; } order[cntDone++] = u;
        for (let j = R.head[u]; j < R.head[u + 1]; j++) { const a = R.next[j], w = R.to[a], d = du + cost[a]; if (d < dist[w]) { dist[w] = d; via[w] = a; push(d, w); } }
      }
      load.fill(0);
      for (let d = 0; d < nz; d++) {
        const f = D[o * nz + d] * trips; if (!f) continue; const zd = goal[d]; let b = -1, bd = 1e17;
        for (let q = 0; q < zd.length; q++) { const t = dist[zd[q]] + acc[d][q]; if (t < bd) { bd = t; b = zd[q]; } }
        if (b < 0) unserved += f; else load[b] += f;
      }
      stamp++; for (let i = cntDone - 1; i >= 0; i--) { const u = order[i], a = via[u]; if (seen[u] === stamp) continue; seen[u] = stamp; if (a >= 0 && load[u]) { y[a] += load[u]; load[R.from[a]] += load[u]; } }
    }
    return unserved;
  };
}
/** Move part of the way from the volumes so far towards the latest pass. */
export function blend(v: Float64Array, y: Float64Array, it: number, k0: number) { const s = 2 / (it + k0 * 2 + 2); for (let i = 0; i < v.length; i++) v[i] += s * (y[i] - v[i]); }
export function finish(A: Arcs, R: Runs, v: Float64Array, v0: Float32Array | null, trips: number, unserved: number): Result {
  const V = new Float32Array(A.m); let T = 0, L = 0; for (let i = 0; i < A.m; i++) { if (R.of[i] >= 0) V[i] = v[R.of[i]]; if (i < A.mE && A.on[i] && V[i] > 0) { T += V[i] * arcTime(A, i, V[i]); L += V[i] * A.len[i] / 1000; } }
  if (v0) for (let i = 0; i < A.mE; i++) if (A.on[i] && !A.go[i]) V[i] = v0[i] ?? 0; // small streets away from any change keep their typical traffic
  return { v: V, minPer10k: T / L * 10, trips, unserved };
}
/** Load `trips` vehicle units/hour onto the network. Warm start with v0. */
export function assign(net: RawNet, A: Arcs, D: Float64Array, trips: number, v0: Float32Array | null, iters: number, k0 = v0 ? 1 : 0): Result {
  const R = runs(net, A), v = v0 ? gather(R, A, v0) : new Float64Array(R.m), y = new Float64Array(R.m), pass = router(net, A, R); let unserved = 0;
  for (let it = 0; it < iters; it++) { y.fill(0); unserved = pass(v, D, trips, y); blend(v, y, it, k0); } return finish(A, R, v, v0, trips, unserved);
}
