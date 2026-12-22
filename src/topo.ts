// Works out the street network after the player's changes: joins, crossings, splits, turn bans. Pure logic, no drawing.
import { lineLen, pts, type P2, type RawSmall } from './geo'; import { OUT, type Mods, type RawNet } from './traffic/engine';
export type Kind = 'street' | 'avenue' | 'fly' | 'under' | 'path';
export const ROADS: Record<Kind, { name: string; cls: number; lanes: number; w: number }> = {
  street: { name: 'Street', cls: 4, lanes: 2, w: 7 }, avenue: { name: 'Avenue', cls: 3, lanes: 4, w: 13.4 }, fly: { name: 'Flyover', cls: 1, lanes: 4, w: 13.4 }, under: { name: 'Underpass', cls: 1, lanes: 4, w: 13.4 }, path: { name: 'Footpath', cls: 9, lanes: 0, w: 3.2 } };
export type Range = [number, number] | undefined;
export type EdgeOp = { t: 'dir'; e: number; d: number; r?: Range } | { t: 'close' | 'walk' | 'rip'; e: number; on: boolean; r?: Range } | { t: 'lanes'; e: number; l: number; r?: Range };
export interface TurnOp { x: number; z: number; ban: [number, number][] }
export interface Road { kind: Kind; p: P2[] }
export interface Edge { i: number; parent: number; s0: number; s1: number; a: number; b: number; cls: number; lanes: number; ow: number; ow0: number; lanes0: number; len: number; line: P2[]; surf: P2[][]; w: number; y: (s: number) => number; name: string; kind?: Kind; shut: boolean; walk: boolean; rip: boolean; ground: boolean; hide?: [number, number] }
export const widthOf = (c: number, l: number) => c === 6 ? 4.6 : c === 5 ? 6.4 : Math.max(5, l * 3.2 + .6);
export const smooth = (l: P2[]) => { for (let k = 0; k < 2 && l.length > 2; k++) { const o: P2[] = [l[0]]; for (let i = 0; i < l.length - 1; i++) { const a = l[i], b = l[i + 1]; if (i) o.push([a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25]); if (i < l.length - 2) o.push([a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75]); } o.push(l[l.length - 1]); l = o; } return l; };
const dense = (l: P2[], st: number) => { const o: P2[] = [l[0]]; for (let i = 1; i < l.length; i++) { const a = l[i - 1], b = l[i], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / st)); for (let k = 1; k <= n; k++) o.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); } return o; };
export const roadLine = (p: P2[]) => dense(smooth(p), 7);
export const ramp = (len: number) => (s: number) => { const r = Math.min(95, len * .38), t = Math.max(0, Math.min(1, Math.min(s, len - s) / r)); return .25 + 7.6 * Math.min(1, len / 160) * t * t * (3 - 2 * t); };
export const portal = (len: number) => Math.min(60, len * .32);
export function slice(l: P2[], s0: number, s1: number): P2[] { const o: P2[] = []; let s = 0; for (let i = 1; i < l.length; i++) { const a = l[i - 1], b = l[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!L) continue; const at = (t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; if (s + L > s0 && s < s1) { if (!o.length) o.push(at(Math.max(0, (s0 - s) / L))); o.push(at(Math.min(1, (s1 - s) / L))); } s += L; } return o.length > 1 ? o : [l[0], l[l.length - 1]]; }
export function project(l: P2[], x: number, z: number) { let s = 0, best = { d: Infinity, s: 0, p: l[0] }; for (let i = 1; i < l.length; i++) { const a = l[i - 1], b = l[i], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz) || 1e-9, t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (L * L))), p: P2 = [a[0] + dx * t, a[1] + dz * t], d = Math.hypot(x - p[0], z - p[1]); if (d < best.d) best = { d, s: s + L * t, p }; s += L; } return best; }
const bbox = (l: P2[]) => { const b = [1e9, 1e9, -1e9, -1e9]; for (const p of l) { b[0] = Math.min(b[0], p[0]); b[1] = Math.min(b[1], p[1]); b[2] = Math.max(b[2], p[0]); b[3] = Math.max(b[3], p[1]); } return b; };
const JOIN = 1.6; // metres: ends this close to a junction or centre line are joined to it

