import { area, P2 } from './geo'; import type { Bld } from './world'; import type { RawNet } from './traffic/engine'; import { clean, OVER, ringOf, settle, totals, PARTS, type Part } from './parts'; import { pack, unpack, type From } from './share'; import { ROADS, type EdgeOp, type Kind, type Road, type TurnOp } from './topo';
export type Op = { t: 'rm'; id: string } | EdgeOp | ({ t: 'turns' } & TurnOp) | { t: 'road2'; kind: Kind; p: P2[]; rm: string[] } | { t: 'bend'; n: number; p: P2[]; rm: string[] }
  | { t: 'road'; a: number; b: number; p: P2[]; fly: boolean; rm: string[]; len: number } // first-version saves
  | { t: 'place'; k: string; x: number; z: number; r: number } | { t: 'design'; x: number; z: number; r: number; name: string; parts: Part[] } | { t: 'redesign'; n: number; name: string; parts: Part[] } | { t: 'rmp'; n: number } | { t: 'multi'; ops: Op[] };
export interface Step { op: Op; cost: number; label: string }
/** Buildable pieces: size in metres, cost in crore rupees, homes/jobs in thousand m3 of building volume. */
export const PIECES: Record<string, { name: string; w: number; d: number; cost: number; home: number; job: number; green: number }> = {
  tree: { name: 'Rain tree', w: 6, d: 6, cost: .02, home: 0, job: 0, green: 60 }, park: { name: 'Pocket park', w: 36, d: 28, cost: 3, home: 0, job: 0, green: 1000 }, lake: { name: 'Pond', w: 44, d: 32, cost: 6, home: 0, job: 0, green: 1400 },
  house: { name: 'Bungalow', w: 13, d: 11, cost: 2, home: 1, job: 0, green: 0 }, flats: { name: 'Apartments', w: 26, d: 16, cost: 28, home: 11, job: 0, green: 0 }, shops: { name: 'Shop row', w: 32, d: 11, cost: 6, home: 0, job: 3, green: 0 }, office: { name: 'Office tower', w: 28, d: 28, cost: 90, home: 0, job: 42, green: 0 }, temple: { name: 'Temple', w: 24, d: 18, cost: 12, home: 0, job: .5, green: 0 } };
