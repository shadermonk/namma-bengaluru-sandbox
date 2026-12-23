import * as THREE from 'three';
import { Base, Mesher, P2, RawB, RawStrip, RawTile, area, centroid, clipLine, clipRing, hash, inRing, lineLen, obb, pts, rng, segDist } from './geo';
import { OUT, type RawNet } from './traffic/engine'; import { Net, slice, type Small } from './topo'; import { inky, wash } from './ink';

export const C = (h: string) => new THREE.Color(h);
/** Paper, kerb and asphalt shades shared by the map and by what the player builds. */
export const PAPER = '#f3f0e6', WALK = '#e7e4da', TAR = '#77767a';
export const night = { value: 0 }, clock = { value: 0 };
const noise = `float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`;

/** Painted-model material; walls get procedural windows that light up at night. */
export function facadeMaterial() {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true });
  m.onBeforeCompile = s => { s.uniforms.uNight = night;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 ex;varying vec4 vEx;varying float vUp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvEx=ex;vUp=normal.y;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec4 vEx;varying float vUp;uniform float uNight;${noise}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      float glow=0.;
      if(abs(vUp)<.5&&vEx.y>=0.){float k=vEx.z;float seed=vEx.w;bool glass=k>1.5&&k<2.5;
        vec2 cell=glass?vec2(2.4,3.4):vec2(3.1+seed*1.2,3.3);vec2 q=vEx.xy/cell;vec2 f=fract(q),id=floor(q);
        vec2 lo=glass?vec2(.07,.2):vec2(.28,.32),hi=glass?vec2(.93,.92):vec2(.72,.78);vec2 aa=fwidth(q)*.7+.001;
        float w=smoothstep(lo.x-aa.x,lo.x+aa.x,f.x)*(1.-smoothstep(hi.x-aa.x,hi.x+aa.x,f.x))*smoothstep(lo.y-aa.y,lo.y+aa.y,f.y)*(1.-smoothstep(hi.y-aa.y,hi.y+aa.y,f.y));
        float far=clamp(max(aa.x,aa.y)*2.2-.35,0.,1.);float avg=(hi.x-lo.x)*(hi.y-lo.y);w=mix(w,avg,far);if(k>3.5&&k<7.5)w*=.35;if(k>6.5&&k<8.5)w=0.;
        vec3 win=mix(glass?vec3(.36,.56,.68):vec3(.46,.62,.72),vec3(.72,.82,.88),h21(id+seed*17.)*.6);vec2 lo2=lo-vec2(.05,.04),hi2=hi+vec2(.05,.04);float fr=smoothstep(lo2.x-aa.x,lo2.x+aa.x,f.x)*(1.-smoothstep(hi2.x-aa.x,hi2.x+aa.x,f.x))*smoothstep(lo2.y-aa.y,lo2.y+aa.y,f.y)*(1.-smoothstep(hi2.y-aa.y,hi2.y+aa.y,f.y));if(k>3.5)fr=0.;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.09,.1),clamp(fr-w,0.,1.)*.62*(1.-far));diffuseColor.rgb=mix(diffuseColor.rgb,win,w*mix(.9,.55,far));
        float slab=1.-smoothstep(.0,.07+aa.y,f.y);diffuseColor.rgb*=1.-slab*.14*(1.-far);
        float on=step(glass?.45:.55,h21(id+seed*91.7));on=mix(on,.45,far);glow=w*on*uNight;}`)
      .replace('#include <opaque_fragment>', `outgoingLight+=glow*mix(vec3(1.,.72,.36),vec3(.95,.92,.8),step(.6,vEx.w))*1.05;\n#include <opaque_fragment>`); };
  return inky(m);
}
function roadMaterial() {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true });
  m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 ex;varying vec4 vEx;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvEx=ex;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vEx;').replace('#include <color_fragment>', `#include <color_fragment>
      if(vEx.z>1.5){float lw=3.2;float a=fwidth(vEx.x)+.02;float fade=1.-smoothstep(.35,1.1,a);float u=vEx.x/lw+vEx.z*.5;float d=abs(fract(u+.5)-.5)*lw;float edge=step(.4,u)*step(u,vEx.z-.4);
        float dash=step(.45,fract(vEx.y/9.));float mid=vEx.w<.5?1.-smoothstep(.12,.12+a,abs(abs(vEx.x)-.18)):0.;float ln=(1.-smoothstep(.09,.09+a,d))*dash*edge*(vEx.w<.5?step(1.,abs(vEx.x)):1.);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.91,.85),max(ln*.8,mid*.9)*fade);}`); };
  return inky(m);
}

// Ordinary buildings stay as white paper volumes; landmarks, homes with tiled roofs and the player's work carry colour.
const WALL: Record<number, string[]> = {
  0: ['#ffffff', '#fdfcf8', '#faf6ec', '#f7f7f4', '#fbf3e6'], 1: ['#ffffff', '#faf8f2', '#f6f4ee', '#f9f2e6'], 2: ['#f3f6f7', '#fbfbf9', '#eef2f3', '#f5f3ee'], 3: ['#fbf4e2', '#f7e6d4', '#faf3e6'], 4: ['#fbeccb', '#f8dfb8'], 5: ['#ffffff', '#faf5e8'], 6: ['#fbfdf8', '#eaf4ea'], 7: ['#ecebe6', '#e2e6e7'], 8: ['#efede7', '#e8e5dd'], 9: ['#f4f0f7', '#ece6f2'] };
const ROOF = ['#f7f6f2', '#f1f0eb', '#ffffff', '#ebe9e3', '#f4f1ea', '#e9e9e7'], TILE = ['#e6a888', '#dd9a78', '#ecb898'];
const AREA: Record<string, [string, number]> = { grass: ['#d3e2ae', .02], park: ['#bfd898', .03], wood: ['#adcb86', .04], sand: ['#f2e6c8', .05], stadium: ['#ebe6da', .05], pitch: ['#c9e09c', .06], water: ['#a5d0e4', .07], airfield: ['#dbe6bb', .01], apron: ['#cfccc3', .05], runway: ['#8d8c90', .07] };
const GREEN = ['grass', 'park', 'wood'];
/** Taxiways with a yellow line, then runways over them with their painted markings. All of it lies below the streets and the far picture. */
export function airstrips(g: Mesher, air: RawStrip[], b: number[]) {
  const tar = C('#8d8c90'), taxi = C('#aeaba6'), white = C('#fbfaf5'), yellow = C('#dcae3a');
  for (const [y, w, c] of [[.06, 0, taxi], [.065, 1, yellow]] as const) for (const [k, w10, , f] of air) if (k) for (const l of clipLine(pts(f), b)) if (lineLen(l) >= 1) g.ribbon(l, w || w10 / 10, y, c);
  for (const [k, w10, , f] of air) { if (k) continue; const w = w10 / 10, whole = pts(f); for (const l of clipLine(whole, b)) { const L = lineLen(l), mark = (s: number, e: number, m: number, off = 0) => g.ribbon(slice(l, s, e), m, .08, white, off); if (L < 1) continue;
    g.ribbon(l, w, .07, tar); if (L < 300) continue; const n = Math.max(2, Math.floor((w / 2 - 3) / 3.6)); for (const o of [-1, 1]) { mark(0, L, .9, o * (w / 2 - 1)); for (let i = 0; i < n; i++) for (const s of [6, L - 36]) mark(s, s + 30, 1.8, o * (2.7 + i * 3.6)); for (const s of [300, L - 345]) if (L > 1200) mark(s, s + 45, 6, o * 9); }
    for (let s = 60; s + 90 < L; s += 50) mark(s, s + 30, .9); } }
}
export interface Bld { raw: RawB; id: string; ring: P2[]; c: P2; area: number; h: number; kind: number; name: string; heritage: boolean; chunk: Chunk; start: number; len: number; /** the same building in the far view */ far: [number, number]; deco: [THREE.InstancedMesh, number, THREE.Matrix4][]; extra?: THREE.Object3D; gone: boolean }
export const KIND = ['House or shop', 'Apartments', 'Offices or shops', 'Public building', 'Temple', 'Church', 'Mosque', 'Shed', 'Building site', 'Metro station'];
const LAND: Record<string, { wall: string; roof: string }> = { 'Vidhana Soudha': { wall: '#f0e2c2', roof: '#e8d9b8' }, 'Vikasa Soudha': { wall: '#efe3c8', roof: '#e6dabd' }, 'Karnataka High Court': { wall: '#dd8a72', roof: '#d07b62' }, 'State Central Library': { wall: '#dd8a72', roof: '#c98470' }, 'UB Tower': { wall: '#bcd6e2', roof: '#d6e2e6' } };

interface Tree { x: number; z: number; m: THREE.Matrix4; mesh?: THREE.InstancedMesh; i: number }
/** A quarter of a tile: 500 m square, drawn in full when near and as plain blocks when far. */
export interface Chunk { x: number; z: number; box: number[]; raw: RawB[]; roads: RawTile['r']; trees: number[]; bl: Bld[] | null; full: THREE.Group | null; mesh: THREE.Mesh | null; index: Uint32Array; tr: Tree[]; far: THREE.Mesh | null; farIx: Uint32Array; farR: [number, number][]; want: boolean; d: number }
export interface Tile { i: number; j: number; state: 0 | 1 | 2; box: number[]; tries: number; wait: number; /** number of its first small street, and how many */ first: number; many: number; cs: Chunk[]; d: RawTile | null; small?: Map<number, Small> }
const CH = 500, ZERO = new THREE.Matrix4().makeScale(0, 0, 0), CELL = 60;

/** With VITE_PACK set, tiles come nine to a file, for hosts that limit how many files a page may have. See scripts/pack.sh. */
const PACK = !!(import.meta as any).env?.VITE_PACK, packs = new Map<string, Promise<Record<string, RawTile>>>(), read = async (f: string) => { const r = await fetch(`./map/${f}.json`); if (!r.ok) throw new Error('tile ' + r.status); return r.json(); };
async function fetchTile(i: number, j: number): Promise<RawTile> { const n = `${i}_${j}`; if (!PACK) return read('t/' + n); const k = `${Math.floor(i / 3)}_${Math.floor(j / 3)}`; let p = packs.get(k); if (!p) { packs.set(k, p = read('p/' + k)); setTimeout(() => packs.delete(k), 2e4); p.catch(() => packs.delete(k)); } return (await p)[n]; }
export class World {
  scene = new THREE.Scene(); chunks: Chunk[] = []; ids = new Map<string, [Chunk, number]>(); gone = new Set<string>();
  bounds: number[]; b: number[]; grid = new Map<string, Bld[]>(); facade = facadeMaterial(); road = roadMaterial(); plain = inky(new THREE.MeshLambertMaterial({ vertexColors: true }));
  treeProto: THREE.BufferGeometry[] = []; private clears: { test: (x: number, z: number) => boolean; box: number[] }[] = []; lampMat!: THREE.MeshBasicMaterial; backdrop!: THREE.Mesh; green = 0; land = 0;
  tiles: Tile[]; /** tiles that changes need: these load first and stay */ pins = new Set<Tile>(); private reach = 1300; private busy = 0; private frame = 0; private eye = { x: 0, z: 0 }; private hutG = new THREE.BoxGeometry(3.2, 2.5, 3).translate(0, 1.25, 0); private tankG = new THREE.CylinderGeometry(.95, 1.05, 1.9, 8).translate(0, .95, 0); private hutM = inky(new THREE.MeshLambertMaterial({ color: '#f8f7f3' }), .5); private tankM = inky(new THREE.MeshLambertMaterial({ color: '#5a5b60' }), .5); private lampG = new THREE.PlaneGeometry(34, 34).rotateX(-Math.PI / 2);
  /** Called when a tile's data has arrived. */
  ontile: (t: RawTile) => void = () => {}; /** Called when a tile is dropped from memory. */ offtile: (t: RawTile) => void = () => {};
  /** Small screens get a shorter detailed view and keep less in memory. */
  constructor(public base: Base, public net: RawNet, public small = false, private get: (i: number, j: number) => Promise<RawTile> = fetchTile) {
    this.bounds = this.b = base.bounds.map(v => v / 10); const z = base.size / 10; this.tiles = base.tiles.map(([i, j, , , n1, many]) => ({ i, j, state: 0, box: [this.b[0] + i * z, this.b[1] + j * z, this.b[0] + (i + 1) * z, this.b[1] + (j + 1) * z], tries: 0, wait: 0, first: OUT + n1, many, cs: [], d: null })); this.ground(); this.lampPaint(); this.protoTrees(); this.stadiums();
  }

  // ---- loading: nearest tiles first
  private dist(q: number[], x: number, z: number) { return Math.hypot(Math.max(q[0] - x, 0, x - q[2]), Math.max(q[1] - z, 0, z - q[3])); }
  private async load(t: Tile) {
    t.state = 1; this.busy++; try { this.add(t, await this.get(t.i, t.j)); t.state = 2; this.trim(); } catch { t.state = 0; t.tries++; t.wait = Date.now() + Math.min(60, 2 ** t.tries) * 1000; } finally { this.busy--; }
  }
  private pump() { const lim = this.small ? 3 : 5; while (this.busy < lim) { let b: Tile | null = null, d = 1e9; for (const t of this.tiles) { if (t.state || t.wait > Date.now()) continue; const e = this.dist(t.box, this.eye.x, this.eye.z); if (e > this.reach && !this.pins.has(t)) continue; if (e < d) { d = e; b = t; } } if (!b) return; void this.load(b); } }
  private async fetch(l: Tile[]) { for (let k = 0; k < 4 && l.some(t => t.state !== 2); k++) { await Promise.all(l.filter(t => !t.state).map(t => this.load(t))); while (l.some(t => t.state === 1)) await new Promise(r => setTimeout(r, 40)); } return l.every(t => t.state === 2); }
  /** Wait for the tiles touching a circle. Gives up quietly if the network fails. */
  need(x: number, z: number, r: number) { return this.needTiles(this.tiles.filter(t => this.dist(t.box, x, z) <= r)); }
  /** Load these and keep them until the next such request. */
  needTiles(l: Iterable<Tile>) { this.hold = new Set(l); return this.fetch([...this.hold]); } private hold = new Set<Tile>();
  /** Wait for everything the player's changes touch. */
  needPins() { return this.fetch([...this.pins]); }
  /** Tiles at these points, tiles holding these small streets, and tiles touching a box. */
  tilesFor(p: P2[], streets: number[] = [], box?: number[]) { const s = new Set<Tile>(), z = this.base.size / 10, at = new Map(this.tiles.map(t => [t.i + '_' + t.j, t])); for (const q of p) { const t = at.get(Math.floor((q[0] - this.b[0]) / z) + '_' + Math.floor((q[1] - this.b[1]) / z)); if (t) s.add(t); } for (const e of streets) { const t = this.tiles.find(t => e >= t.first && e < t.first + t.many); if (t) s.add(t); } if (box) for (const t of this.tiles) if (t.box[0] < box[2] && t.box[2] > box[0] && t.box[1] < box[3] && t.box[3] > box[1]) s.add(t); return s; }
  tileOf(c: Chunk) { return this.tiles.find(t => t.cs.includes(c)); }
  /** Keep memory in bounds: beyond a set number, the furthest tiles are dropped. They load again when needed. */
  private trim() { const on = this.tiles.filter(t => t.state === 2), cap = this.small ? 9 : 34; if (on.length <= cap) return; const far = on.filter(t => !this.pins.has(t) && !this.hold.has(t)).map(t => ({ t, d: this.dist(t.box, this.eye.x, this.eye.z) })).filter(q => q.d > this.reach + 150).sort((a, b) => b.d - a.d); for (const { t } of far.slice(0, on.length - cap)) this.unload(t); }
  private unload(t: Tile) {
    for (const c of t.cs) { if (c.full) this.drop(c); if (c.far) { this.scene.remove(c.far); c.far.geometry.dispose(); c.far = null; } for (const r of c.raw) this.ids.delete(r[0]); if (c.bl) for (const b of c.bl) this.cells(b.ring, g => { const l = this.grid.get(g); if (!l) return; const k = l.indexOf(b); if (k >= 0) l.splice(k, 1); if (!l.length) this.grid.delete(g); }); }
    const cs = new Set(t.cs); this.chunks = this.chunks.filter(c => !cs.has(c)); this.offtile(t.d!); t.cs = []; t.d = null; t.small = undefined; t.state = 0; this.masked();
  }
  private cells(ring: P2[], f: (g: string) => void) { let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9; for (const p of ring) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); } for (let x = Math.floor(x0 / CELL); x <= Math.floor(x1 / CELL); x++) for (let z = Math.floor(z0 / CELL); z <= Math.floor(z1 / CELL); z++) f(x + ',' + z); }
  /** Small streets of the loaded tiles within r of a point, and of those that changes need. Null if the tiles right here are already in `have`. */
  streetsNear(x: number, z: number, r: number, have: Set<Tile> | null): Set<Tile> | null { const near = (m: number) => this.tiles.filter(t => t.state === 2 && t.many && (this.pins.has(t) || this.dist(t.box, x, z) < m)); if (have && near(r).every(t => have.has(t))) return null; return new Set(near(r + 900)); }
  smalls(t: Tile) { if (!t.small) { t.small = new Map(); (t.d?.s || []).forEach((q, k) => { const o: P2[] = []; let X = t.box[0] * 10, Z = t.box[1] * 10; for (let i = 0; i < q[8].length; i += 2) o.push([(X += q[8][i]) / 10, (Z += q[8][i + 1]) / 10]); t.small!.set(t.first + k, Net.small(q, o)); }); } return t.small; }
  private add(t: Tile, d: RawTile) {
    const X = t.box[0] * 10, Z = t.box[1] * 10, abs = (f: number[]) => { const o = new Array(f.length); let x = X, z = Z; for (let i = 0; i < f.length; i += 2) { o[i] = x += f[i]; o[i + 1] = z += f[i + 1]; } return o as number[]; };
    const n = Math.round((t.box[2] - t.box[0]) / CH), cs: Chunk[] = []; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = t.box[0] + i * CH, z = t.box[1] + j * CH; cs.push({ x: x + CH / 2, z: z + CH / 2, box: [x, z, x + CH, z + CH], raw: [], roads: [], trees: [], bl: null, full: null, mesh: null, index: new Uint32Array(0), tr: [], far: null, farIx: new Uint32Array(0), farR: [], want: false, d: 0 }); }
    const of = (x: number, z: number) => cs[Math.max(0, Math.min(n - 1, Math.floor((z / 10 - t.box[1]) / CH))) * n + Math.max(0, Math.min(n - 1, Math.floor((x / 10 - t.box[0]) / CH)))];
    for (const [id, k, H, m, h, nm, o, hs] of d.b) { const r = abs(o); let x = 0, z = 0; for (let i = 0; i < r.length; i += 2) { x += r[i]; z += r[i + 1]; } const c = of(x / r.length * 2, z / r.length * 2); this.ids.set(id, [c, c.raw.length]); c.raw.push([id, k, H, m, h, nm, r, (hs || []).map(abs)]); }
    for (const [c, w, l, ow, p] of d.r) { const r = abs(p), m = (r.length >> 2) * 2; of(r[m], r[m + 1]).roads.push([c, w, l, ow, r]); }
    for (let i = 0; i < d.t.length; i += 4) { const x = d.t[i] + X, z = d.t[i + 1] + Z; of(x, z).trees.push(x, z, d.t[i + 2], d.t[i + 3]); }
    t.cs = cs; t.d = d; this.chunks.push(...cs); this.ontile(d);
  }

  // ---- what to draw where
  /** Called every frame: fetches, builds a little, and swaps between near and far views. True if the picture changed. */
  stream(x: number, z: number, vh: number, vw: number, ms = 5) {
    this.eye.x = x; this.eye.z = z; const near = vh < (this.small ? 1500 : 3000), R = Math.hypot(vw / 2, vh / 1.19) + 60; let ch = false; this.reach = vh > 9000 ? 200 : Math.min(R + 300, this.small ? 2300 : 5200);
    if (this.frame++ % 6 === 0) { this.pump(); for (const c of this.chunks) { c.d = this.dist(c.box, x, z); c.want = near && c.d < R; } this.chunks.sort((a, b) => a.d - b.d); }
    const t0 = performance.now(), left = () => performance.now() - t0 < ms;
    for (const c of this.chunks) { if (!left()) break; if (c.want && !c.full) { this.build(c); ch = true; } }
    for (const c of this.chunks) { if (!left()) break; if (!c.far) { this.block(c); ch = true; } } if (ch) this.masked();
    let kept = 0; const cap = this.small ? 26 : 130; for (const c of this.chunks) { if (c.full) { if (c.full.visible !== c.want) { c.full.visible = c.want; ch = true; } if (++kept > cap && !c.want) { this.drop(c); ch = true; } } if (c.far) { const v = !(c.full && c.want); if (c.far.visible !== v) { c.far.visible = v; ch = true; } } }
    return ch;
  }
  /** Build everything wanted at once, for the opening view and for tests. */
  settle(x: number, z: number, vh: number, vw: number) { this.frame = 0; this.stream(x, z, vh, vw, 1e5); }
  private drop(c: Chunk) { const own = new Set([this.hutG, this.tankG, this.lampG, ...this.treeProto]); c.full!.traverse(o => { const m = o as THREE.Mesh; if (!m.isMesh) return; if ((m as THREE.InstancedMesh).isInstancedMesh) (m as THREE.InstancedMesh).dispose(); if (!own.has(m.geometry as any)) m.geometry.dispose(); }); this.scene.remove(c.full!); c.full = c.mesh = null; c.tr = []; if (c.bl) for (const b of c.bl) { b.deco = []; b.extra = undefined; b.len = 0; } }

  // ---- the whole city from afar: a picture of roofs and roads, shown wherever the real thing is not loaded
  private mask!: THREE.DataTexture; private cols = 0;
  /** Tell the picture which blocks are drawn for real. */
  private masked() { if (!this.mask) return; const a = this.mask.image.data as Uint8Array, was = a.slice(), k = this.base.size / 10 / this.per; a.fill(0); for (const c of this.chunks) if (c.far || c.full) a[Math.floor(((c.box[1] + c.box[3]) / 2 - this.b[1]) / k) * this.cols + Math.floor(((c.box[0] + c.box[2]) / 2 - this.b[0]) / k)] = 255; if (a.some((v, i) => v !== was[i])) this.mask.needsUpdate = true; }
  private per = 4;
  async overview(url: string) {
    const r = await fetch(url); if (!r.ok) return; const blob = await r.blob(), max = this.small ? 1536 : 3072, bmp = await createImageBitmap(blob, { imageOrientation: 'none', ...(this.small ? { resizeWidth: max, resizeQuality: 'high' as const } : {}) }), tex = new THREE.Texture(bmp); tex.flipY = false; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.anisotropy = 4; tex.needsUpdate = true;
    const b = this.b, z = this.base.size / 10; this.cols = (Math.max(...this.tiles.map(t => t.i)) + 1) * this.per; const rows = (Math.max(...this.tiles.map(t => t.j)) + 1) * this.per; this.mask = new THREE.DataTexture(new Uint8Array(this.cols * rows), this.cols, rows, THREE.RedFormat); this.mask.needsUpdate = true;
    const m = new THREE.MeshLambertMaterial({ color: '#ffffff' }), u = { over: { value: tex }, done: { value: this.mask }, sz: { value: new THREE.Vector4((b[2] - b[0]) / (this.cols * z / this.per), (b[3] - b[1]) / (rows * z / this.per), 0, 0) }, uNight: night };
    m.onBeforeCompile = s => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=uv;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vO;uniform sampler2D over,done;uniform vec4 sz;uniform float uNight;').replace('#include <color_fragment>', `#include <color_fragment>
      if(texture2D(done,vO*sz.xy).r>.5)discard;vec3 o=texture2D(over,vO).rgb;float a=0.;vec3 c=vec3(0.);
      c=vec3(.60,.575,.54);a=o.r*.62;c=mix(c,vec3(.80,.785,.76),o.b*.8);a=max(a,o.b*.75);c=mix(c,vec3(.40,.395,.41),smoothstep(.1,.7,o.g));a=max(a,smoothstep(.02,.6,o.g)*.92);
      diffuseColor=vec4(c,a);`).replace('#include <opaque_fragment>', 'outgoingLight+=uNight*vec3(1.,.72,.36)*(o.g*.035);\n#include <opaque_fragment>'); };
    wash(m); m.depthWrite = false; const g = new THREE.PlaneGeometry(b[2] - b[0], b[3] - b[1]).rotateX(-Math.PI / 2), uv = g.getAttribute('uv'); for (let i = 0; i < uv.count; i++) uv.setY(i, 1 - uv.getY(i)); const q = new THREE.Mesh(g, m); q.position.set((b[0] + b[2]) / 2, .085, (b[1] + b[3]) / 2); q.renderOrder = -1; q.receiveShadow = false; this.scene.add(q); this.masked();
  }

  ground() {
    const b = this.b, w = b[2] - b[0], d = b[3] - b[1], g = new Mesher(), cx = (b[0] + b[2]) / 2, cz = (b[1] + b[3]) / 2;
    const top = C(PAPER); g.poly([[b[0], b[1]], [b[2], b[1]], [b[2], b[3]], [b[0], b[3]]], [], 0, top);
    g.box(cx, -7, cz, w, 6.95, d, 0, C('#efe9da')); g.box(cx, -22, cz, w, 15, d, 0, C('#ddd4c1')); g.box(cx, -30, cz, w + 24, 8, d + 24, 0, C('#8d8880'));
    // Flat land is painted in order straight after the paper: a few millimetres between layers is less than depth can tell apart from this far away.
    const f = new Mesher(); for (const [k, o, h] of [...this.base.areas].sort((p, q) => AREA[p[0]][1] - AREA[q[0]][1])) { const [col, y] = AREA[k], r = clipRing(pts(o), b); if (r.length < 3) continue; const a = Math.abs(area(r)); if (GREEN.includes(k)) this.green += a; f.poly(r, h.map(q => clipRing(pts(q), b)).filter(q => q.length > 2), y, C(col)); }
    airstrips(f, this.base.air || [], b);
    this.land = w * d; [g, f].forEach((l, i) => { if (!l.count) return; const m = new THREE.Mesh(l.geo(), i ? inky(new THREE.MeshLambertMaterial({ vertexColors: true, depthTest: false, depthWrite: false })) : this.plain); m.renderOrder = i - 3; m.receiveShadow = true; this.scene.add(m); });
    this.backdrop = new THREE.Mesh(new THREE.PlaneGeometry(150000, 150000).rotateX(-Math.PI / 2), inky(new THREE.MeshBasicMaterial({ color: '#f2c9a4' }), .02)); this.backdrop.position.y = -31; this.scene.add(this.backdrop);
  }

  // ---- buildings
  /** Buildings of a chunk as objects, made when first needed. */
  private wake(c: Chunk): Bld[] {
    if (c.bl) return c.bl; c.bl = c.raw.map(raw => { const [id, kind, H, , her, name, o] = raw; const ring = pts(o); if (area(ring) > 0) ring.reverse(); const b: Bld = { raw, id, ring, c: centroid(ring), area: Math.abs(area(ring)), h: H / 10, kind, name: name || '', heritage: !!her, chunk: c, start: 0, len: 0, far: [0, 0], deco: [], gone: this.gone.has(id) };
      this.cells(ring, g => { (this.grid.get(g) || this.grid.set(g, []).get(g)!).push(b); }); return b; });
    c.farR.forEach((r, i) => { c.bl![i].far = r; }); return c.bl;
  }
  /** Look a building up by its map id. Undefined until its tile has loaded. */
  byId = { get: (id: string): Bld | undefined => { const q = this.ids.get(id); return q && this.wake(q[0])[q[1]]; } };
  private build(c: Chunk) {
    const G = new THREE.Group(), M = new Mesher(), bl = this.wake(c), tank: THREE.Matrix4[] = [], hut: THREE.Matrix4[] = [], tO: Bld[] = [], hO: Bld[] = [], LM = bl.filter(b => LAND[b.name]);
    for (const b of bl) {
      const { raw, id, ring, c: ce, area: a, h, kind } = b, y0 = raw[3] / 10, r = rng(hash(id)), seed = r(), L = LAND[b.name] || LAND[LM.find(q => inRing(q.ring, ce[0], ce[1]))?.name as string]; b.start = M.i.length; b.deco = []; const pick = (l: string[]) => C(l[r() * l.length | 0]);
      const wall = L ? C(L.wall) : pick(WALL[kind]); if (!L) wall.offsetHSL(0, (r() - .5) * .06, (r() - .5) * .05); const roof = L ? C(L.roof) : pick(ROOF); const holes = raw[7].map(pts).map(x => area(x) < 0 ? x.reverse() : x);
      for (const rg of [ring, ...holes]) { let u = 0; for (let i = 0; i < rg.length; i++) { const p = rg[i], n = rg[(i + 1) % rg.length], dx = n[0] - p[0], dz = n[1] - p[1], l = Math.hypot(dx, dz); if (l < .05) continue; const nx = -dz / l, nz = dx / l, k2 = L ? 3 : kind; const s = [M.v(p[0], y0, p[1], nx, 0, nz, wall, u, 0, k2, seed), M.v(n[0], y0, n[1], nx, 0, nz, wall, u + l, 0, k2, seed), M.v(p[0], h, p[1], nx, 0, nz, wall, u, h - y0, k2, seed), M.v(n[0], h, n[1], nx, 0, nz, wall, u + l, h - y0, k2, seed)]; M.i.push(s[0], s[1], s[2], s[1], s[3], s[2]); u += l; } }
      const bx = ring.length <= 6 ? obb(ring) : null, rect = bx && a / bx.a > .86 && !L;
      if (rect && (kind === 0 && h < 8.5 && a < 320 && r() < .42 || kind === 5)) this.hip(M, bx!, h, pick(TILE), kind === 5 ? .95 : .55);
      else { M.poly(ring, holes, h, roof);
        if (!L && kind < 3 && a > 45 && r() < .7) { const X = obb(ring), sx = (r() - .5) * X.w * .4, sz = (r() - .5) * X.d * .3, ca = Math.cos(X.ang), sa = Math.sin(X.ang), px = X.cx + sx * ca - sz * sa, pz = X.cz + sx * sa + sz * ca; if (inRing(ring, px, pz)) { const rot = new THREE.Matrix4().makeRotationY(-X.ang); hut.push(rot.clone().setPosition(px, h, pz)); hO.push(b); const tx = px + ca * 3.1, tz = pz + sa * 3.1; if (inRing(ring, tx, tz)) { tank.push(new THREE.Matrix4().setPosition(tx, h, tz)); tO.push(b); } } } }
      b.len = M.i.length - b.start;
    }
    if (M.count) { c.mesh = new THREE.Mesh(M.geo(), this.facade); c.mesh.castShadow = c.mesh.receiveShadow = true; c.mesh.userData.chunk = c; c.index = Uint32Array.from(M.i); G.add(c.mesh); }
    const inst = (g: THREE.BufferGeometry, mat: THREE.Material, l: THREE.Matrix4[], own: Bld[]) => { if (!l.length) return; const m = new THREE.InstancedMesh(g, mat, l.length); l.forEach((x, i) => { m.setMatrixAt(i, x); own[i].deco.push([m, i, x]); }); m.castShadow = true; m.computeBoundingSphere(); G.add(m); }; inst(this.hutG, this.hutM, hut, hO); inst(this.tankG, this.tankM, tank, tO);
    for (const b of bl) { b.extra = undefined; const m = this.landmark(b); if (m) { G.add(m); b.extra = m; } }
    this.streets(c, G); this.plant(c, G); for (const b of bl) if (b.gone) this.hide(b, true); c.full = G; this.scene.add(G);
  }
  /** Plain blocks for the far view: roofs, walls only on tall buildings, streets as single strokes, trees as dots. */
  private block(c: Chunk) {
    const M = new Mesher(), k = c.raw.length, tar = C('#a5a4a6'), lane = C('#c9c7c2'), leaf = ['#a3c879', '#eebfd0', '#a9c986', '#b3cf86'].map(C); c.farR = [];
    for (let q = 0; q < k; q++) { const [id, kind, H, , , name, o] = c.raw[q], st = M.i.length, h = H / 10, ring = pts(o), L = LAND[name as string], r = rng(hash(id)); r(); const tall = h > 16, y = tall ? h : h * .45, W = WALL[kind], col = C(L ? L.roof : kind === 4 || kind === 5 || kind === 0 && h < 8.5 && r() < .3 ? kind === 4 ? '#f0c078' : TILE[r() * 3 | 0] : W[r() * W.length | 0]);
      if (tall) { if (area(ring) > 0) ring.reverse(); const w = C(L ? L.wall : W[0]); for (let i = 0; i < ring.length; i++) { const p = ring[i], n = ring[(i + 1) % ring.length], dx = n[0] - p[0], dz = n[1] - p[1], l = Math.hypot(dx, dz); if (l < 2) continue; const a = -dz / l, b = dx / l, s = [M.v(p[0], 0, p[1], a, 0, b, w, 0, -1), M.v(n[0], 0, n[1], a, 0, b, w, 0, -1), M.v(p[0], y, p[1], a, 0, b, w, 0, -1), M.v(n[0], y, n[1], a, 0, b, w, 0, -1)]; M.i.push(s[0], s[1], s[2], s[1], s[3], s[2]); } }
      M.poly(ring, [], y, col); c.farR.push([st, M.i.length - st]); }
    c.bl?.forEach((b, i) => { b.far = c.farR[i]; });
    for (const [cl, w, , , p] of c.roads) if (cl < 7) for (const l of clipLine(pts(p), this.b)) M.ribbon(l, w / 10 + (cl < 5 ? 5 : 1.5), .2 - cl * .01, cl < 5 ? tar : lane);
    for (let i = 0; i < c.trees.length; i += this.small ? 12 : 8) { const x = c.trees[i] / 10, z = c.trees[i + 1] / 10; M.disc(x, z, 6.5 * c.trees[i + 3] / 100, 3.4, leaf[c.trees[i + 2]], 5); }
    if (!M.count) M.disc(c.x, c.z, .01, -5, tar);
    const m = new THREE.Mesh(M.geo(), this.plain); m.receiveShadow = true; m.visible = false; c.far = m; c.farIx = Uint32Array.from(M.i); this.scene.add(m); for (const [i, q] of c.raw.entries()) if (this.gone.has(q[0])) this.hideFar(c, i, true);
  }
  hip(M: Mesher, X: ReturnType<typeof obb>, h: number, c: THREE.Color, k: number) {
    const w = X.w / 2 + .5, d = X.d / 2 + .5, rh = X.d * .5 * k + .6, rx = Math.max(0, w - d), ca = Math.cos(X.ang), sa = Math.sin(X.ang); const T = (u: number, y: number, v: number) => new THREE.Vector3(X.cx + u * ca - v * sa, y, X.cz + u * sa + v * ca);
    const A = T(-w, h, -d), B = T(w, h, -d), D = T(w, h, d), E = T(-w, h, d), R = T(-rx, h + rh, 0), S = T(rx, h + rh, 0); const tri = (a: THREE.Vector3, b: THREE.Vector3, e: THREE.Vector3) => { const n = b.clone().sub(a).cross(e.clone().sub(a)).normalize(); if (n.y < 0) { [b, e] = [e, b]; n.negate(); } for (const v of [a, b, e]) M.i.push(M.v(v.x, v.y, v.z, n.x, n.y, n.z, c, 0, -1)); };
    tri(A, B, S); tri(A, S, R); tri(E, D, S); tri(E, S, R); tri(A, E, R); tri(B, D, S);
  }

  private streets(c: Chunk, G: THREE.Group) {
    const g = new Mesher(), walk = C(WALK), tar = [TAR, TAR, TAR, TAR, '#7d7c80', '#87868a', '#959497', '#cbc7bc', '#ead9bd', '#f0e6cc'].map(C), lamp: THREE.Matrix4[] = [];
    for (const pass of [0, 1]) for (const [k, w, l, ow, p] of c.roads) { for (const ln of clipLine(pts(p), this.b)) { const W = w / 10; if (pass === 0) { if (k < 7) { g.ribbon(ln, W + 4.4, .09, walk); g.disc(ln[0][0], ln[0][1], W / 2 + 2.2, .088, walk); g.disc(ln.at(-1)![0], ln.at(-1)![1], W / 2 + 2.2, .088, walk); } continue; }
      const y = .2 - k * .01; g.ribbon(ln, W, y, tar[k], 0, [k < 5 ? l : 0, ow ? 1 : 0]); if (k < 9) for (const e of [ln[0], ln.at(-1)!]) g.disc(e[0], e[1], W / 2, y + .002, tar[k]);
      if (k >= 2 && k <= 4) { let s = 0, nx = 15; for (let i = 1; i < ln.length; i++) { const a = ln[i - 1], b = ln[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); while (nx < s + L) { const t = (nx - s) / L; lamp.push(new THREE.Matrix4().setPosition(a[0] + (b[0] - a[0]) * t, .5, a[1] + (b[1] - a[1]) * t)); nx += 34; } s += L; } } } }
    if (g.count) { const m = new THREE.Mesh(g.geo(), this.road); m.receiveShadow = true; G.add(m); } if (lamp.length) { const m = new THREE.InstancedMesh(this.lampG, this.lampMat, lamp.length); lamp.forEach((q, i) => m.setMatrixAt(i, q)); m.computeBoundingSphere(); G.add(m); }
  }
  private lampPaint() { const cv = document.createElement('canvas'); cv.width = cv.height = 64; const x = cv.getContext('2d')!, gr = x.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, 'rgba(255,196,110,.85)'); gr.addColorStop(.4, 'rgba(255,170,80,.32)'); gr.addColorStop(1, 'rgba(255,150,60,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); this.lampMat = wash(new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), depthWrite: false }), 'add'); this.lampMat.visible = false; }

  private protoTrees() {
    const blob = (M: Mesher, x: number, y: number, z: number, sx: number, sy: number, c: string) => M.add(new THREE.IcosahedronGeometry(1, 0), new THREE.Matrix4().makeRotationY(x + z).scale(new THREE.Vector3(sx, sy, sx)).setPosition(x, y, z), C(c));
    const trunk = (M: Mesher, h: number, r: number) => M.add(new THREE.CylinderGeometry(r * .7, r, h, 4, 1, true), new THREE.Matrix4().makeTranslation(0, h / 2, 0), C('#8a7a6c')); const P = [0, 1, 2, 3].map(() => new Mesher());
const clump = (M: Mesher, y: number, r: number, h: number, cs: string[]) => { blob(M, 0, y, 0, r, h, cs[0]); for (let i = 0; i < 4; i++) { const a = i * 1.7 + .4, q = r * .62; blob(M, Math.cos(a) * q, y + h * (i % 2 ? .45 : -.1), Math.sin(a) * q, r * .56, h * .66, cs[1 + i % (cs.length - 1)]); } };
    trunk(P[0], 5, .5); clump(P[0], 7, 5, 3.2, ['#8db863', '#a6cb79', '#7faa58', '#b7d68d']); trunk(P[1], 4.5, .35); clump(P[1], 6.6, 3.2, 2.8, ['#eeb4c9', '#f7cfdc', '#e6a3bb']);
    trunk(P[2], 9, .3); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; P[2].add(new THREE.ConeGeometry(.7, 4.6, 3), new THREE.Matrix4().makeRotationY(-a).multiply(new THREE.Matrix4().makeTranslation(1.9, 8.8, 0)).multiply(new THREE.Matrix4().makeRotationZ(-1.95)), C('#93b96c')); }
    trunk(P[3], 4.4, .4); clump(P[3], 6, 4.2, 2.6, ['#9cc270', '#eda07f', '#b3d187', '#f1b293']); this.treeProto = P.map(p => p.geo());
  }
  private plant(c: Chunk, G: THREE.Group) {
    const by: Tree[][] = [[], [], [], []]; c.tr = []; for (let i = 0; i < c.trees.length; i += 4) { const x = c.trees[i] / 10, z = c.trees[i + 1] / 10, s = c.trees[i + 3] / 100, t: Tree = { x, z, m: new THREE.Matrix4().makeRotationY(x + z).scale(new THREE.Vector3(s, s, s)).setPosition(x, 0, z), i: 0 }; by[c.trees[i + 2]].push(t); c.tr.push(t); }
    by.forEach((l, k) => { if (!l.length) return; const m = new THREE.InstancedMesh(this.treeProto[k], this.plain, l.length); l.forEach((t, i) => { t.mesh = m; t.i = i; m.setMatrixAt(i, this.clears.some(q => this.hits(q, t)) ? ZERO : t.m); }); m.castShadow = true; m.computeBoundingSphere(); G.add(m); });
  }
  at(l: P2[], s: number): [number, number, number] { for (let i = 1; i < l.length; i++) { const a = l[i - 1], b = l[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (s <= L || i === l.length - 1) { const t = Math.min(1, s / L); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, Math.atan2(b[1] - a[1], b[0] - a[0])]; } s -= L; } return [l[0][0], l[0][1], 0]; }

  private landmark(b: Bld): THREE.Mesh | null {
    if (b.kind < 4 && !LAND[b.name] || b.kind > 6) return null;
    const dome = (M: Mesher, x: number, y: number, z: number, r: number, c: string, base = '#e2d3b3') => { M.add(new THREE.CylinderGeometry(r * 1.02, r * 1.1, r * .8, 14), new THREE.Matrix4().makeTranslation(x, y + r * .4, z), C(base)); M.add(new THREE.SphereGeometry(r, 14, 7, 0, 6.2832, 0, 1.5708), new THREE.Matrix4().makeTranslation(x, y + r * .8, z), C(c)); M.add(new THREE.ConeGeometry(r * .16, r * .6, 5), new THREE.Matrix4().makeTranslation(x, y + r * 2, z), C('#e8b93c')); };
    { const M = new Mesher(), X = obb(b.ring), ca = Math.cos(X.ang), sa = Math.sin(X.ang), T = (u: number, v: number): P2 => [X.cx + u * ca - v * sa, X.cz + u * sa + v * ca], s = Math.min(X.w, X.d);
      if (b.name === 'Vidhana Soudha' || b.name === 'Vikasa Soudha') { const big = b.name === 'Vidhana Soudha'; const road = this.net.edges.filter(e => /Ambedkar Veedhi/.test(e[8])).flatMap(e => pts(e[9])); let sg = 1; if (road.length) { const n = road.reduce((p, q) => Math.hypot(q[0] - X.cx, q[1] - X.cz) < Math.hypot(p[0] - X.cx, p[1] - X.cz) ? q : p); sg = -(n[0] - X.cx) * sa + (n[1] - X.cz) * ca > 0 ? 1 : -1; }
        const f = X.d / 2 * sg, [cx, cz] = T(0, f * .55); M.box(cx, b.h, cz, 34, 7, 26, X.ang, C('#e6d8ba')); dome(M, cx, b.h + 7, cz, big ? 10 : 7, '#e9dcc0'); for (const q of [-1, 1]) for (const e of [-.86, .86]) { const [x, z] = T(q * X.w * .46, e * X.d * .42); if (inRing(b.ring, x, z)) dome(M, x, b.h, z, 4.6, '#e9dcc0'); }
        const [px, pz] = T(0, f * 1.0 + sg * 6); for (let i = 0; i < 12; i++) { const [x, z] = T(-24 + i * 4.36, f + sg * 11); M.add(new THREE.CylinderGeometry(.8, .9, 19, 6), new THREE.Matrix4().makeTranslation(x, 14, z), C('#efe4cb')); } M.box(px, 23, pz, 54, 3, 14, X.ang, C('#e6d8ba')); for (let i = 0; i < 6; i++) { const [x, z] = T(0, f + sg * (14 + i * 3)); M.box(x, 0, z, 58, 4.5 - i * .75, 3.1, X.ang, C(i % 2 ? '#d9c8a5' : '#e0d1b1')); } }
      else if (b.name === 'Karnataka High Court') { for (const q of [-.42, 0, .42]) { const [x, z] = T(q * X.w, 0); if (inRing(b.ring, x, z)) { M.box(x, b.h, z, 15, 4, 15, X.ang, C('#f3e9dc')); M.add(new THREE.ConeGeometry(12, 7, 4), new THREE.Matrix4().makeRotationY(-X.ang + .7854).setPosition(x, b.h + 7.5, z), C('#c9735b')); } } }
      else if (b.kind === 4) { const w = Math.min(9, Math.max(3.5, s * .5)), cs = ['#f2b84b', '#e2725b', '#5fb0a5', '#f3d9a0', '#d95f7a', '#7fb7d6']; let y = b.h; const r = rng(hash(b.id)); for (let i = 0; i < 5; i++) { const k = 1 - i * .16; M.box(X.cx, y, X.cz, w * k, w * .34, w * .72 * k, X.ang, C(cs[(r() * 6 | 0)])); y += w * .34; } M.add(new THREE.CylinderGeometry(w * .12, w * .12, w * .34, 6), new THREE.Matrix4().makeRotationY(-X.ang).multiply(new THREE.Matrix4().makeRotationZ(1.5708)).setPosition(X.cx, y + w * .08, X.cz), C('#e8b93c')); }
      else if (b.kind === 5 && s > 7) { const [x, z] = T(X.w * .42, 0), w = Math.min(6, s * .36); M.box(x, 0, z, w, b.h + w * 1.9, w, X.ang, C('#f8f3e8')); M.add(new THREE.ConeGeometry(w * .72, w * 1.8, 4), new THREE.Matrix4().makeRotationY(-X.ang + .7854).setPosition(x, b.h + w * 2.8, z), C('#dd9a78')); }
      else if (b.kind === 6 && s > 7) { dome(M, X.cx, b.h, X.cz, Math.min(6, s * .26), '#8fc4a5', '#f4f5ec'); for (const q of [-1, 1]) { const [x, z] = T(q * X.w * .42, X.d * .4); M.add(new THREE.CylinderGeometry(.8, 1, b.h + 9, 7), new THREE.Matrix4().makeTranslation(x, (b.h + 9) / 2, z), C('#f7f6ee')); M.add(new THREE.ConeGeometry(1.3, 3, 7), new THREE.Matrix4().makeTranslation(x, b.h + 10.5, z), C('#8fc4a5')); } }
      if (!M.count) return null; const m = new THREE.Mesh(M.geo(), this.facade); m.castShadow = m.receiveShadow = true; return m; }
  }
  private stadiums() {
    const S = new Mesher(); for (const [k, o, , nm] of this.base.areas) { if (k !== 'stadium') continue; const r = pts(o), a = Math.abs(area(r)); if (a < 7000 || !/Chinnaswamy|Football/.test(String(nm))) continue; const c = centroid(r), n = 48, X = obb(r), ca = Math.cos(X.ang), sa = Math.sin(X.ang); if (c[0] < this.b[0] + 80 || c[0] > this.b[2] - 80 || c[1] < this.b[1] + 80 || c[1] > this.b[3] - 80) continue; const E = (t: number, f: number): P2 => { const u = Math.cos(t) * X.w / 2 * f, v = Math.sin(t) * X.d / 2 * f; return [X.cx + u * ca - v * sa, X.cz + u * sa + v * ca]; };
      const cs = ['#f2c230', '#d3372f', '#f7efe0', '#3f86b5'].map(C), quad = (p: P2, y: number, q: P2, y2: number, r2: P2, y3: number, t: P2, y4: number, col: THREE.Color) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([p[0], y, p[1], r2[0], y3, r2[1], q[0], y2, q[1], q[0], y2, q[1], r2[0], y3, r2[1], t[0], y4, t[1]], 3)); S.add(g, new THREE.Matrix4(), col); };
      for (let i = 0; i < n; i++) { const t = i / n * 6.2832, u = (i + 1) / n * 6.2832; quad(E(t, .66), 2, E(u, .66), 2, E(t, .95), 15, E(u, .95), 15, cs[(i / 3 | 0) % 4]); quad(E(u, .97), 0, E(t, .97), 0, E(u, .95), 15, E(t, .95), 15, C('#e8dcc7')); }
      S.poly(Array.from({ length: 40 }, (_, i) => E(i / 40 * 6.2832, .66)), [], .35, C('#b9d98a')); S.box(X.cx, .3, X.cz, 22, .15, 3.4, X.ang, C('#dcc58d')); for (const t of [.75, 2.4, 3.9, 5.5]) { const [x, z] = E(t, 1.02); S.box(x, 0, z, 1.2, 42, 1.2, X.ang, C('#d9d9d6')); S.box(x, 40, z, 9, 5, 1.4, X.ang + t, C('#fff7dc')); } }
    if (S.count) { const m = new THREE.Mesh(S.geo(), inky(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }))); m.castShadow = m.receiveShadow = true; this.scene.add(m); }
  }

  // ---- the player's changes
  private hideFar(c: Chunk, i: number, gone: boolean) { const ix = c.far?.geometry.index, r = c.farR[i]; if (!ix || !r) return; for (let k = r[0]; k < r[0] + r[1]; k++) ix.setX(k, gone ? 0 : c.farIx[k]); ix.needsUpdate = true; }
  /** Hide a building by collapsing its triangles. */
  private hide(b: Bld, gone: boolean) { const c = b.chunk; if (c.mesh) { const ix = c.mesh.geometry.index!; for (let i = b.start; i < b.start + b.len; i++) ix.setX(i, gone ? 0 : c.index[i]); ix.needsUpdate = true; } for (const [m, i, x] of b.deco) { m.setMatrixAt(i, gone ? ZERO : x); m.instanceMatrix.needsUpdate = true; } if (b.extra) b.extra.visible = !gone; }
  /** Exactly these buildings are gone. */
  setGone(ids: Set<string>) { for (const id of new Set([...this.gone, ...ids])) { const on = ids.has(id), q = this.ids.get(id); if (!q || on === this.gone.has(id)) continue; const b = this.wake(q[0])[q[1]]; b.gone = on; this.hide(b, on); this.hideFar(q[0], q[1], on); } this.gone = new Set(ids); }
  pick(ray: THREE.Raycaster): Bld | null { const h = ray.intersectObjects(this.chunks.filter(c => c.mesh && c.full!.visible).map(c => c.mesh!), false)[0]; if (!h) return null; const o = (h.object.userData.chunk as Chunk).bl!, k = h.faceIndex! * 3; let lo = 0, hi = o.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (o[m].start <= k) lo = m; else hi = m - 1; } return o[lo]; }
  /** Buildings in a box, removed ones included. */
  within(x0: number, z0: number, x1: number, z1: number): Bld[] { return this.chunks.filter(c => c.box[2] > x0 - 200 && c.box[0] < x1 + 200 && c.box[3] > z0 - 200 && c.box[1] < z1 + 200).flatMap(c => this.wake(c)).filter(b => b.c[0] > x0 && b.c[0] < x1 && b.c[1] > z0 && b.c[1] < z1); }
  near(x: number, z: number, r: number): Bld[] { for (const c of this.chunks) if (!c.bl && this.dist(c.box, x, z) < r + 120) this.wake(c); const o = new Set<Bld>(); for (let i = Math.floor((x - r) / CELL); i <= Math.floor((x + r) / CELL); i++) for (let j = Math.floor((z - r) / CELL); j <= Math.floor((z + r) / CELL); j++) for (const b of this.grid.get(i + ',' + j) || []) if (!b.gone) o.add(b); return [...o]; }
  /** Largest named building around this one, such as the campus block a wing belongs to. */
  host(b: Bld): Bld | undefined { return this.near(b.c[0], b.c[1], 1).find(q => q !== b && !!q.name && q.area > b.area && (!b.name || b.name === q.name) && inRing(q.ring, b.c[0], b.c[1])); }
  touching(l: P2[], w: number, minH = 0): Bld[] { const o = new Set<Bld>(); for (let i = 1; i < l.length; i++) { const a = l[i - 1], b = l[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let s = 0; s <= L; s += 6) { const x = a[0] + (b[0] - a[0]) * s / (L || 1), z = a[1] + (b[1] - a[1]) * s / (L || 1); for (const q of this.near(x, z, w + 5)) if (!o.has(q) && (q.h > minH || q.kind > 3 && q.kind < 7) && (inRing(q.ring, x, z) || q.ring.some((p, j) => segDist(x, z, p, q.ring[(j + 1) % q.ring.length]) < w))) o.add(q); } } return [...o]; }
  private hits(q: { test: (x: number, z: number) => boolean; box: number[] }, t: Tree) { return t.x > q.box[0] && t.x < q.box[2] && t.z > q.box[1] && t.z < q.box[3] && q.test(t.x, t.z); }
  /** Hide trees where `test` is true, now and in chunks drawn later. */
  clearTrees(test: (x: number, z: number) => boolean, box: number[]) { const q = { test, box }; this.clears.push(q); for (const c of this.chunks) { if (!c.tr.length || c.box[0] > box[2] || c.box[2] < box[0] || c.box[1] > box[3] || c.box[3] < box[1]) continue; for (const t of c.tr) if (this.hits(q, t)) { t.mesh!.setMatrixAt(t.i, ZERO); t.mesh!.instanceMatrix.needsUpdate = true; } } }
  restoreTrees() { for (const q of this.clears) for (const c of this.chunks) { if (!c.tr.length || c.box[0] > q.box[2] || c.box[2] < q.box[0] || c.box[1] > q.box[3] || c.box[3] < q.box[1]) continue; for (const t of c.tr) if (this.hits(q, t)) { t.mesh!.setMatrixAt(t.i, t.m); t.mesh!.instanceMatrix.needsUpdate = true; } } this.clears = []; }
}
