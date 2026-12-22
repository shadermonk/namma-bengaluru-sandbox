// Publishing: a city is a short code. Codes travel in links, and published cities are public posts (issues) in the GitHub repo.
import type { Step } from './game';
export const REPO = 'shadermonk/namma-bengaluru-sandbox', SITE = 'https://shadermonk.github.io/namma-bengaluru-sandbox/', LABEL = 'city';
/** Where links to this game should point: this copy when it is on the open web, else the public site. */
export const home = (l: Pick<Location, 'origin' | 'pathname' | 'hostname'>) => /(^|\.)github\.io$|^localhost$/.test(l.hostname) ? l.origin + l.pathname : SITE;
/** What a remix was made from. */
export interface From { n: number; title: string; by: string }
export interface City { n: number; title: string; by: string; note: string; code: string; from: number; likes: number; at: number; url: string }
const MAXRAW = 4e6; // unpacked size limit, so a hostile code cannot fill the memory
export async function pack(d: unknown) { const s = new Blob([JSON.stringify(d)]).stream().pipeThrough(new CompressionStream('deflate-raw')), b = new Uint8Array(await new Response(s).arrayBuffer()); let t = ''; for (const x of b) t += String.fromCharCode(x); return 'BLR1.' + btoa(t).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
export async function unpack(c: string): Promise<unknown> {
  try { c = c.replace(/\s+/g, ''); if (!c.startsWith('BLR1.')) return null; const b = Uint8Array.from(atob(c.slice(5).replace(/-/g, '+').replace(/_/g, '/')), x => x.charCodeAt(0)), rd = new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(), dec = new TextDecoder(); let n = 0, t = '';
    for (;;) { const { done, value } = await rd.read(); if (done) break; n += value.length; if (n > MAXRAW) { void rd.cancel().catch(() => {}); return null; } t += dec.decode(value, { stream: true }); } return JSON.parse(t + dec.decode()); } catch { return null; }
}
/** A pasted code, link to a city, or link carrying a code. */
export function readLink(s: string): { n: number } | { code: string } | null { s = s.trim(); const n = /#city=(\d{1,9})\b/.exec(s) || /\/issues\/(\d{1,9})\b/.exec(s); if (n) return { n: +n[1] }; const c = /BLR1\.[\w+/=\s-]+/.exec(s); return c ? { code: c[0] } : null; }
export const cityLink = (base: string, n: number) => `${base}#city=${n}`;
export const codeLink = (base: string, code: string) => `${base}#code=${code}`;
/** GitHub's form, filled in. Very long cities do not fit in a web address, so then the player pastes the code. */
export function publishUrl(o: { title: string; note: string; code: string; from: From | null }) {
  const q = new URLSearchParams({ template: 'city.yml', title: o.title }); if (o.note) q.set('about', o.note); if (o.from) q.set('based', `#${o.from.n}`); const url = () => `https://github.com/${REPO}/issues/new?${q}`; q.set('code', o.code); if (url().length < 7500) return { url: url(), paste: false }; q.delete('code'); return { url: url(), paste: true };
}
export const MAXCODE = 60000; // a GitHub post holds 65,536 characters
/** Read a GitHub post back into a city. Anything that is not one gives null. */
export function parseIssue(i: any): City | null {
  if (!i || i.pull_request || i.state !== 'open' || typeof i.body !== 'string' || !Number.isInteger(i.number)) return null; const body = i.body.replace(/\r/g, ''), part = (h: string) => { const m = new RegExp(`(?:^|\\n)### ${h}\\s*\\n([\\s\\S]*?)(?=\\n### |$)`).exec(body); const t = m ? m[1].trim() : ''; return t === '_No response_' ? '' : t; };
  const c = /BLR1\.[\w+/=-]+/.exec(part('City code')); if (!c) return null; const f = /#(\d{1,9})\b/.exec(part('Remix of')); return { n: i.number, title: String(i.title || 'Untitled city').slice(0, 80), by: String(i.user?.login || 'unknown').slice(0, 40), note: part('About this city').slice(0, 400), code: c[0], from: f ? +f[1] : 0, likes: Number(i.reactions?.['+1']) || 0, at: Date.parse(i.created_at) || 0, url: `https://github.com/${REPO}/issues/${i.number}` };
}
export class ShareError extends Error {}
async function api(path: string) { let r: Response; try { r = await fetch(`https://api.github.com/repos/${REPO}/${path}`, { headers: { Accept: 'application/vnd.github+json' } }); } catch { throw new ShareError('offline'); } if (r.status === 403 || r.status === 429) throw new ShareError('busy'); if (r.status === 404 || r.status === 410) throw new ShareError('gone'); if (!r.ok) throw new ShareError('offline'); return r; }
/** One page of the gallery, newest or most liked first. */
export async function listCities(sort: 'new' | 'liked', page = 1): Promise<{ cities: City[]; more: boolean }> { const r = await api(`issues?labels=${LABEL}&state=open&per_page=24&page=${page}&direction=desc&sort=${sort === 'new' ? 'created' : 'reactions-%2B1'}`), j = await r.json(); return { cities: (Array.isArray(j) ? j : []).map(parseIssue).filter((c): c is City => !!c), more: /rel="next"/.test(r.headers.get('link') || '') }; }
export async function getCity(n: number): Promise<City> { const i = await (await api(`issues/${n}`)).json(), c = parseIssue(i); if (!c || !(i.labels || []).some((l: any) => l?.name === LABEL)) throw new ShareError('gone'); return c; }
export const why = (e: unknown) => e instanceof ShareError && e.message === 'busy' ? 'GitHub is limiting requests from your network. Try again in an hour.' : e instanceof ShareError && e.message === 'gone' ? 'That city is no longer published.' : 'Could not reach GitHub. Check your connection.';
/** Plain-language count of what a player changed. */
export function summary(steps: Step[]) {
  let rm = 0, road = 0, put = 0, rule = 0; for (const o of steps.flatMap(s => s.op.t === 'multi' ? s.op.ops : [s.op])) { if (o.t === 'rm') rm++; else if (o.t === 'road' || o.t === 'road2') { road++; rm += o.rm.length; } else if (o.t === 'place' || o.t === 'design') put++; else if (o.t === 'rmp') put--; else if (o.t === 'dir' || o.t === 'close' || o.t === 'walk' || o.t === 'rip' || o.t === 'lanes' || o.t === 'turns') rule++; }
  const p = (n: number, a: string, b: string) => n > 0 ? [`${n} ${n === 1 ? a : b}`] : []; return [...p(put, 'thing built', 'things built'), ...p(road, 'new road', 'new roads'), ...p(rule, 'street change', 'street changes'), ...p(rm, 'building removed', 'buildings removed')].join(', ') || 'No changes yet';
}
