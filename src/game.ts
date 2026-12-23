import { area, lineLen, P2, pts } from './geo'; import type { Bld } from './world'; import { OUT, type RawNet } from './traffic/engine'; import { clean, OVER, ringOf, settle, totals, PARTS, type Part } from './parts'; import { pack, unpack, type From } from './share'; import { ROADS, type EdgeOp, type Kind, type Road, type TurnOp, project } from './topo';
export type Op = { t: 'rm'; id: string; /** where it stood, so its part of the map can be loaded */ x?: number; z?: number } | EdgeOp | ({ t: 'turns' } & TurnOp) | { t: 'road2'; kind: Kind; p: P2[]; rm: string[] } | { t: 'bend'; n: number; p: P2[]; rm: string[] }
  | { t: 'road'; a: number; b: number; p: P2[]; fly: boolean; rm: string[]; len: number } // first-version saves
  | { t: 'place'; k: string; x: number; z: number; r: number } | { t: 'design'; x: number; z: number; r: number; name: string; parts: Part[] } | { t: 'redesign'; n: number; name: string; parts: Part[] } | { t: 'rmp'; n: number } | { t: 'multi'; ops: Op[] };
export interface Step { op: Op; label: string }
/** Buildable pieces: size in metres, homes/jobs in thousand m3 of building volume. */
export const PIECES: Record<string, { name: string; w: number; d: number; home: number; job: number; green: number }> = {
  tree: { name: 'Rain tree', w: 6, d: 6, home: 0, job: 0, green: 60 }, park: { name: 'Pocket park', w: 36, d: 28, home: 0, job: 0, green: 1000 }, lake: { name: 'Pond', w: 44, d: 32, home: 0, job: 0, green: 1400 },
  house: { name: 'Bungalow', w: 13, d: 11, home: 1, job: 0, green: 0 }, flats: { name: 'Apartments', w: 26, d: 16, home: 11, job: 0, green: 0 }, shops: { name: 'Shop row', w: 32, d: 11, home: 0, job: 3, green: 0 }, office: { name: 'Office tower', w: 28, d: 28, home: 0, job: 42, green: 0 }, temple: { name: 'Temple', w: 24, d: 18, home: 0, job: .5, green: 0 } };
/** Something standing on the map: a ready-made piece, or a design made of blocks (k = 'custom'). */
export interface Placed { k: string; x: number; z: number; r: number; n: number; dead: boolean; name?: string; parts?: Part[] }
export const about = (p: Pick<Placed, 'k' | 'name' | 'parts'>) => p.parts ? { name: p.name || 'Your building', ...totals(p.parts) } : { ...PIECES[p.k], top: 0, area: 0 };
/** Ground outlines of a placed thing; `low` blocks stand on the ground, the others pass overhead. */
export const outlines = (p: Pick<Placed, 'k' | 'x' | 'z' | 'r' | 'parts'>): { ring: P2[]; low: boolean; flat: boolean }[] => { if (!p.parts) return [{ ring: footprint(p.k, p.x, p.z, p.r), low: true, flat: false }]; const { y } = settle(p.parts); return p.parts.map((q, i) => ({ ring: ringOf(q, p.x, p.z, p.r), low: y[i] < OVER, flat: PARTS[q.k].flat })); };
/** A building being worked on in the studio. */
export interface Draft { n?: number; x: number; z: number; r: number; name: string; parts: Part[] }
const LIM = 3e4;
const OLD = 'namma-sandbox-v1';
/** A city that an earlier version of the game stored in this browser. Read, never written. */
export const oldSave = (): unknown => { try { return JSON.parse(localStorage.getItem(OLD) || 'null'); } catch { return null; } };
export const forgetOld = () => { try { localStorage.removeItem(OLD); } catch { /* storage blocked */ } };
const FIRST = 'osm-2026-12-22';
/** The inner city in metres: where buildings removed in older cities stood. */
export const INNER = [-5153, -3929, 5696, 5699];
/** For each earlier map: how many streets it had, and where they are now: number there, then [street, metres along the old one, direction] for each piece.
 *  Later maps also list small outer streets, numbered from OUT. `same`: runs of streets that did not change, as [number there, number here, how many]. `len`: metres of today's small streets that `e` points to. */