/** Something standing on the map: a ready-made piece, or a design made of blocks (k = 'custom'). */
export interface Placed { k: string; x: number; z: number; r: number; n: number; dead: boolean; name?: string; parts?: Part[] }
export const about = (p: Pick<Placed, 'k' | 'name' | 'parts'>) => p.parts ? { name: p.name || 'Your building', ...totals(p.parts) } : { ...PIECES[p.k], top: 0, area: 0 };
/** Ground outlines of a placed thing; `low` blocks stand on the ground, the others pass overhead. */
export const outlines = (p: Pick<Placed, 'k' | 'x' | 'z' | 'r' | 'parts'>): { ring: P2[]; low: boolean; flat: boolean }[] => { if (!p.parts) return [{ ring: footprint(p.k, p.x, p.z, p.r), low: true, flat: false }]; const { y } = settle(p.parts); return p.parts.map((q, i) => ({ ring: ringOf(q, p.x, p.z, p.r), low: y[i] < OVER, flat: PARTS[q.k].flat })); };
/** A building being worked on; kept with the save so a reload does not lose it. */
export interface Draft { n?: number; x: number; z: number; r: number; name: string; parts: Part[] }
export const START = 500;
export const demolishCost = (b: Bld) => { const floors = Math.max(1, Math.round(b.h / 3.4)); return Math.max(.2, b.area * 1e-2 + b.area * floors * 4e-3) * (b.heritage ? 10 : 1); }; // land at Rs 1 lakh/m2 plus Rs 40,000 per m2 of floor
export const roadCost = (len: number, k: Kind) => len / 1000 * ROADS[k].rate;
export const money = (c: number) => { const a = Math.abs(c), s = c < 0 ? '−' : ''; return a < .1 && a > 0 ? `${s}₹${Math.round(a * 100)} lakh` : `${s}₹${a.toLocaleString('en-IN', { maximumFractionDigits: a < 20 ? 1 : 0 })} Cr`; };
const KEY = 'namma-sandbox-v1', SHELF = 'namma-cities-v1', LIM = 2e4;
/** Another city of the player's, put away while they work on the current one. */
export interface Stored { id: string; at: number; data: ReturnType<Game['data']> }
export class Game {
  steps: Step[] = []; redoS: Step[] = []; earned = 0; days = 0; free = false; hour = 9; weekend = false; draft: Draft | null = null; name = 'My Bengaluru'; from: From | null = null;
  /** Set while looking at someone else's city: nothing is saved and nothing can be changed. */
  visit: { title: string; by: string; n: number } | null = null;
  get cash() { return START + this.earned - (this.free ? 0 : this.steps.reduce((s, x) => s + x.cost, 0)); }
  can(c: number) { return this.free || c <= this.cash; }
  do(op: Op, cost: number, label: string) { this.steps.push({ op, cost, label }); this.redoS = []; this.save(); }
  undo() { const s = this.steps.pop(); if (s) { this.redoS.push(s); this.save(); } return s; }
  redo() { const s = this.redoS[this.redoS.length - 1]; if (s && this.can(s.cost)) { this.redoS.pop(); this.steps.push(s); this.save(); return s; } }
  /** Current state derived from the list of changes. */
  derive(net: RawNet, byId: Map<string, Bld>) {
    const gone = new Set<string>(), roads: Road[] = [], edgeOps: EdgeOp[] = [], turns: TurnOp[] = [], placed: Placed[] = [], zones: Record<number, [number, number]> = {};
    const near = (x: number, z: number) => { let b = 0, d = 1e18; net.zones.forEach((q, i) => { const e = (q[0] / 10 - x) ** 2 + (q[1] / 10 - z) ** 2; if (e < d) { d = e; b = i; } }); return b; }, bump = (x: number, z: number, h: number, j: number) => { if (!h && !j) return; const i = near(x, z), q = zones[i] ||= [0, 0]; q[0] += h; q[1] += j; };
    const rm = (id: string) => { const b = byId.get(id); if (!b || gone.has(id)) return; gone.add(id); const v = b.area * b.h / 1000, q = net.zones[near(b.c[0], b.c[1])], s = q[2] / (q[2] + q[3] || 1); bump(b.c[0], b.c[1], -v * s, -v * (1 - s)); };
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
    return { gone, roads, edgeOps, turns, placed, zones };
  }
  data() { return { v: 1, map: 'osm-2026-12-22', steps: this.steps, earned: this.earned, days: this.days, free: this.free, hour: this.hour, weekend: this.weekend, draft: this.draft, name: this.name, from: this.from }; }
  /** Back to today's city. */
  fresh() { this.steps = []; this.redoS = []; this.earned = this.days = 0; this.free = false; this.draft = null; this.name = 'My Bengaluru'; this.from = null; }
  // ---- several cities
  others(): Stored[] { try { const l = JSON.parse(localStorage.getItem(SHELF) || '[]'); return Array.isArray(l) ? l.filter(c => c && typeof c.id === 'string' && c.data && Array.isArray(c.data.steps)) : []; } catch { return []; } }
  private shelve(l: Stored[]) { try { localStorage.setItem(SHELF, JSON.stringify(l)); return true; } catch { return false; } }
  /** Put the saved city away so another can take its place. False means there was no room, and nothing changed. */
  private stash(drop = '') { let d: any = null; try { d = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { return false; } const l = this.others().filter(c => c.id !== drop); if (d && Array.isArray(d.steps) && (d.steps.length || d.draft)) l.unshift({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), at: Date.now(), data: d }); return this.shelve(l); }
  /** Start a new city, or continue from the visited one. The current city is kept. */
  begin(remix: boolean) { const v = this.visit, was = localStorage.getItem(SHELF); if (!v) this.save(); if (!this.stash()) return false; if (remix && v) { this.from = v.n ? { ...v } : this.from; this.name = `${v.title} remix`.slice(0, 60); this.earned = this.steps.reduce((s, x) => s + x.cost, 0); this.days = 0; this.draft = null; this.redoS = []; } else this.fresh(); this.visit = null; if (this.save()) return true; if (was === null) localStorage.removeItem(SHELF); else this.shelve(JSON.parse(was)); return false; }
  swap(id: string) { const c = this.others().find(c => c.id === id); if (!c) return false; if (!this.visit) this.save(); const was = localStorage.getItem(SHELF)!; if (!this.stash(id)) return false; this.visit = null; if (this.load(c.data) && this.save()) return true; this.shelve(JSON.parse(was)); this.restore(); return false; }
  forget(id: string) { return this.shelve(this.others().filter(c => c.id !== id)); }
  save() { if (this.visit) return true; try { localStorage.setItem(KEY, JSON.stringify(this.data())); return true; } catch { return false; } }
  load(d: any) { if (!d || d.v !== 1 || !Array.isArray(d.steps)) return false;
    if (d.steps.length > 5000) return false; const num = Number.isFinite, at = (v: any) => num(v) && Math.abs(v) < LIM, line = (p: any) => Array.isArray(p) && p.length > 1 && p.length < 400 && p.every((q: any) => at(q?.[0]) && at(q?.[1])), rng = (r: any) => r === undefined || Array.isArray(r) && num(r[0]) && num(r[1]), ids = (r: any) => Array.isArray(r) && r.every((x: any) => typeof x === 'string');
    const ok = (o: any): boolean => { switch (o?.t) { case 'rm': return typeof o.id === 'string'; case 'dir': return num(o.e) && [-1, 0, 1].includes(o.d) && rng(o.r); case 'close': case 'walk': case 'rip': return num(o.e) && rng(o.r); case 'lanes': return num(o.e) && o.l >= 1 && o.l <= 8 && rng(o.r); case 'turns': return at(o.x) && at(o.z) && Array.isArray(o.ban) && o.ban.every((b: any) => num(b?.[0]) && num(b?.[1])); case 'road': return line(o.p) && ids(o.rm); case 'road2': return Object.hasOwn(ROADS, o.kind) && line(o.p) && ids(o.rm); case 'bend': return num(o.n) && line(o.p) && ids(o.rm); case 'place': return Object.hasOwn(PIECES, o.k) && at(o.x) && at(o.z) && num(o.r); case 'design': case 'redesign': { const c = clean(o.parts); if (!c || typeof o.name !== 'string' || o.name.length > 60 || !(o.t === 'design' ? at(o.x) && at(o.z) && num(o.r) : num(o.n))) return false; o.parts = c; return true; } case 'rmp': return num(o.n); case 'multi': return Array.isArray(o.ops) && o.ops.every((q: any) => q?.t !== 'multi' && ok(q)); default: return false; } };
    if (!d.steps.every((s: any) => s && num(s.cost) && s.cost >= 0 && typeof s.label === 'string' && ok(s.op))) return false; this.steps = d.steps; this.redoS = []; this.earned = +d.earned || 0; this.days = +d.days || 0; this.free = !!d.free; this.hour = Number.isFinite(d.hour) ? d.hour : 9; this.weekend = !!d.weekend; const q = d.draft, c = q && clean(q.parts); this.draft = c && num(q.x) && num(q.z) && num(q.r) ? { n: num(q.n) ? q.n : undefined, x: q.x, z: q.z, r: q.r, name: String(q.name || '').slice(0, 60), parts: c } : null; this.name = typeof d.name === 'string' && d.name.trim() ? d.name.slice(0, 60) : 'My Bengaluru'; const f = d.from; this.from = f && Number.isInteger(f.n) && f.n > 0 && typeof f.title === 'string' && typeof f.by === 'string' ? { n: f.n, title: f.title.slice(0, 80), by: f.by.slice(0, 40) } : null; return true; }
  restore() { try { const s = localStorage.getItem(KEY); return s ? this.load(JSON.parse(s)) : false; } catch { return false; } }
  code() { return pack({ ...this.data(), draft: null }); }
  async fromCode(c: string) { return this.load(await unpack(c)); }
}
export const footprint = (k: string, x: number, z: number, r: number): P2[] => { const p = PIECES[k], c = Math.cos(r), s = Math.sin(r); return ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as P2[]).map(([u, v]) => [x + u * p.w / 2 * c - v * p.d / 2 * s, z + u * p.w / 2 * s + v * p.d / 2 * c]); };
export { area };
