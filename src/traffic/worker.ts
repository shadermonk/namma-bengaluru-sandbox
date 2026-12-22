import { buildArcs, demand, gravity, router, runs, type Mods, type RawNet } from './engine';
// A helper that sends its share of the city's trips along their quickest ways, one pass at a time.
let net: RawNet, sf = 1, job = -1, pass: ReturnType<typeof router>, G: ReturnType<typeof gravity>, m = 0; const D = new Map<number, Float64Array>();
onmessage = (e: MessageEvent) => {
  const d = e.data; if (d.net) { net = d.net; sf = d.sf; return; }
  if (d.mods) { const N: RawNet = { ...net, zones: d.zones }, A = buildArcs(N, d.mods as Mods, sf), R = runs(N, A); job = d.job; pass = router(N, A, R); G = gravity(N); m = R.m; D.clear(); return; }
  if (d.job !== job) return; let q = D.get(d.k); if (!q) D.set(d.k, q = demand(G, d.k % 8, d.k > 7)); const y = new Float64Array(m), lost = pass(d.v, q, d.trips, y, d.from, d.to); postMessage({ id: d.id, y, lost }, { transfer: [y.buffer] });
};
