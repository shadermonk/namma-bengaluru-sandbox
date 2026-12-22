// Traffic model: gravity-model trips between zones, congestion-dependent routes (BPR delay + averaged assignment).
// Runs in a worker in the game and in Node for calibration and tests.
export type RawEdge = [number, number, number, number, number, number, number, number, string, number[]]; // a,b,class,lanes,oneway,len m,core,flags,name,pts
export interface RawNet { nodes: number[]; edges: RawEdge[]; zones: [number, number, number, number, number[]][]; /** streets from this number on are small ones that carry typical traffic instead of modelled trips */ main?: number; /** where the streets of the first map are now: number there, then [street, metres along the old one, direction] for each piece */ old?: { n: number; e: number[][] } }
export interface NewEdge { a: number; b: number; cls: number; lanes: number; ow: number; len: number; /** original street this is a piece of, or -1 */ base?: number; /** flyover or underpass: no junctions on the way */ fast?: boolean }
export interface Mods { closed: number[]; dir: Record<number, number>; lanes: Record<number, number>; added: NewEdge[]; extraNodes: number; /** [junction, incoming arc, outgoing arc] */ bans: [number, number, number][]; /** junctions with no right turns left: fewer signal phases */ boost: number[]; /** small streets near a change, which then carry modelled trips too */ wake?: number[] }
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
    for (let d = 0; d < 2; d++) { const end = d ? a : b; from.push(d ? b : a); to.push(end); len.push(L); t0.push(L / 1000 / sp * 60); cap.push(CAP[c] * per * (boost.has(end) ? BOOST : 1)); on.push(!closed.has(e) && (dir === 0 || (dir === 1 ? d === 0 : d === 1)) ? 1 : 0); go.push(on[on.length - 1] && (e < main || x && x.base === undefined || x && x.base! < main || wake.has(x ? x.base! : e)) ? 1 : 0); }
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

export interface Result { v: Float32Array; minPer10k: number; trips: number; unserved: number }
/** Solver steps used for both the reference city and every edit; they must match so unchanged streets cancel out. */
export const ITERS = 24, K0 = 4;
/** Typical vehicles an hour, each way, on small streets that are not modelled: our own estimate, following the city's daily rhythm. */
export function typical(net: RawNet, k: number, trips: number[], main: ArrayLike<number>): Float32Array { const n = net.edges.length, a = net.main ?? n, v = new Float32Array(n * 2), f = trips[k] / Math.max(...trips); for (let i = 0; i < a * 2; i++) v[i] = main[i]; for (let e = a; e < n; e++) { const r = net.edges[e], q = (r[2] === 6 ? 18 : r[2] === 5 ? 45 : 160) * f * (r[4] ? 1.6 : 1); if (r[4] >= 0) v[e * 2] = q; if (r[4] <= 0) v[e * 2 + 1] = q; } return v; }
/** Starting volumes for a changed network: pieces of a split street inherit the street's volume. */
export function inherit(A: Arcs, mods: Mods, n0: number, base: ArrayLike<number>): Float32Array { const v = new Float32Array(A.m); for (let i = 0; i < n0 * 2; i++) v[i] = base[i]; mods.added.forEach((x, k) => { if (x.base !== undefined && x.base >= 0) for (const d of [0, 1]) v[(n0 + k) * 2 + d] = base[x.base * 2 + d]; }); return v; }
/** Load `trips` vehicle units/hour onto the network. Warm start with v0. */
export function assign(net: RawNet, A: Arcs, D: Float64Array, trips: number, v0: Float32Array | null, iters: number, k0 = v0 ? 1 : 0): Result {
  const { n, m } = A, nz = net.zones.length, v = new Float64Array(m), y = new Float64Array(m), cost = new Float64Array(m);
  if (v0) for (let i = 0; i < m; i++) v[i] = A.go[i] ? (v0[i] ?? 0) : 0;
  const dist = new Float64Array(n), via = new Int32Array(n), order = new Int32Array(n), done = new Uint8Array(n), load = new Float64Array(n);
  const hk = new Float64Array(m + n), hv = new Int32Array(m + n); let hs = 0;
  const push = (k: number, x: number) => { let i = hs++; while (i > 0) { const p = (i - 1) >> 1; if (hk[p] <= k) break; hk[i] = hk[p]; hv[i] = hv[p]; i = p; } hk[i] = k; hv[i] = x; };
  const pop = () => { const r = hv[0], k = hk[--hs], x = hv[hs]; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= hs) break; if (c + 1 < hs && hk[c + 1] < hk[c]) c++; if (hk[c] >= k) break; hk[i] = hk[c]; hv[i] = hv[c]; i = c; } hk[i] = k; hv[i] = x; return r; };
  // access legs from zone centre to its entry junctions, at walking-pace local streets (12 km/h)
  const acc = net.zones.map(z => z[4].map(p => Math.hypot(net.nodes[2 * p] - z[0], net.nodes[2 * p + 1] - z[1]) / 1e4 / 12 * 60));
  const goal = net.zones.map(z => z[4].map(p => A.sink.get(p) ?? p)); let unserved = 0;
  for (let it = 0; it < iters; it++) {
    for (let i = 0; i < m; i++) cost[i] = A.go[i] ? arcTime(A, i, v[i]) : 1e9;
    y.fill(0); unserved = 0;
    for (let o = 0; o < nz; o++) {
      dist.fill(1e18); via.fill(-1); done.fill(0); hs = 0; let cntDone = 0;
      const zo = net.zones[o]; for (let q = 0; q < zo[4].length; q++) { const p = zo[4][q]; if (acc[o][q] < dist[p]) { dist[p] = acc[o][q]; push(dist[p], p); } }
      while (hs) {
        const u = pop(); if (done[u]) continue; done[u] = 1; order[cntDone++] = u;
        for (let j = A.head[u]; j < A.head[u + 1]; j++) { const a = A.next[j], w = A.to[a], d = dist[u] + cost[a]; if (d < dist[w]) { dist[w] = d; via[w] = a; push(d, w); } }
      }
      load.fill(0);
      for (let d = 0; d < nz; d++) {
        const f = D[o * nz + d] * trips; if (!f) continue; const zd = goal[d]; let b = -1, bd = 1e17;
        for (let q = 0; q < zd.length; q++) { const t = dist[zd[q]] + acc[d][q]; if (t < bd) { bd = t; b = zd[q]; } }
        if (b < 0) unserved += f; else load[b] += f;
      }
      for (let i = cntDone - 1; i >= 0; i--) { const u = order[i], a = via[u]; if (a >= 0 && load[u]) { y[a] += load[u]; load[A.from[a]] += load[u]; } }
    }
    const s = 2 / (it + k0 * 2 + 2); for (let i = 0; i < m; i++) v[i] += s * (y[i] - v[i]);
  }
  let T = 0, L = 0; for (let i = 0; i < m; i++) if (i < A.mE && A.on[i] && v[i] > 0) { T += v[i] * arcTime(A, i, v[i]); L += v[i] * A.len[i] / 1000; }
  if (v0) for (let i = 0; i < A.mE; i++) if (A.on[i] && !A.go[i]) v[i] = v0[i] ?? 0; // small streets away from any change keep their typical traffic
  return { v: Float32Array.from(v), minPer10k: T / L * 10, trips, unserved };
}