export type Was = Record<string, { n: number; e: number[][]; same?: number[]; len?: Record<number, number> }>;
/** Everything the changes touch, so that part of the map can be loaded. `loose`: some removed buildings have no position. */
export function where(steps: Step[]) {
  const at: P2[] = [], streets: number[] = []; let loose = false; const run = (p: P2[]) => p.forEach((q, i) => { at.push(q); if (!i) return; const a = p[i - 1], n = Math.min(80, Math.floor(Math.hypot(q[0] - a[0], q[1] - a[1]) / 400)); for (let k = 1; k <= n; k++) at.push([a[0] + (q[0] - a[0]) * k / (n + 1), a[1] + (q[1] - a[1]) * k / (n + 1)]); });
  for (const o of steps.flatMap(s => s.op.t === 'multi' ? s.op.ops : [s.op])) { if (o.t === 'rm') { if (o.x !== undefined && o.z !== undefined) at.push([o.x, o.z]); else loose = true; } else if (o.t === 'road' || o.t === 'road2' || o.t === 'bend') run(o.p); else if ('e' in o) { if (o.e >= OUT) streets.push(o.e); } else if ('x' in o) at.push([o.x, o.z]); } return { pts: at, streets, loose };
}
/** Rewrite a city made on an earlier, smaller map so its street changes land on the same streets of this one. */
export function translate(d: any, net: RawNet, was: Was): any {
  if (!d || typeof d !== 'object' || !Array.isArray(d.steps) || d.map === Game.map || !Object.hasOwn(was, d.map || FIRST)) return d; const { n, e: E, same = [], len = {} } = was[d.map || FIRST], T = new Map(E.map(q => [q[0], Array.from({ length: (q.length - 1) / 3 }, (_, i) => q.slice(1 + i * 3, 4 + i * 3))])), n0 = net.edges.length, own = (e: number) => e >= n && e < OUT;
  /** The pieces a street became, in order along it. */
  const now = (e: number) => { const l = T.get(e); if (l) return l; let a = 0, b = same.length / 3 - 1; while (a <= b) { const m = (a + b) >> 1, i = e - same[m * 3]; if (i < 0) b = m - 1; else if (i >= same[m * 3 + 2]) a = m + 1; else return [[same[m * 3 + 1] + i, 0, 1]]; } return []; };
  /** The piece a car is on just before a junction, or just after it, as the old street runs. Small streets have no line here: then it is the last or the first piece. */
  const piece = (l: number[][], x: number, z: number, before: boolean) => { const on = l.filter(c => { if (c[0] >= OUT) return false; const p = pts(net.edges[c[0]][9]), q = project(p, x, z), L = lineLen(p), s = c[2] < 0 ? L - q.s : q.s, e = Math.min(3, L / 2); return q.d < 5 && (before ? s >= e : L - s >= e); }), small = l.filter(c => c[0] >= OUT), k = on.length ? on : small.length ? small : l; return k[before ? k.length - 1 : 0]; };
  const one = (o: any): any[] => { if (!o || typeof o !== 'object') return [o]; if (o.t === 'multi' && Array.isArray(o.ops)) return [{ ...o, ops: o.ops.flatMap(one) }];
    if (o.t === 'turns' && Array.isArray(o.ban)) { const arc = (a: number, leaves: boolean) => { const q = a >> 1, back = (a & 1) === 1; if (own(q)) return (q - n + n0) * 2 + (a & 1); const l = now(q); if (!l.length) return -1; const b = piece(l, o.x, o.z, leaves === back); return b[0] * 2 + (b[2] < 0 ? 1 - (a & 1) : a & 1); }; return [{ ...o, ban: o.ban.map((b: any) => [arc(b?.[0], false), arc(b?.[1], true)]).filter((b: number[]) => b[0] >= 0 && b[1] >= 0) }]; }
    if (!['dir', 'close', 'walk', 'rip', 'lanes'].includes(o.t) || !Number.isFinite(o.e)) return [o]; if (own(o.e)) return [{ ...o, e: o.e - n + n0 }]; const all = now(o.e), l = all.filter(c => !Array.isArray(o.r) || c[1] >= o.r[0] && c[1] <= o.r[1] || all.length === 1);
    return l.map(c => { const { r, ...q } = o; if (Array.isArray(r) && all.length === 1) { const L = c[0] < OUT ? net.edges[c[0]][5] : len[c[0]] ?? r[1]; q.r = c[2] > 0 ? r : [L - r[1], L - r[0]]; } return { ...q, e: c[0], ...(o.t === 'dir' ? { d: o.d * c[2] || 0 } : {}) }; }); };
  return { ...d, map: Game.map, steps: d.steps.map((s: any) => { const l = one(s?.op); return { ...s, op: l.length === 1 ? l[0] : { t: 'multi', ops: l } }; }) };
}
export class Game {
  /** Name of the map in use; base.json says so from the airport map on. */
  static map = 'osm-2026-12-22-outer';
  steps: Step[] = []; redoS: Step[] = []; name = 'My Bengaluru'; from: From | null = null;
  /** Set while looking at someone else's city: nothing can be changed. */
  visit: { title: string; by: string; n: number } | null = null;
  /** The player's own city, held in memory while they visit another. */
  private own: { steps: Step[]; redoS: Step[]; name: string; from: From | null; kept: string } | null = null;
  /** The changes as they were when last published. Cities are kept only by publishing; nothing is stored in the browser. */
  private kept = '[]';
  mark() { return JSON.stringify(this.steps); }
  published(mark: string) { forgetOld(); if (this.own) this.own.kept = mark; else this.kept = mark; }
  /** True when closing the page would lose changes. */
  get unpublished() { const o = this.own; return o ? JSON.stringify(o.steps) !== o.kept : this.mark() !== this.kept; }
  do(op: Op, label: string) { this.steps.push({ op, label }); this.redoS = []; }
  undo() { const s = this.steps.pop(); if (s) this.redoS.push(s); return s; }
  redo() { const s = this.redoS.pop(); if (s) this.steps.push(s); return s; }
  /** Current state derived from the list of changes. */
  derive(net: RawNet, byId: { get(id: string): Bld | undefined }) {
    const missing: string[] = [], gone = new Set<string>(), roads: Road[] = [], edgeOps: EdgeOp[] = [], turns: TurnOp[] = [], placed: Placed[] = [], zones: Record<number, [number, number]> = {};
    const near = (x: number, z: number) => { let b = 0, d = 1e18; net.zones.forEach((q, i) => { const e = (q[0] / 10 - x) ** 2 + (q[1] / 10 - z) ** 2; if (e < d) { d = e; b = i; } }); return b; }, bump = (x: number, z: number, h: number, j: number) => { if (!h && !j) return; const i = near(x, z), q = zones[i] ||= [0, 0]; q[0] += h; q[1] += j; };
    const rm = (id: string) => { const b = byId.get(id); if (!b) { missing.push(id); return; } if (gone.has(id)) return; gone.add(id); const v = b.area * b.h / 1000, q = net.zones[near(b.c[0], b.c[1])], s = q[2] / (q[2] + q[3] || 1); bump(b.c[0], b.c[1], -v * s, -v * (1 - s)); };
    for (const op of this.steps.flatMap(s => s.op.t === 'multi' ? s.op.ops : [s.op])) switch (op.t) {
      case 'rm': rm(op.id); break;
      case 'dir': case 'close': case 'walk': case 'rip': case 'lanes': edgeOps.push(op); break;
      case 'turns': turns.push(op); break;
      case 'road': op.rm.forEach(rm); roads.push({ kind: op.fly ? 'fly' : 'avenue', p: op.p }); break;
      case 'road2': op.rm.forEach(rm); roads.push({ kind: op.kind, p: op.p }); break;
      case 'bend': op.rm.forEach(rm); if (roads[op.n]) roads[op.n] = { kind: roads[op.n].kind, p: op.p }; break;
      case 'place': { const p = PIECES[op.k]; placed.push({ k: op.k, x: op.x, z: op.z, r: op.r, n: placed.length, dead: false }); bump(op.x, op.z, p.home, p.job); break; }
      case 'design': { const q: Placed = { k: 'custom', x: op.x, z: op.z, r: op.r, name: op.name, parts: op.parts, n: placed.length, dead: false }, p = about(q); placed.push(q); bump(q.x, q.z, p.home, p.job); break; }
      case 'redesign': { const q = placed[op.n]; if (!q || q.dead) break; const a = about(q); q.k = 'custom'; q.name = op.name; q.parts = op.parts; const b = about(q); bump(q.x, q.z, b.home - a.home, b.job - a.job); break; }
      case 'rmp': { const q = placed[op.n]; if (q && !q.dead) { q.dead = true; const p = about(q); bump(q.x, q.z, -p.home, -p.job); } }
    }
    for (const [i, q] of Object.entries(zones)) if (Math.abs(q[0]) + Math.abs(q[1]) < .05) delete zones[+i];
    return { gone, roads, edgeOps, turns, placed, zones, /** removed buildings whose part of the map has not loaded yet */ missing };
  }
  data() { return { v: 1, map: Game.map, steps: this.steps, name: this.name, from: this.from }; }
  /** Back to today's city. */
  fresh() { this.steps = []; this.redoS = []; this.name = 'My Bengaluru'; this.from = null; this.kept = '[]'; }
  /** Look at someone else's city; the player's own waits in memory. */
  see(v: NonNullable<Game['visit']>, d: any) { const { steps, redoS, name, from, kept } = this; if (!this.load(d)) return false; this.own ||= { steps, redoS, name, from, kept }; this.visit = v; this.kept = this.mark(); return true; }
  leave() { const o = this.own; this.visit = this.own = null; if (o) Object.assign(this, o); else this.fresh(); }
  /** Carry on from the visited city. It takes the place of the player's own. */
  remix() { const v = this.visit; if (!v) return; if (v.n) this.from = { ...v }; this.name = `${v.title} remix`.slice(0, 60); this.visit = this.own = null; }
  /** Set once the map has loaded, so cities from earlier maps can be translated. */
  static net: RawNet | null = null; static was: Was | null = null;
  /** Call before loading a city: fetches what is needed to translate it if it was made on an earlier map. */
  static async ready(d: any) { if (d && typeof d === 'object' && d.map !== Game.map && !Game.was) { const r = await fetch('./map/old.json'); if (r.ok) Game.was = await r.json(); } return d; }
  load(d: any) { if (Game.net && Game.was) d = translate(d, Game.net, Game.was); else if (d && d.map !== Game.map && Game.net) return false; if (!d || d.v !== 1 || !Array.isArray(d.steps)) return false;
    if (d.steps.length > 5000) return false; const num = Number.isFinite, at = (v: any) => num(v) && Math.abs(v) < LIM, line = (p: any) => Array.isArray(p) && p.length > 1 && p.length < 400 && p.every((q: any) => at(q?.[0]) && at(q?.[1])), rng = (r: any) => r === undefined || Array.isArray(r) && num(r[0]) && num(r[1]), ids = (r: any) => Array.isArray(r) && r.every((x: any) => typeof x === 'string');
    const ok = (o: any): boolean => { switch (o?.t) { case 'rm': return typeof o.id === 'string' && (o.x === undefined && o.z === undefined || at(o.x) && at(o.z)); case 'dir': return num(o.e) && [-1, 0, 1].includes(o.d) && rng(o.r); case 'close': case 'walk': case 'rip': return num(o.e) && rng(o.r); case 'lanes': return num(o.e) && o.l >= 1 && o.l <= 8 && rng(o.r); case 'turns': return at(o.x) && at(o.z) && Array.isArray(o.ban) && o.ban.every((b: any) => num(b?.[0]) && num(b?.[1])); case 'road': return line(o.p) && ids(o.rm); case 'road2': return Object.hasOwn(ROADS, o.kind) && line(o.p) && ids(o.rm); case 'bend': return num(o.n) && line(o.p) && ids(o.rm); case 'place': return Object.hasOwn(PIECES, o.k) && at(o.x) && at(o.z) && num(o.r); case 'design': case 'redesign': { const c = clean(o.parts); if (!c || typeof o.name !== 'string' || o.name.length > 60 || !(o.t === 'design' ? at(o.x) && at(o.z) && num(o.r) : num(o.n))) return false; o.parts = c; return true; } case 'rmp': return num(o.n); case 'multi': return Array.isArray(o.ops) && o.ops.every((q: any) => q?.t !== 'multi' && ok(q)); default: return false; } };
    if (!d.steps.every((s: any) => s && typeof s.label === 'string' && ok(s.op))) return false; this.steps = d.steps.map((s: any) => ({ op: s.op, label: s.label })); /* older saves also held prices */ this.redoS = []; this.name = typeof d.name === 'string' && d.name.trim() ? d.name.slice(0, 60) : 'My Bengaluru'; const f = d.from; this.from = f && Number.isInteger(f.n) && f.n > 0 && typeof f.title === 'string' && typeof f.by === 'string' ? { n: f.n, title: f.title.slice(0, 80), by: f.by.slice(0, 40) } : null; return true; }
  code() { return pack(this.data()); }
  async fromCode(c: string) { return this.load(await Game.ready(await unpack(c))); }
}
export const footprint = (k: string, x: number, z: number, r: number): P2[] => { const p = PIECES[k], c = Math.cos(r), s = Math.sin(r); return ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as P2[]).map(([u, v]) => [x + u * p.w / 2 * c - v * p.d / 2 * s, z + u * p.w / 2 * s + v * p.d / 2 * c]); };
export { area };
