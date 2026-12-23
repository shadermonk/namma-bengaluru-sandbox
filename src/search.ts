// The search button at the top: it opens into a box with suggestions, and choosing one flies there.
import { Finder, plain, type Place } from './find'; import { asksHere, canLocate, locate } from './here'; import { big, ICON, PIC, picFor, svg } from './hud';
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const FIRST = ['Whitefield', 'Marathahalli', 'Electronic City', 'Bannerughatta', 'Hebbal', 'Koramangala', 'Yelahanka', 'Airport'];
/** The row that asks for the player's position. */
const ME: Place = ['My location', 'Go to where you are now', 0, 0, 0, 0, 0];
export class Search {
  private f: Finder | null = null; private wait: Promise<void> | null = null; private list: Place[] = []; private at = -1; private asked = 0; open = false;
  constructor(private go: (p: Place, me?: boolean) => void, private bounds: number[]) {
    const b = $('findBtn'), i = $<HTMLInputElement>('findIn'), l = $('findList'); b.innerHTML = svg(ICON.find); $('findX').innerHTML = svg(ICON.x);
    b.onclick = () => this.open ? i.focus() : this.show(); $('findX').onclick = () => { this.hide(); b.focus(); }; i.oninput = () => this.draw();
    i.onkeydown = e => { e.stopPropagation(); if (e.key === 'Escape') { e.preventDefault(); this.hide(); b.focus(); } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (this.list.length) this.mark((this.at + (e.key === 'ArrowDown' ? 1 : this.at < 0 ? 0 : -1) + this.list.length) % this.list.length); } else if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); const p = this.list[Math.max(0, this.at)]; if (p) this.pick(p); } };
    l.onpointerdown = e => e.preventDefault(); l.onclick = e => { const o = (e.target as HTMLElement).closest<HTMLElement>('[data-i]'); if (o) this.pick(this.list[+o.dataset.i!]); };
    addEventListener('pointerdown', e => { if (this.open && !(e.target as HTMLElement).closest?.('#find')) this.hide(); }, true);
  }
  show() { this.open = true; $('find').classList.add('on'); document.body.classList.add('finding'); $('findBtn').setAttribute('aria-expanded', 'true'); const i = $<HTMLInputElement>('findIn'); i.hidden = $('findX').hidden = false; i.focus(); i.select(); this.draw(); }
  hide() { this.open = false; this.asked++; $('find').classList.remove('on'); document.body.classList.remove('finding'); $('findBtn').setAttribute('aria-expanded', 'false'); $('findIn').hidden = $('findX').hidden = $('findList').hidden = $('findSay').hidden = true; $('findIn').setAttribute('aria-expanded', 'false'); }
  private load() { return this.wait ||= fetch('./map/find.json').then(r => { if (!r.ok) throw r.status; return r.json(); }).then(d => { this.f = new Finder(d); }).catch(() => { this.wait = null; this.say('Could not load the list of places. Check your connection, then type again.'); throw 0; }); }
  private say(s: string) { $('findSay').textContent = s; $('findSay').hidden = !s || !this.open; }
  private draw() {
    this.asked++; // typing something else drops a position still being looked for
    if (!this.f) { this.say('Loading places…'); void this.load().then(() => { if (this.open) this.draw(); }, () => {}); return; }
    const q = $<HTMLInputElement>('findIn').value.trim(), l = $('findList'); this.list = q ? this.f.search(q) : this.f.named(FIRST); if (canLocate() && (!q || asksHere(plain(q)))) this.list.unshift(ME); this.say(q && !this.list.length ? `Nothing called “${q.slice(0, 40)}” on this map.` : ''); l.hidden = !this.list.length; $('findIn').setAttribute('aria-expanded', String(!l.hidden));
    l.replaceChildren(...this.list.map((p, i) => { const o = document.createElement('li'), t = document.createElement('span'), a = document.createElement('b'), s = document.createElement('small'); o.id = 'find' + i; o.setAttribute('role', 'option'); o.dataset.i = String(i); o.innerHTML = big(PIC[p === ME ? 'here' : p[1] === 'Area' ? 'area' : p[1] === 'Street' ? 'street' : picFor(p[1])]); a.textContent = p[0]; s.textContent = p[1] + (p[6] ? ', ' + p[6] : ''); t.append(a, s); o.append(t); return o; })); this.mark(q && this.list.length ? 0 : -1);
  }
  private mark(i: number) { this.at = i; [...$('findList').children].forEach((o, k) => o.setAttribute('aria-selected', String(k === i))); const n = $('findIn'); if (i >= 0) { n.setAttribute('aria-activedescendant', 'find' + i); $('findList').children[i].scrollIntoView({ block: 'nearest' }); } else n.removeAttribute('aria-activedescendant'); }
  private async here() { const n = ++this.asked; this.say('Finding you… Your browser may ask for permission.'); try { const p = await locate(this.bounds); if (n === this.asked) { $<HTMLInputElement>('findIn').value = ''; this.leave(p, true); } } catch (e) { if (n === this.asked) this.say(String(e)); } }
  private pick(p: Place) { if (p === ME) { void this.here(); return; } $<HTMLInputElement>('findIn').value = p[0]; this.leave(p); }
  private leave(p: Place, me = false) { this.hide(); $('findBtn').focus({ preventScroll: true }); this.go(p, me); }
}