/** A small street outside the inner city. It is part of the network only while its part of the map is in use. */
export interface Small { a: number; b: number; cls: number; lanes: number; ow: number; len: number; tun: boolean; ground: boolean; name: string; line: P2[]; box: number[] }
export class Net { // unchanging facts about the original streets
  /** Small outer streets in use, by number (from OUT up). */
  out = new Map<number, Small>();
  lineOf(q: number) { return q >= OUT ? this.out.get(q)!.line : this.lines[q]; } lenOf(q: number) { return q >= OUT ? this.out.get(q)!.len : this.lens[q]; } boxOf(q: number): number[] | undefined { return q >= OUT ? this.out.get(q)?.box : this.box[q]; }
  static small([a, b, cls, lanes, ow, , fl, name]: RawSmall, line: P2[]): Small { const len = lineLen(line); return { a, b, cls, lanes, ow, len, tun: !!(fl & 2), ground: !(fl & 2) && !(fl & 1 && len > 90), name: name || '', line, box: bbox(line) }; }
  n0: number; nb: number; core: number[] = []; lines: P2[][] = []; lens: number[] = []; box: number[][] = []; nodes = new Set<number>(); ground: boolean[] = [];
  constructor(public raw: RawNet) { this.n0 = raw.edges.length; this.nb = raw.nodes.length / 2; raw.edges.forEach((e, i) => { this.lines[i] = pts(e[9]); if (!e[6]) return; this.core.push(i); this.lens[i] = lineLen(this.lines[i]); this.box[i] = bbox(this.lines[i]); this.nodes.add(e[0]); this.nodes.add(e[1]); this.ground[i] = !(e[7] & 2) && !(e[7] & 1 && e[5] > 90); }); }
}
export interface Topo { E: Edge[]; act: number[]; ripped: Edge[]; paths: { n: number; line: P2[] }[]; pos: (n: number) => P2; legs: Map<number, number[]>; bans: Map<number, Set<string>>; mods: Mods; walkKm: number; /** what `swap` needs to know: added points, their numbers, streets touched by changes, and the areas around changes */ extra: P2[]; onode: Map<number, number>; near: Set<number>; hot: number[][] }
export const inKey = (x: Edge, n: number) => x.b === n ? x.parent * 2 : x.parent * 2 + 1, outKey = (x: Edge, n: number) => x.a === n ? x.parent * 2 : x.parent * 2 + 1;
export const inArc = (x: Edge, n: number) => x.b === n ? x.i * 2 : x.i * 2 + 1, outArc = (x: Edge, n: number) => x.a === n ? x.i * 2 : x.i * 2 + 1;
export const canGo = (x: Edge, forward: boolean) => !x.shut && !x.walk && !x.rip && (x.ow === 0 || (x.ow === 1) === forward);
/** Heading in radians when leaving node n along x. */
export const leave = (x: Edge, n: number) => { const l = x.line, p = x.a === n ? l[0] : l[l.length - 1], far = x.a === n ? slice(l, 0, Math.min(18, x.len)) : slice(l, Math.max(0, x.len - 18), x.len), q = x.a === n ? far[far.length - 1] : far[0]; return Math.atan2(q[1] - p[1], q[0] - p[0]); };
/** Turn angle in degrees from incoming x to outgoing y at n: positive = right. */
export const turn = (x: Edge, y: Edge, n: number) => { let a = (leave(y, n) - leave(x, n)) * 180 / Math.PI + 180; a = ((a + 180) % 360 + 360) % 360 - 180; return a; };
export const turnName = (a: number) => Math.abs(a) > 150 ? 'U-turn' : a > 35 ? 'Right' : a < -35 ? 'Left' : 'Straight';

