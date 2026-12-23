// Finding places by name, forgiving about spelling: "marathalli", "koramangla" and "bannerughatta" all work.
/** Name, what it is, x and z in decimetres, how many metres to show, Kannada name, the area it is in, other names it answers to. */
export type Place = [string, string, number, number, number, string | 0, string | 0, string[]?];
export const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’'`.]/g, '').replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
/** Spelling variants of Indian names mostly differ in h, doubled letters and a few vowels. */
export const bones = (s: string) => s.replace(/ /g, '').replace(/ph/g, 'f').replace(/w/g, 'v').replace(/oo/g, 'u').replace(/ee/g, 'i').replace(/h/g, '').replace(/(.)\1+/g, '$1');
/** Letters to change to turn a into b, or into the start of b. */
function off(a: string, b: string, whole = false) { let p = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; } return whole ? p[b.length] : Math.min(...p); }
const RANK: Record<string, number> = { Area: 0, Airport: 0, 'Metro station': 3, Lake: 5, 'Shopping mall': 5, 'Railway station': 5, Street: 6, Park: 6, Hospital: 7, College: 7, University: 7, Temple: 8 };
export class Finder {
  private l: { p: Place; n: string; b: string; w: number }[];
  constructor(list: Place[]) { this.l = list.flatMap(p => [p[0], ...(p[7] || [])].map(name => { const n = plain(name); return { p, n, b: bones(n), w: (RANK[p[1]] ?? 10) + Math.min(6, n.length / 8) - Math.min(4, p[4] / 700) }; })); }
  search(text: string, max = 8): Place[] {
    const q = plain(text); if (!q) return []; const t = q.split(' '), b = bones(q), hit: { p: Place; s: number }[] = [], add = (x: Finder['l'][0], s: number) => hit.push({ p: x.p, s: s + x.w });
    for (const x of this.l) { const k = x.n; if (x.p[1] === 'Area' && b.length > 5 && k !== q && Math.abs(x.b.length - b.length) < 2 && off(b, x.b, true) < 2) { add(x, 5); continue; } if (k === q) add(x, 0); else if (k.startsWith(q)) add(x, k[q.length] === ' ' ? 9 : 14); else if (t.every(w => (' ' + k).includes(' ' + w))) add(x, 26); else if (x.p[5] && x.p[5].startsWith(text.trim())) add(x, 14); else if (q.length > 2 && x.b.startsWith(b)) add(x, x.b === b ? 12 : 30); else if (q.length > 3 && k.includes(q)) add(x, 44); }
    if (hit.length < 3 && b.length > 4) { const seen = new Set(hit.map(h => h.p)), lim = b.length > 8 ? 2 : 1; for (const x of this.l) if (!seen.has(x.p) && x.b[0] === b[0]) { const d = off(b, x.b.slice(0, b.length + 2)); if (d <= lim) add(x, 40 + d * 14); } }
    return [...new Set(hit.sort((a, c) => a.s - c.s || a.p[0].length - c.p[0].length).map(h => h.p))].slice(0, max);
  }
  named(names: string[]) { return names.map(n => this.l.find(x => x.p[1] === 'Area' && x.p[0] === n || x.p[1] === 'Airport' && x.n === plain(n))?.p).filter((p): p is Place => !!p); }
}
