import { describe, it, expect } from 'vitest'; import fs from 'node:fs';
import { assign, buildArcs, demand, gravity, inherit, noMods, ITERS, K0, blend, finish, gather, openNet, router, runs, typical, type RawNet, type Mods } from '../src/traffic/engine';
const net: RawNet = openNet(JSON.parse(fs.readFileSync('public/map/net.json', 'utf8'))), cal = JSON.parse(fs.readFileSync('public/map/calib.json', 'utf8'));
const V = new Uint16Array(fs.readFileSync('public/map/base.bin').buffer.slice(0) as ArrayBuffer), m = net.main! * 2, SLOT = 2;
const R0 = runs(net, buildArcs(net, noMods(), cal.speedFactor)), base = typical(net, SLOT, cal.trips, V.subarray(SLOT * m, SLOT * m + m)), D = demand(gravity(net), SLOT, false);
const run = (mods: Mods) => { const A = buildArcs(net, mods, cal.speedFactor); const v0 = inherit(A, mods, net.edges.length, base); return assign(net, A, D, cal.trips[SLOT], v0, ITERS, K0); };
const core = net.edges.map((e, i) => ({ e, i })).filter(q => q.e[6] && q.i < net.main!);
const both = (v: ArrayLike<number>, i: number) => v[2 * i] + v[2 * i + 1];
const busiest = core.filter(q => q.e[4] === 0 && q.e[2] <= 4 && q.e[5] > 120).sort((a, b) => both(base, b.i) - both(base, a.i))[0];
const same = run(noMods());
describe('traffic', () => {
  it('stays put when nothing changes', () => {
    const rel = core.filter(q => both(base, q.i) > 300).map(q => Math.abs(both(same.v, q.i) - both(base, q.i)) / both(base, q.i)).sort((a, b) => a - b);
    console.log('noise median/p95', rel[rel.length >> 1].toFixed(3), rel[rel.length * .95 | 0].toFixed(3)); expect(rel[rel.length >> 1]).toBeLessThan(0.06);
  });
  it('gives the same answer when the trips are shared out between helpers', () => { const A = buildArcs(net, noMods(), cal.speedFactor), v = gather(R0, A, base), P = [router(net, A, R0), router(net, A, R0), router(net, A, R0)], nz = net.zones.length; let lost = 0; for (let it = 0; it < 3; it++) { const y = new Float64Array(R0.m); lost = 0; P.forEach((p, i) => { const q = new Float64Array(R0.m); lost += p(v, D, cal.trips[SLOT], q, Math.floor(nz * i / 3), Math.floor(nz * (i + 1) / 3)); q.forEach((x, k) => { y[k] += x; }); }); blend(v, y, it, K0); } const a = finish(A, R0, v, base, cal.trips[SLOT], lost), b = assign(net, A, D, cal.trips[SLOT], base, 3, K0); expect(a.unserved).toBe(b.unserved); let w = 0; for (let i = 0; i < a.v.length; i++) w = Math.max(w, Math.abs(a.v[i] - b.v[i])); expect(w).toBeLessThan(.01); });
  it('conserves flow at junctions', () => {
    const A = buildArcs(net, noMods(), cal.speedFactor), bal = new Float64Array(A.n), ends = new Set(net.zones.flatMap(z => z[4])); for (let i = 0; i < A.m; i++) if (A.go[i]) { bal[A.to[i]] += base[i]; bal[A.from[i]] -= base[i]; } // small streets carry an estimate, which need not balance
    let worst = 0; for (let i = 0; i < A.n; i++) if (!ends.has(i)) worst = Math.max(worst, Math.abs(bal[i])); expect(worst).toBeLessThan(8);
  });
  it('one-way empties the banned direction and moves cars to other streets', () => {
    const { i, e } = busiest, r = run({ ...noMods(), dir: { [i]: 1 } }); expect(r.v[2 * i + 1]).toBe(0);
    const up = core.filter(q => q.i !== i).map(q => ({ n: q.e[8] || 'class ' + q.e[2], d: both(r.v, q.i) - both(same.v, q.i) })).sort((a, b) => b.d - a.d);
    console.log('one-way on', e[8], 'was', base[2 * i], base[2 * i + 1], 'now', r.v[2 * i] | 0, 'gainers', up.slice(0, 4).map(u => `${u.n} +${u.d | 0}`).join(', ')); expect(up[0].d).toBeGreaterThan(base[2 * i + 1] * 0.2);
  });
  it('a local change stays local', () => {
    const { i } = busiest, r = run({ ...noMods(), dir: { [i]: 1 } }), P = (e: number) => { const n = net.edges[e][0]; return [net.nodes[2 * n], net.nodes[2 * n + 1]]; }, a = P(i);
    const far = core.filter(q => Math.hypot(P(q.i)[0] - a[0], P(q.i)[1] - a[1]) > 20000 && both(same.v, q.i) > 100), off = far.filter(q => Math.abs(both(r.v, q.i) - both(same.v, q.i)) > Math.max(120, both(same.v, q.i) * .15));
    console.log('streets >2 km away showing a change:', off.length, 'of', far.length); expect(off.length / far.length).toBeLessThan(0.05);
  });
  it('closing a street reroutes everyone', () => { const r = run({ ...noMods(), closed: [busiest.i] }); expect(both(r.v, busiest.i)).toBe(0); expect(r.unserved).toBe(0); expect(r.minPer10k).toBeGreaterThan(same.minPer10k - 0.15); });
  it('a flyover attracts traffic', () => {
    const c = core.filter(q => q.e[2] <= 3).sort((a, b) => both(base, b.i) - both(base, a.i)); const a = net.edges[c[0].i][0]; const P = (n: number) => [net.nodes[2 * n], net.nodes[2 * n + 1]];
    const far = core.filter(q => q.e[2] <= 3).map(q => q.e[1]).map(n => ({ n, d: Math.hypot(P(n)[0] - P(a)[0], P(n)[1] - P(a)[1]) / 10 })).filter(q => q.d > 900 && q.d < 1300)[0];
    const r = run({ ...noMods(), added: [{ a, b: far.n, cls: 1, lanes: 4, ow: 0, len: far.d }] }); const f = both(r.v, net.edges.length); console.log('flyover carries', f | 0, 'veh/h over', far.d | 0, 'm'); expect(f).toBeGreaterThan(200);
  });
});
