import { assign, buildArcs, demand, gravity, inherit, ITERS, K0, typical, type Mods, type RawNet } from './engine';
/** Passes before the hours on screen get a first answer. */
const SOON = 5;
let net: RawNet, seed: Uint16Array, cal: { speedFactor: number; trips: number[] };
onmessage = (e: MessageEvent) => {
  const d = e.data; if (d.init) { net = d.net; seed = d.seed; cal = d.cal; return; }
  const { job, k, mods, zones } = d as { job: number; k: number; mods: Mods; zones: Record<number, [number, number]> };
  let H0 = 0, H1 = 0; const N: RawNet = { ...net, zones: net.zones.map((z, i) => { const q = zones[i]; H0 += z[2] + z[3]; const h = Math.max(0, z[2] + (q?.[0] ?? 0)), j = Math.max(0, z[3] + (q?.[1] ?? 0)); H1 += h + j; return [z[0], z[1], h, j, z[4]]; }) };
  const A = buildArcs(N, mods, cal.speedFactor), m = (net.main ?? net.edges.length) * 2, v0 = inherit(A, mods, net.edges.length, typical(net, k, cal.trips, seed.subarray(k * m, k * m + m)));
  const D = demand(gravity(N), k % 8, k > 7), trips = cal.trips[k] * H1 / H0; let r = assign(N, A, D, trips, v0, d.soon ? SOON : ITERS, K0);
  if (d.soon) { postMessage({ job, k, v: r.v, lost: r.unserved / r.trips, part: true }); r = assign(N, A, D, trips, r.v, ITERS - SOON, K0 + SOON); } // a first answer, then the settled one
  postMessage({ job, k, v: r.v, min: r.minPer10k, lost: r.unserved / r.trips }, { transfer: [r.v.buffer] });
};
