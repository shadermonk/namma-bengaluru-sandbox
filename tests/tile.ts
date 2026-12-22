// Makes traffic tiles in TomTom's published format from our own streets, for tests. The speeds are invented.
import { tileAt } from '../src/livetraffic';
const vi = (n: number) => { const o: number[] = []; do { o.push(n % 128 + (n > 127 ? 128 : 0)); n = Math.floor(n / 128); } while (n); return o; }, zz = (n: number) => n < 0 ? -2 * n - 1 : 2 * n;
const len = (t: number, b: number[]) => [...vi(t * 8 + 2), ...vi(b.length), ...b], str = (s: string) => [...new TextEncoder().encode(s)], dbl = (v: number) => [...new Uint8Array(new Float64Array([v]).buffer)];
export interface Road { line: [number, number][]; v: number; full?: boolean; shut?: boolean }
export function makeTile(roads: Road[], zoom: number, tx: number, ty: number): Uint8Array {
  const keys = ['traffic_level', 'traffic_road_coverage', 'road_closure', 'road_type'], vals: number[][] = [len(1, str('one_side')), len(1, str('full')), [7 * 8, 1], len(1, str('Major road'))], seen = new Map<number, number>(), feats: number[][] = [];
  for (const r of roads) { const at = r.line.map(([x, z]) => { const [a, b] = tileAt(x, z, zoom); return [Math.round((a - tx) * 4096), Math.round((b - ty) * 4096)]; }); if (!at.some(p => p[0] > -400 && p[0] < 4500 && p[1] > -400 && p[1] < 4500)) continue;
    if (!seen.has(r.v)) { seen.set(r.v, vals.length); vals.push([3 * 8 + 1, ...dbl(r.v)]); } const g = [9, zz(at[0][0]), zz(at[0][1]), (at.length - 1) * 8 + 2]; for (let i = 1; i < at.length; i++) g.push(zz(at[i][0] - at[i - 1][0]), zz(at[i][1] - at[i - 1][1]));
    const tags = [0, seen.get(r.v)!, 1, r.full ? 1 : 0, 3, 3, ...(r.shut ? [2, 2] : [])]; feats.push([...len(2, tags.flatMap(vi)), 24, 2, ...len(4, g.flatMap(vi))]); }
  const L: number[] = [15 * 8, 2]; const add = (b: number[]) => { for (const q of b) L.push(q); }; add(len(1, str('Traffic flow'))); feats.forEach(f => add(len(2, f))); keys.forEach(k => add(len(3, str(k)))); vals.forEach(v => add(len(4, v))); add([5 * 8, ...vi(4096)]); return Uint8Array.from([...vi(3 * 8 + 2), ...vi(L.length)].concat(L));
}
/** One measured line per direction, drawn a few metres off our own, as a different map would. */
export function roadsOf(net: any, level: (e: number, d: number) => number, off = 4, pick = (_: number) => true): Road[] {
  const o: Road[] = []; net.edges.forEach((E: any[], e: number) => { if (!pick(e)) return; const g = E[9] as number[], p: [number, number][] = []; for (let i = 0; i < g.length; i += 2) p.push([g[i] / 10, g[i + 1] / 10]); for (let d = 0; d < 2; d++) { if (E[4] && (E[4] === 1) !== (d === 0)) continue; const q = d ? [...p].reverse() : p, a = q[0], b = q[q.length - 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = (b[1] - a[1]) / L * off, nz = -(b[0] - a[0]) / L * off; o.push({ line: q.map(([x, z]) => [x + nx, z + nz]), v: +level(e, d).toFixed(2), full: !!E[4] }); } }); return o;
}
