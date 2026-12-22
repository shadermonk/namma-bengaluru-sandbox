// Names and facts: which neighbourhood or grounds a point is in, and what to say about a building.
import { inRing, pts, type P2 } from './geo';
export interface Facts { u?: string; kn?: string; d?: string; y?: string; a?: string; h?: string; s?: string; o?: string; f?: number; w?: string; g?: 1; i?: [string, string][] }
export interface RawPlaces { spots: [string, string, number[], number, Facts][]; hoods: [string, number, number, number, string | 0][] }
export interface Spot { name: string; use: string; ring: P2[]; area: number; f: Facts; box: [number, number, number, number] }
export interface Hood { name: string; kn: string; x: number; z: number; w: number }
const MINOR = /^(Homes|Offices and shops|Shops|Building site|Hotel|Apartments|Government office)$/;
export class Places {
  /** Facts about buildings, filled in as the map loads. */
  b: Record<string, Facts> = {}; private large: Spot[]; private some = new Map<object, Spot[]>(); hoods: Hood[];
  private static read = (l: RawPlaces['spots']) => l.map(([name, use, r, area, f]) => { const ring = pts(r), X = ring.map(p => p[0]), Z = ring.map(p => p[1]); return { name, use, ring, area, f, box: [Math.min(...X), Math.min(...Z), Math.max(...X), Math.max(...Z)] } as Spot; });
  constructor(d: RawPlaces) { this.large = Places.read(d.spots); this.hoods = d.hoods.map(([name, x, z, k, kn]) => ({ name, kn: kn || '', x: x / 10, z: z / 10, w: [.72, .85, 1][k] })); }
  /** Facts and smaller grounds come and go with the map's tiles. */
  add(t: { f?: Record<string, unknown>; p?: unknown[] }) { Object.assign(this.b, t.f); this.some.set(t, Places.read((t.p || []) as RawPlaces['spots'])); }
  drop(t: { f?: Record<string, unknown> }) { for (const k in t.f) delete this.b[k]; this.some.delete(t); }
  /** Smallest named grounds around a point; `min` skips small ones.  */
  spot(x: number, z: number, big = false) { let b: Spot | null = null; for (const l of [this.large, ...this.some.values()]) for (const s of l) if ((!b || s.area < b.area) && (!big || s.area > 4000 && !MINOR.test(s.use)) && x >= s.box[0] && x <= s.box[2] && z >= s.box[1] && z <= s.box[3] && inRing(s.ring, x, z)) b = s; return b; }
  /** Nearest neighbourhood. Bengaluru has no agreed borders between them, so this is a best guess. */
  hood(x: number, z: number) { let b = this.hoods[0], d = 1e9; for (const h of this.hoods) { const e = Math.hypot(h.x - x, h.z - z) * h.w; if (e < d) { d = e; b = h; } } return b; }
}
const DAY: Record<string, string> = { Mo: 'Mon', Tu: 'Tue', We: 'Wed', Th: 'Thu', Fr: 'Fri', Sa: 'Sat', Su: 'Sun', PH: 'holidays', off: 'closed' };
export const hoursText = (h: string) => h === '24/7' ? 'Always open' : h.replace(/\b(Mo|Tu|We|Th|Fr|Sa|Su|PH|off)\b/g, m => DAY[m]).replace(/\s*-\s*/g, ' to ').replace(/;\s*/g, ', ');
export const sizeText = (m2: number) => m2 >= 1e4 ? `${(m2 / 4046.86).toFixed(m2 > 4e5 ? 0 : 1)} acres` : `${Math.round(m2).toLocaleString('en-IN')} m²`;