const WAKE = 350, by = (b: number[], h: number[], m = WAKE) => b[0] < h[2] + m && b[2] > h[0] - m && b[1] < h[3] + m && b[3] > h[1] - m;
const smallNode = (k: number, p: P2, nb: number, extra: P2[], onode: Map<number, number>) => { if (k >= 0) return k; let n = onode.get(k); if (n === undefined) { onode.set(k, n = nb + extra.length); extra.push(p); } return n; };
const whole = (q: number, x: Small, i: number, a: number, b: number): Edge => ({ i, parent: q, s0: 0, s1: x.len, a, b, cls: x.cls, lanes: x.lanes, lanes0: x.lanes, ow: x.ow, ow0: x.ow, len: x.len, line: x.line, surf: x.tun ? [] : [x.line], w: widthOf(x.cls, x.lanes), y: flat, name: x.name, shut: false, walk: false, rip: false, ground: x.ground });
const flat = () => .22, addOf = (e: Edge, n0: number) => ({ a: e.a, b: e.b, cls: e.cls, lanes: e.lanes, ow: e.ow, len: e.len, base: !e.kind && e.parent < n0 ? e.parent : -1, fast: e.kind === 'fly' || e.kind === 'under', ...(e.parent >= OUT ? { out: e.parent } : {}) });
/** Swap the untouched small streets for the ones now in use, leaving everything else as it is. False if a change is near one of them: then the network has to be worked out again. */
export function swap(T: Topo, N: Net): boolean {
  const lim = N.n0 + T.mods.front!; for (const [q, x] of N.out) if (!T.near.has(q) && T.hot.some(h => by(x.box, h))) return false;
  for (let i = lim; i < T.E.length; i++) for (const n of [T.E[i].a, T.E[i].b]) { const l = T.legs.get(n); if (!l) continue; const k = l.filter(j => j < lim); k.length ? T.legs.set(n, k) : T.legs.delete(n); }
  while (T.act.length && T.act[T.act.length - 1] >= lim) T.act.pop(); T.E.length = lim; const added = T.mods.added.slice(0, T.mods.front!);
  for (const [q, x] of N.out) { if (T.near.has(q)) continue; const e = whole(q, x, T.E.length, smallNode(x.a, x.line[0], N.nb, T.extra, T.onode), smallNode(x.b, x.line[x.line.length - 1], N.nb, T.extra, T.onode)); T.E.push(e); added.push(addOf(e, N.n0)); T.act.push(e.i); for (const n of [e.a, e.b]) (T.legs.get(n) || T.legs.set(n, []).get(n)!).push(e.i); }
  T.mods = { ...T.mods, added, extraNodes: T.extra.length }; return true;
}

export function buildTopo(N: Net, roads: Road[], ops: EdgeOp[], turns: TurnOp[]): Topo {
  const { raw, n0, nb } = N, extra: P2[] = [], onode = new Map<number, number>(), SE = new Map<number, [number, number]>(), cuts = new Map<number, { s: number; n: number }[]>(), pos = (n: number): P2 => n < nb ? [raw.nodes[2 * n] / 10, raw.nodes[2 * n + 1] / 10] : extra[n - nb];
  for (const [q, x] of N.out) SE.set(q, [smallNode(x.a, x.line[0], nb, extra, onode), smallNode(x.b, x.line[x.line.length - 1], nb, extra, onode)]);
  const rl = roads.map(r => roadLine(r.p)), rlen = rl.map(lineLen), rbox = rl.map(bbox), isG = roads.map(r => r.kind === 'street' || r.kind === 'avenue');
  const near = (p: P2, r = JOIN) => { let b = -1, d = r; for (const n of N.nodes) { const q = pos(n), e = Math.hypot(q[0] - p[0], q[1] - p[1]); if (e <= d) { d = e; b = n; } } if (b < 0) extra.forEach((q, i) => { const e = Math.hypot(q[0] - p[0], q[1] - p[1]); if (e <= d) { d = e; b = nb + i; } }); return b; };
  const nodeAt = (p: P2) => { const n = near(p); if (n >= 0) return n; extra.push(p); return nb + extra.length - 1; };
  const mine = (q: number) => q >= n0 && q < OUT, end = (q: number, k: 0 | 1) => q < n0 ? raw.edges[q][k] : SE.get(q)![k];
  const line = (q: number) => mine(q) ? rl[q - n0] : N.lineOf(q), len = (q: number) => mine(q) ? rlen[q - n0] : N.lenOf(q), box = (q: number) => mine(q) ? rbox[q - n0] : N.boxOf(q)!;
  const cut = (q: number, s: number, n: number) => { const c = cuts.get(q) || cuts.set(q, []).get(q)!; if (!c.some(k => k.n === n)) c.push({ s, n }); };
  /** Junction on parent q at distance s; reuses its end if that is close. */
  const on = (q: number, s: number, p: P2) => { const l = line(q), L = len(q); if (s < 5) return mine(q) ? nodeAt(l[0]) : end(q, 0); if (s > L - 5) return mine(q) ? nodeAt(l[l.length - 1]) : end(q, 1); const n = nodeAt(p); cut(q, s, n); return n; };
  const grounds = [...N.core.filter(i => N.ground[i]), ...[...N.out].filter(([, x]) => x.ground).map(([q]) => q), ...roads.map((_, i) => i).filter(i => isG[i]).map(i => n0 + i)];
  const ends = roads.map((r, k) => { if (r.kind === 'path') return [-1, -1]; return [rl[k][0], rl[k][rl[k].length - 1]].map(p => { const n = near(p); if (n >= 0) return n; let b = -1, best = { d: JOIN, s: 0, p }; for (const q of grounds) { if (q === n0 + k) continue; const B = box(q); if (p[0] < B[0] - 2 || p[0] > B[2] + 2 || p[1] < B[1] - 2 || p[1] > B[3] + 2) continue; const h = project(line(q), p[0], p[1]); if (h.d <= best.d) { best = h; b = q; } } return b < 0 ? nodeAt(p) : on(b, best.s, best.p); }); });
  // street-level roads make a junction wherever they cross another street
  roads.forEach((_, k) => { if (!isG[k]) return; const me = n0 + k, l = rl[k], L = rlen[k], B = rbox[k]; for (const q of grounds) { if (q === me || q >= n0 && q < me) continue; const C = box(q); if (B[0] > C[2] || B[2] < C[0] || B[1] > C[3] || B[3] < C[1]) continue; const m = line(q); let s = 0; for (let i = 1; i < l.length; i++) { const a = l[i - 1], b = l[i], La = Math.hypot(b[0] - a[0], b[1] - a[1]); let u = 0; for (let j = 1; j < m.length; j++) { const c = m[j - 1], d = m[j], Lb = Math.hypot(d[0] - c[0], d[1] - c[1]), rx = b[0] - a[0], rz = b[1] - a[1], sx = d[0] - c[0], sz = d[1] - c[1], den = rx * sz - rz * sx; if (Math.abs(den) > 1e-9) { const t = ((c[0] - a[0]) * sz - (c[1] - a[1]) * sx) / den, w = ((c[0] - a[0]) * rz - (c[1] - a[1]) * rx) / den; if (t >= 0 && t <= 1 && w >= 0 && w <= 1) { const at = s + t * La; if (at > 5 && at < L - 5) cut(me, at, on(q, u + w * Lb, [a[0] + rx * t, a[1] + rz * t])); else on(q, u + w * Lb, at <= 5 ? pos(ends[k][0]) : pos(ends[k][1])); } } u += Lb; } s += La; } } });
  // ---- edges
  const E: Edge[] = [], byP = new Map<number, Edge[]>(); let next = n0; const put = (e: Edge) => { E[e.i] = e; (byP.get(e.parent) || byP.set(e.parent, []).get(e.parent)!).push(e); };
  const split = new Set<number>(), near2 = new Set<number>();
  const pieces = (q: number, a: number, b: number, f: (s0: number, s1: number, A: number, B: number, whole: boolean) => void) => { const L = len(q), c = (cuts.get(q) || []).filter(k => k.n !== a && k.n !== b).sort((x, y) => x.s - y.s); let s = 0, n = a; for (const k of c) { if (k.s - s < 2) continue; f(s, k.s, n, k.n, false); s = k.s; n = k.n; } f(s, L, n, b, s === 0); };
  for (const q of N.core) { const e = raw.edges[q], tun = !!(e[7] & 2); pieces(q, e[0], e[1], (s0, s1, a, b, whole) => { if (!whole) split.add(q); const l = whole ? N.lines[q] : slice(N.lines[q], s0, s1); put({ i: whole ? q : next++, parent: q, s0, s1, a, b, cls: e[2], lanes: e[3], lanes0: e[3], ow: e[4], ow0: e[4], len: whole ? e[5] : s1 - s0, line: l, surf: tun ? [] : [l], w: widthOf(e[2], e[3]), y: flat, name: e[8], shut: false, walk: false, rip: false, ground: N.ground[q] }); }); }
  const touched = new Set(ops.map(o => o.e)), small = (q: number) => { const x = N.out.get(q)!, [a, b] = SE.get(q)!; near2.add(q); pieces(q, a, b, (s0, s1, a, b, all) => put(all ? whole(q, x, next++, a, b) : { ...whole(q, x, next++, a, b), s0, s1, len: s1 - s0, line: slice(x.line, s0, s1), surf: x.tun ? [] : [slice(x.line, s0, s1)] })); };
  for (const q of N.out.keys()) if (cuts.has(q) || touched.has(q)) small(q);
  const paths: Topo['paths'] = [];
  roads.forEach((r, k) => { const K = ROADS[r.kind], q = n0 + k; if (r.kind === 'path') { paths.push({ n: k, line: rl[k] }); return; } const L = rlen[k], H = r.kind === 'fly' ? ramp(L) : flat; if (ends[k][0] === ends[k][1]) return; pieces(q, ends[k][0], ends[k][1], (s0, s1, a, b) => { const l = slice(rl[k], s0, s1), pr = portal(L), hide: [number, number] | undefined = r.kind === 'under' ? [pr, L - pr] : undefined; put({ i: next++, parent: q, s0, s1, a, b, cls: K.cls, lanes: K.lanes, lanes0: K.lanes, ow: 0, ow0: 0, len: s1 - s0, line: l, surf: hide ? [slice(l, 0, pr), slice(l, L - pr, L)] : [l], w: K.w, y: r.kind === 'fly' ? s => H(s0 + s) : flat, name: '', kind: r.kind, shut: false, walk: false, rip: false, ground: isG[k], hide }); }); });
  const pathGone = new Set<number>();
  for (const o of ops) { if (o.t === 'rip' && mine(o.e) && roads[o.e - n0]?.kind === 'path') { o.on ? pathGone.add(o.e - n0) : pathGone.delete(o.e - n0); continue; } for (const e of byP.get(o.e) || []) { const m = (e.s0 + e.s1) / 2; if (o.r && (m < o.r[0] || m > o.r[1])) continue; if (o.t === 'dir') e.ow = o.d; else if (o.t === 'lanes') { e.lanes = o.l; e.w = widthOf(e.cls, o.l); } else if (o.t === 'close') e.shut = o.on; else if (o.t === 'walk') e.walk = o.on; else e.rip = o.on; } }
  // ---- around changes, small streets start carrying modelled trips, so drivers can use them to get round it
  const hot: number[][] = turns.filter(t => t.ban.length).map(t => [t.x, t.z, t.x, t.z]); for (const e of E) if (e && (e.i >= n0 || e.ow !== e.ow0 || e.lanes !== e.lanes0 || e.shut || e.walk || e.rip)) hot.push(bbox(e.line));
  const wake: number[] = []; if (hot.length) { for (const q of N.core) if (q >= (raw.main ?? n0) && hot.some(h => by(N.box[q], h))) wake.push(q); for (const [q, x] of N.out) if (hot.some(h => by(x.box, h))) { wake.push(q); if (!near2.has(q)) small(q); } }
  const front = next - n0, near1 = new Set(near2); for (const q of N.out.keys()) if (!near1.has(q)) small(q);
  // ---- hand over to the traffic model
  const mods: Mods = { closed: [...split], dir: {}, lanes: {}, added: [], extraNodes: extra.length, bans: [], boost: [], front, ...(wake.length ? { wake } : {}) }, act: number[] = [], ripped: Edge[] = [], legs = new Map<number, number[]>(); let walk = 0;
  for (let i = 0; i < E.length; i++) { const e = E[i]; if (!e) continue; if (i < n0) { if (e.ow !== e.ow0) mods.dir[i] = e.ow; if (e.lanes !== e.lanes0) mods.lanes[i] = e.lanes; } else mods.added.push(addOf(e, n0)); if (e.shut || e.walk || e.rip) mods.closed.push(i); if (e.rip) { ripped.push(e); continue; } if (e.walk) walk += e.len; act.push(i); for (const n of [e.a, e.b]) (legs.get(n) || legs.set(n, []).get(n)!).push(i); }
  const bans = new Map<number, Set<string>>(); for (const t of turns) { const n = near([t.x, t.z], 3); if (n < 0 || !legs.has(n)) continue; bans.delete(n); if (t.ban.length) bans.set(n, new Set(t.ban.map(b => b[0] + '>' + b[1]))); }
  for (const [n, set] of bans) { const L = legs.get(n)!.map(i => E[i]); let rights = 0, open = 0; for (const x of L) { if (!canGo(x, x.b === n)) continue; for (const y of L) { if (x === y || !canGo(y, y.a === n)) continue; const no = set.has(inKey(x, n) + '>' + outKey(y, n)); if (no) mods.bans.push([n, inArc(x, n), outArc(y, n)]); if (turnName(turn(x, y, n)) === 'Right') { rights++; if (!no) open++; } } } if (rights && !open && L.length > 2) mods.boost.push(n); }
  const P2s = paths.filter(p => !pathGone.has(p.n)); for (const p of P2s) walk += lineLen(p.line); return { E, act, ripped, paths: P2s, pos, legs, bans, mods, walkKm: walk / 1000, extra, onode, near: near1, hot };
}
