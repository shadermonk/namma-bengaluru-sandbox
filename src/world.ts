import * as THREE from 'three';
import { Core, Mesher, P2, RawB, area, centroid, clipLine, clipRing, hash, inRing, lineLen, obb, pts, rng, segDist } from './geo';
import type { RawNet } from './traffic/engine'; import { inky, wash } from './ink';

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
const AREA: Record<string, [string, number]> = { grass: ['#d3e2ae', .02], park: ['#bfd898', .03], wood: ['#adcb86', .04], sand: ['#f2e6c8', .05], stadium: ['#ebe6da', .05], pitch: ['#c9e09c', .06], water: ['#a5d0e4', .07] };
export interface Bld { raw: RawB; id: string; ring: P2[]; c: P2; area: number; h: number; kind: number; name: string; heritage: boolean; chunk: number; start: number; len: number; deco: [THREE.InstancedMesh, number, THREE.Matrix4][]; extra?: THREE.Object3D; gone: boolean }
export const KIND = ['House or shop', 'Apartments', 'Offices or shops', 'Public building', 'Temple', 'Church', 'Mosque', 'Shed', 'Building site', 'Metro station'];
const LAND: Record<string, { wall: string; roof: string }> = { 'Vidhana Soudha': { wall: '#f0e2c2', roof: '#e8d9b8' }, 'Vikasa Soudha': { wall: '#efe3c8', roof: '#e6dabd' }, 'Karnataka High Court': { wall: '#dd8a72', roof: '#d07b62' }, 'State Central Library': { wall: '#dd8a72', roof: '#c98470' }, 'UB Tower': { wall: '#bcd6e2', roof: '#d6e2e6' } };

export class World {
  scene = new THREE.Scene(); bl: Bld[] = []; byId = new Map<string, Bld>(); chunks: { mesh: THREE.Mesh; index: Uint32Array; owner: Bld[] }[] = [];
  bounds: number[]; b: number[]; grid = new Map<string, Bld[]>(); facade = facadeMaterial(); road = roadMaterial(); plain = inky(new THREE.MeshLambertMaterial({ vertexColors: true }));
  trees: { mesh: THREE.InstancedMesh; i: number; x: number; z: number; m: THREE.Matrix4 }[] = []; treeGrid = new Map<string, number[]>(); treeProto: THREE.BufferGeometry[] = [];
  trains: { mesh: THREE.InstancedMesh; line: P2[]; len: number; s: number; dir: number }[] = []; lamps!: THREE.InstancedMesh; backdrop!: THREE.Mesh; green = 0; land = 0;
  constructor(public core: Core, public net: RawNet) { this.bounds = this.b = core.bounds.map(v => v / 10); this.ground(); this.buildings(); this.roads(); this.makeTrees(); this.metro(); this.landmarks(); }

  ground() {
    const b = this.b, w = b[2] - b[0], d = b[3] - b[1], g = new Mesher(), cx = (b[0] + b[2]) / 2, cz = (b[1] + b[3]) / 2;
    const top = C(PAPER); g.poly([[b[0], b[1]], [b[2], b[1]], [b[2], b[3]], [b[0], b[3]]], [], 0, top);
    g.box(cx, -7, cz, w, 6.95, d, 0, C('#efe9da')); g.box(cx, -22, cz, w, 15, d, 0, C('#ddd4c1')); g.box(cx, -30, cz, w + 24, 8, d + 24, 0, C('#8d8880'));
    for (const [k, o, h] of this.core.areas) { const [col, y] = AREA[k], r = clipRing(pts(o), b); if (r.length < 3) continue; const a = Math.abs(area(r)); if (k !== 'stadium' && k !== 'sand' && k !== 'pitch' && k !== 'water') this.green += a; g.poly(r, h.map(q => clipRing(pts(q), b)).filter(q => q.length > 2), y, C(col)); }
    this.land = w * d; const m = new THREE.Mesh(g.geo(), this.plain); m.receiveShadow = true; this.scene.add(m);
    this.backdrop = new THREE.Mesh(new THREE.PlaneGeometry(90000, 90000).rotateX(-Math.PI / 2), inky(new THREE.MeshBasicMaterial({ color: '#f2c9a4' }), .02)); this.backdrop.position.y = -31; this.scene.add(this.backdrop);
  }

  buildings() {
    const CH = 520, key = new Map<string, number>(), ms: Mesher[] = [], owners: Bld[][] = []; const LM = this.core.buildings.filter(b => LAND[b[5] as string]).map(b => ({ n: b[5] as string, r: pts(b[6]) })); const tank: THREE.Matrix4[] = [], hut: THREE.Matrix4[] = [], tO: Bld[] = [], hO: Bld[] = [];
    for (const raw of this.core.buildings) {
      const [id, kind, H, mn, her, name, o] = raw; let ring = pts(o); if (area(ring) > 0) ring.reverse(); const c = centroid(ring), k = Math.floor(c[0] / CH) + ',' + Math.floor(c[1] / CH); let q = key.get(k); if (q === undefined) { q = ms.length; key.set(k, q); ms.push(new Mesher()); owners.push([]); }
      const M = ms[q], a = Math.abs(area(ring)), h = H / 10, y0 = mn / 10, r = rng(hash(id)), seed = r(), L = LAND[name as string] || LAND[LM.find(q => inRing(q.r, c[0], c[1]))?.n as string]; const start = M.i.length; const pick = (l: string[]) => C(l[r() * l.length | 0]);
      const wall = L ? C(L.wall) : pick(WALL[kind]); if (!L) wall.offsetHSL(0, (r() - .5) * .06, (r() - .5) * .05); const roof = L ? C(L.roof) : pick(ROOF); const holes = raw[7].map(pts).map(x => area(x) < 0 ? x.reverse() : x);
      for (const rg of [ring, ...holes]) { let u = 0; for (let i = 0; i < rg.length; i++) { const p = rg[i], n = rg[(i + 1) % rg.length], dx = n[0] - p[0], dz = n[1] - p[1], l = Math.hypot(dx, dz); if (l < .05) continue; const nx = -dz / l, nz = dx / l, k2 = L ? 3 : kind; const s = [M.v(p[0], y0, p[1], nx, 0, nz, wall, u, 0, k2, seed), M.v(n[0], y0, n[1], nx, 0, nz, wall, u + l, 0, k2, seed), M.v(p[0], h, p[1], nx, 0, nz, wall, u, h - y0, k2, seed), M.v(n[0], h, n[1], nx, 0, nz, wall, u + l, h - y0, k2, seed)]; M.i.push(s[0], s[1], s[2], s[1], s[3], s[2]); u += l; } }
      const b: Bld = { raw, id, ring, c, area: a, h, kind, name: name || '', heritage: !!her, chunk: q, start, len: 0, deco: [], gone: false };
      const bx = ring.length <= 6 ? obb(ring) : null, rect = bx && a / bx.a > .86 && !L;
      if (rect && (kind === 0 && h < 8.5 && a < 320 && r() < .42 || kind === 5)) this.hip(M, bx!, h, pick(TILE), kind === 5 ? .95 : .55);
      else { M.poly(ring, holes, h, roof);
        if (!L && kind < 3 && a > 45 && r() < .7) { const X = obb(ring), sx = (r() - .5) * X.w * .4, sz = (r() - .5) * X.d * .3, ca = Math.cos(X.ang), sa = Math.sin(X.ang), px = X.cx + sx * ca - sz * sa, pz = X.cz + sx * sa + sz * ca; if (inRing(ring, px, pz)) { const rot = new THREE.Matrix4().makeRotationY(-X.ang); hut.push(rot.clone().setPosition(px, h, pz)); hO.push(b); const tx = px + ca * 3.1, tz = pz + sa * 3.1; if (inRing(ring, tx, tz)) { tank.push(new THREE.Matrix4().setPosition(tx, h, tz)); tO.push(b); } } } }
      b.len = M.i.length - start; this.bl.push(b); this.byId.set(id, b); owners[q].push(b);
      let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9; for (const p of ring) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); } for (let x = Math.floor(x0 / 60); x <= Math.floor(x1 / 60); x++) for (let z = Math.floor(z0 / 60); z <= Math.floor(z1 / 60); z++) { const g = x + ',' + z; (this.grid.get(g) || this.grid.set(g, []).get(g)!).push(b); }
    }
    ms.forEach((M, i) => { const g = M.geo(), mesh = new THREE.Mesh(g, this.facade); mesh.castShadow = mesh.receiveShadow = true; mesh.userData.chunk = i; this.scene.add(mesh); this.chunks.push({ mesh, index: Uint32Array.from(M.i), owner: owners[i] }); });
    const inst = (g: THREE.BufferGeometry, col: string, l: THREE.Matrix4[], own: Bld[]) => { const m = new THREE.InstancedMesh(g, inky(new THREE.MeshLambertMaterial({ color: col }), .5), l.length); l.forEach((x, i) => { m.setMatrixAt(i, x); own[i].deco.push([m, i, x]); }); m.castShadow = true; m.frustumCulled = false; this.scene.add(m); };
    inst(new THREE.BoxGeometry(3.2, 2.5, 3).translate(0, 1.25, 0), '#f8f7f3', hut, hO); inst(new THREE.CylinderGeometry(.95, 1.05, 1.9, 8).translate(0, .95, 0), '#5a5b60', tank, tO);
  }
  hip(M: Mesher, X: ReturnType<typeof obb>, h: number, c: THREE.Color, k: number) {
    const w = X.w / 2 + .5, d = X.d / 2 + .5, rh = X.d * .5 * k + .6, rx = Math.max(0, w - d), ca = Math.cos(X.ang), sa = Math.sin(X.ang); const T = (u: number, y: number, v: number) => new THREE.Vector3(X.cx + u * ca - v * sa, y, X.cz + u * sa + v * ca);
    const A = T(-w, h, -d), B = T(w, h, -d), D = T(w, h, d), E = T(-w, h, d), R = T(-rx, h + rh, 0), S = T(rx, h + rh, 0); const tri = (a: THREE.Vector3, b: THREE.Vector3, e: THREE.Vector3) => { const n = b.clone().sub(a).cross(e.clone().sub(a)).normalize(); if (n.y < 0) { [b, e] = [e, b]; n.negate(); } for (const v of [a, b, e]) M.i.push(M.v(v.x, v.y, v.z, n.x, n.y, n.z, c, 0, -1)); };
    tri(A, B, S); tri(A, S, R); tri(E, D, S); tri(E, S, R); tri(A, E, R); tri(B, D, S);
  }

  roads() {
    const g = new Mesher(), walk = C(WALK), tar = [TAR, TAR, TAR, TAR, '#7d7c80', '#87868a', '#959497', '#cbc7bc', '#ead9bd', '#f0e6cc'].map(C), lamp: THREE.Matrix4[] = []; const V = this.b;
    for (const pass of [0, 1]) for (const [c, w, l, ow, , tun, , p] of this.core.roads) { if (tun) continue; for (const ln of clipLine(pts(p), V)) { const W = w / 10; if (pass === 0) { if (c < 7) { g.ribbon(ln, W + 4.4, .09, walk); g.disc(ln[0][0], ln[0][1], W / 2 + 2.2, .088, walk); g.disc(ln.at(-1)![0], ln.at(-1)![1], W / 2 + 2.2, .088, walk); } continue; }
      const y = .2 - c * .01; g.ribbon(ln, W, y, tar[c], 0, [c < 5 ? l : 0, ow ? 1 : 0]); if (c < 9) for (const e of [ln[0], ln.at(-1)!]) g.disc(e[0], e[1], W / 2, y + .002, tar[c]);
      if (c >= 2 && c <= 4) { let s = 0, nx = 15; for (let i = 1; i < ln.length; i++) { const a = ln[i - 1], b = ln[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); while (nx < s + L) { const t = (nx - s) / L; lamp.push(new THREE.Matrix4().setPosition(a[0] + (b[0] - a[0]) * t, .5, a[1] + (b[1] - a[1]) * t)); nx += 34; } s += L; } } } }
    const m = new THREE.Mesh(g.geo(), this.road); m.receiveShadow = true; this.scene.add(m);
    const cv = document.createElement('canvas'); cv.width = cv.height = 64; const x = cv.getContext('2d')!, gr = x.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, 'rgba(255,196,110,.85)'); gr.addColorStop(.4, 'rgba(255,170,80,.32)'); gr.addColorStop(1, 'rgba(255,150,60,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
    this.lamps = new THREE.InstancedMesh(new THREE.PlaneGeometry(34, 34).rotateX(-Math.PI / 2), wash(new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), depthWrite: false }), 'add'), lamp.length); lamp.forEach((q, i) => this.lamps.setMatrixAt(i, q)); this.lamps.frustumCulled = false; this.lamps.visible = false; this.scene.add(this.lamps);
  }

  makeTrees() {
    const blob = (M: Mesher, x: number, y: number, z: number, sx: number, sy: number, c: string) => M.add(new THREE.IcosahedronGeometry(1, 0), new THREE.Matrix4().makeRotationY(x + z).scale(new THREE.Vector3(sx, sy, sx)).setPosition(x, y, z), C(c));
    const trunk = (M: Mesher, h: number, r: number) => M.add(new THREE.CylinderGeometry(r * .7, r, h, 4, 1, true), new THREE.Matrix4().makeTranslation(0, h / 2, 0), C('#8a7a6c')); const P = [0, 1, 2, 3].map(() => new Mesher());
const clump = (M: Mesher, y: number, r: number, h: number, cs: string[]) => { blob(M, 0, y, 0, r, h, cs[0]); for (let i = 0; i < 4; i++) { const a = i * 1.7 + .4, q = r * .62; blob(M, Math.cos(a) * q, y + h * (i % 2 ? .45 : -.1), Math.sin(a) * q, r * .56, h * .66, cs[1 + i % (cs.length - 1)]); } };
    trunk(P[0], 5, .5); clump(P[0], 7, 5, 3.2, ['#8db863', '#a6cb79', '#7faa58', '#b7d68d']); trunk(P[1], 4.5, .35); clump(P[1], 6.6, 3.2, 2.8, ['#eeb4c9', '#f7cfdc', '#e6a3bb']);
    trunk(P[2], 9, .3); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; P[2].add(new THREE.ConeGeometry(.7, 4.6, 3), new THREE.Matrix4().makeRotationY(-a).multiply(new THREE.Matrix4().makeTranslation(1.9, 8.8, 0)).multiply(new THREE.Matrix4().makeRotationZ(-1.95)), C('#93b96c')); }
    trunk(P[3], 4.4, .4); clump(P[3], 6, 4.2, 2.6, ['#9cc270', '#eda07f', '#b3d187', '#f1b293']); this.treeProto = P.map(p => p.geo());
    const T = this.core.trees, bins = new Map<string, number[]>(); for (let i = 0; i < T.length; i += 4) { const k = Math.floor(T[i] / 7000) + ',' + Math.floor(T[i + 1] / 7000) + ',' + T[i + 2]; (bins.get(k) || bins.set(k, []).get(k)!).push(i); }
    for (const [k, l] of bins) { const g = this.treeProto[+k.split(',')[2]], m = new THREE.InstancedMesh(g, this.plain, l.length); l.forEach((i, j) => { const s = T[i + 3] / 100, x = T[i] / 10, z = T[i + 1] / 10, q = new THREE.Matrix4().makeRotationY(i).scale(new THREE.Vector3(s, s, s)).setPosition(x, 0, z); m.setMatrixAt(j, q); const g2 = Math.floor(x / 60) + ',' + Math.floor(z / 60); (this.treeGrid.get(g2) || this.treeGrid.set(g2, []).get(g2)!).push(this.trees.length); this.trees.push({ mesh: m, i: j, x, z, m: q }); }); m.castShadow = true; m.computeBoundingSphere(); this.scene.add(m); }
  }

  metro() {
    const g = new Mesher(), deck = C('#e4e1dc'), pier = C('#d3cfc9'), rail = C('#9a909f'), Y = 10.5;
    for (const f of this.core.metro) for (const l of clipLine(pts(f), this.b)) { g.ribbon(l, 5, Y + .02, deck); g.ribbon(l, 1.6, Y + .1, rail); let s = 0, nx = 6; for (let i = 1; i < l.length; i++) { const a = l[i - 1], b = l[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), an = Math.atan2(b[1] - a[1], b[0] - a[0]); g.box((a[0] + b[0]) / 2, Y - 1.3, (a[1] + b[1]) / 2, L + .4, 1.3, 4.6, an, deck); while (nx < s + L) { const t = (nx - s) / L; g.box(a[0] + (b[0] - a[0]) * t, 0, a[1] + (b[1] - a[1]) * t, 1.7, Y - 1.3, 1.7, an, pier); nx += 27; } s += L; } }
    const m = new THREE.Mesh(g.geo(), this.plain); m.castShadow = m.receiveShadow = true; this.scene.add(m);
    // join track pieces into the two running lines, then put a purple train on each
    const segs = this.core.metro.map(pts); const lines: P2[][] = []; while (segs.length) { let r = segs.pop()!; for (let go = true; go;) { go = false; for (let i = 0; i < segs.length; i++) { const s = segs[i], e = (a: P2, b: P2) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 1.5; if (e(r.at(-1)!, s[0])) r = r.concat(s.slice(1)); else if (e(r[0], s.at(-1)!)) r = s.concat(r.slice(1)); else if (e(r.at(-1)!, s.at(-1)!)) r = r.concat(s.slice().reverse().slice(1)); else if (e(r[0], s[0])) r = s.slice().reverse().concat(r.slice(1)); else continue; segs.splice(i, 1); go = true; break; } } lines.push(r); }
    const car = new Mesher(); car.box(0, .3, 0, 20, 3.3, 2.8, 0, C('#e9e6ee')); car.box(0, 1.5, 0, 20.1, 1.1, 2.9, 0, C('#3a3145')); car.box(0, .7, 0, 20.12, .6, 2.92, 0, C('#7b2d8e')); car.box(0, 3.6, 0, 19, .3, 2.2, 0, C('#7b2d8e')); const cg = car.geo();
    lines.flatMap(l => clipLine(l, this.b)).filter(l => lineLen(l) > 400).forEach((line, i) => { const mesh = new THREE.InstancedMesh(cg, this.plain, 6); mesh.frustumCulled = false; mesh.castShadow = true; this.scene.add(mesh); this.trains.push({ mesh, line, len: lineLen(line), s: i * 300, dir: i % 2 ? -1 : 1 }); });
    const st = new Mesher(); for (const [x, z, , up] of this.core.stations) { const X = x / 10, Z = z / 10; if (!up || X < this.b[0] || X > this.b[2]) continue; let a = 0, bd = 1e9; for (const l of lines) for (let i = 1; i < l.length; i++) { const d = segDist(X, Z, l[i - 1], l[i]); if (d < bd) { bd = d; a = Math.atan2(l[i][1] - l[i - 1][1], l[i][0] - l[i - 1][0]); } } st.add(new THREE.CylinderGeometry(11, 11, 120, 12, 1, false, 0, Math.PI), new THREE.Matrix4().makeRotationY(-a).multiply(new THREE.Matrix4().makeRotationZ(Math.PI / 2)).multiply(new THREE.Matrix4().makeRotationY(0)).setPosition(X, Y + 3.5, Z), C('#e7e1ee')); st.box(X, Y - 1.4, Z, 124, 1.5, 21, a, C('#cfc8c0')); st.box(X, Y + 3, Z, 122, .7, 22.4, a, C('#7b2d8e')); }
    if (st.count) { const q = new THREE.Mesh(st.geo(), inky(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }))); q.castShadow = true; this.scene.add(q); }
  }
  at(l: P2[], s: number): [number, number, number] { for (let i = 1; i < l.length; i++) { const a = l[i - 1], b = l[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (s <= L || i === l.length - 1) { const t = Math.min(1, s / L); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, Math.atan2(b[1] - a[1], b[0] - a[0])]; } s -= L; } return [l[0][0], l[0][1], 0]; }
  moveTrains(dt: number) { const m = new THREE.Matrix4(); for (const t of this.trains) { t.s += dt * 15 * t.dir; if (t.s > t.len + 700) t.s = -140; if (t.s < -700) t.s = t.len + 140; for (let i = 0; i < 6; i++) { const s = t.s - i * 21; if (s < 10 || s > t.len - 10) m.makeScale(0, 0, 0); else { const [x, z, a] = this.at(t.line, s); m.makeRotationY(-a).setPosition(x, 10.6, z); } t.mesh.setMatrixAt(i, m); } t.mesh.instanceMatrix.needsUpdate = true; } }

  landmarks() {
    const dome = (M: Mesher, x: number, y: number, z: number, r: number, c: string, base = '#e2d3b3') => { M.add(new THREE.CylinderGeometry(r * 1.02, r * 1.1, r * .8, 14), new THREE.Matrix4().makeTranslation(x, y + r * .4, z), C(base)); M.add(new THREE.SphereGeometry(r, 14, 7, 0, 6.2832, 0, 1.5708), new THREE.Matrix4().makeTranslation(x, y + r * .8, z), C(c)); M.add(new THREE.ConeGeometry(r * .16, r * .6, 5), new THREE.Matrix4().makeTranslation(x, y + r * 2, z), C('#e8b93c')); };
    for (const b of this.bl) { const M = new Mesher(), X = obb(b.ring), ca = Math.cos(X.ang), sa = Math.sin(X.ang), T = (u: number, v: number): P2 => [X.cx + u * ca - v * sa, X.cz + u * sa + v * ca], s = Math.min(X.w, X.d);
      if (b.name === 'Vidhana Soudha' || b.name === 'Vikasa Soudha') { const big = b.name === 'Vidhana Soudha'; const road = this.net.edges.filter(e => /Ambedkar Veedhi/.test(e[8])).flatMap(e => pts(e[9])); let sg = 1; if (road.length) { const n = road.reduce((p, q) => Math.hypot(q[0] - X.cx, q[1] - X.cz) < Math.hypot(p[0] - X.cx, p[1] - X.cz) ? q : p); sg = -(n[0] - X.cx) * sa + (n[1] - X.cz) * ca > 0 ? 1 : -1; }
        const f = X.d / 2 * sg, [cx, cz] = T(0, f * .55); M.box(cx, b.h, cz, 34, 7, 26, X.ang, C('#e6d8ba')); dome(M, cx, b.h + 7, cz, big ? 10 : 7, '#e9dcc0'); for (const q of [-1, 1]) for (const e of [-.86, .86]) { const [x, z] = T(q * X.w * .46, e * X.d * .42); if (inRing(b.ring, x, z)) dome(M, x, b.h, z, 4.6, '#e9dcc0'); }
        const [px, pz] = T(0, f * 1.0 + sg * 6); for (let i = 0; i < 12; i++) { const [x, z] = T(-24 + i * 4.36, f + sg * 11); M.add(new THREE.CylinderGeometry(.8, .9, 19, 6), new THREE.Matrix4().makeTranslation(x, 14, z), C('#efe4cb')); } M.box(px, 23, pz, 54, 3, 14, X.ang, C('#e6d8ba')); for (let i = 0; i < 6; i++) { const [x, z] = T(0, f + sg * (14 + i * 3)); M.box(x, 0, z, 58, 4.5 - i * .75, 3.1, X.ang, C(i % 2 ? '#d9c8a5' : '#e0d1b1')); } }
      else if (b.name === 'Karnataka High Court') { for (const q of [-.42, 0, .42]) { const [x, z] = T(q * X.w, 0); if (inRing(b.ring, x, z)) { M.box(x, b.h, z, 15, 4, 15, X.ang, C('#f3e9dc')); M.add(new THREE.ConeGeometry(12, 7, 4), new THREE.Matrix4().makeRotationY(-X.ang + .7854).setPosition(x, b.h + 7.5, z), C('#c9735b')); } } }
      else if (b.kind === 4) { const w = Math.min(9, Math.max(3.5, s * .5)), cs = ['#f2b84b', '#e2725b', '#5fb0a5', '#f3d9a0', '#d95f7a', '#7fb7d6']; let y = b.h; const r = rng(hash(b.id)); for (let i = 0; i < 5; i++) { const k = 1 - i * .16; M.box(X.cx, y, X.cz, w * k, w * .34, w * .72 * k, X.ang, C(cs[(r() * 6 | 0)])); y += w * .34; } M.add(new THREE.CylinderGeometry(w * .12, w * .12, w * .34, 6), new THREE.Matrix4().makeRotationY(-X.ang).multiply(new THREE.Matrix4().makeRotationZ(1.5708)).setPosition(X.cx, y + w * .08, X.cz), C('#e8b93c')); }
      else if (b.kind === 5 && s > 7) { const [x, z] = T(X.w * .42, 0), w = Math.min(6, s * .36); M.box(x, 0, z, w, b.h + w * 1.9, w, X.ang, C('#f8f3e8')); M.add(new THREE.ConeGeometry(w * .72, w * 1.8, 4), new THREE.Matrix4().makeRotationY(-X.ang + .7854).setPosition(x, b.h + w * 2.8, z), C('#dd9a78')); }
      else if (b.kind === 6 && s > 7) { dome(M, X.cx, b.h, X.cz, Math.min(6, s * .26), '#8fc4a5', '#f4f5ec'); for (const q of [-1, 1]) { const [x, z] = T(q * X.w * .42, X.d * .4); M.add(new THREE.CylinderGeometry(.8, 1, b.h + 9, 7), new THREE.Matrix4().makeTranslation(x, (b.h + 9) / 2, z), C('#f7f6ee')); M.add(new THREE.ConeGeometry(1.3, 3, 7), new THREE.Matrix4().makeTranslation(x, b.h + 10.5, z), C('#8fc4a5')); } }
      if (M.count) { const m = new THREE.Mesh(M.geo(), this.facade); m.castShadow = m.receiveShadow = true; this.scene.add(m); b.extra = m; } }
    const S = new Mesher(); for (const [k, o, , nm] of this.core.areas) { if (k !== 'stadium') continue; const r = pts(o), a = Math.abs(area(r)); if (a < 7000 || !/Chinnaswamy|Football/.test(String(nm))) continue; const c = centroid(r), n = 48, X = obb(r), ca = Math.cos(X.ang), sa = Math.sin(X.ang); if (c[0] < this.b[0] + 80 || c[0] > this.b[2] - 80 || c[1] < this.b[1] + 80 || c[1] > this.b[3] - 80) continue; const E = (t: number, f: number): P2 => { const u = Math.cos(t) * X.w / 2 * f, v = Math.sin(t) * X.d / 2 * f; return [X.cx + u * ca - v * sa, X.cz + u * sa + v * ca]; };
      const cs = ['#f2c230', '#d3372f', '#f7efe0', '#3f86b5'].map(C), quad = (p: P2, y: number, q: P2, y2: number, r2: P2, y3: number, t: P2, y4: number, col: THREE.Color) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([p[0], y, p[1], r2[0], y3, r2[1], q[0], y2, q[1], q[0], y2, q[1], r2[0], y3, r2[1], t[0], y4, t[1]], 3)); S.add(g, new THREE.Matrix4(), col); };
      for (let i = 0; i < n; i++) { const t = i / n * 6.2832, u = (i + 1) / n * 6.2832; quad(E(t, .66), 2, E(u, .66), 2, E(t, .95), 15, E(u, .95), 15, cs[(i / 3 | 0) % 4]); quad(E(u, .97), 0, E(t, .97), 0, E(u, .95), 15, E(t, .95), 15, C('#e8dcc7')); }
      S.poly(Array.from({ length: 40 }, (_, i) => E(i / 40 * 6.2832, .66)), [], .35, C('#b9d98a')); S.box(X.cx, .3, X.cz, 22, .15, 3.4, X.ang, C('#dcc58d')); for (const t of [.75, 2.4, 3.9, 5.5]) { const [x, z] = E(t, 1.02); S.box(x, 0, z, 1.2, 42, 1.2, X.ang, C('#d9d9d6')); S.box(x, 40, z, 9, 5, 1.4, X.ang + t, C('#fff7dc')); } }
    if (S.count) { const m = new THREE.Mesh(S.geo(), inky(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }))); m.castShadow = m.receiveShadow = true; this.scene.add(m); }
  }

  /** Show or hide a building by collapsing its triangles. */
  setGone(b: Bld, gone: boolean) { if (b.gone === gone) return; b.gone = gone; const ch = this.chunks[b.chunk], ix = ch.mesh.geometry.index!; for (let i = b.start; i < b.start + b.len; i++) ix.setX(i, gone ? 0 : ch.index[i]); ix.needsUpdate = true; const z = new THREE.Matrix4().makeScale(0, 0, 0); for (const [m, i, x] of b.deco) { m.setMatrixAt(i, gone ? z : x); m.instanceMatrix.needsUpdate = true; } if (b.extra) b.extra.visible = !gone; }
  pick(ray: THREE.Raycaster): Bld | null { const h = ray.intersectObjects(this.chunks.map(c => c.mesh), false)[0]; if (!h) return null; const ch = this.chunks[h.object.userData.chunk], k = h.faceIndex! * 3; let lo = 0, hi = ch.owner.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (ch.owner[m].start <= k) lo = m; else hi = m - 1; } return ch.owner[lo]; }
  near(x: number, z: number, r: number): Bld[] { const o = new Set<Bld>(); for (let i = Math.floor((x - r) / 60); i <= Math.floor((x + r) / 60); i++) for (let j = Math.floor((z - r) / 60); j <= Math.floor((z + r) / 60); j++) for (const b of this.grid.get(i + ',' + j) || []) if (!b.gone) o.add(b); return [...o]; }
  touching(l: P2[], w: number, minH = 0): Bld[] { const o = new Set<Bld>(); for (let i = 1; i < l.length; i++) { const a = l[i - 1], b = l[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let s = 0; s <= L; s += 6) { const x = a[0] + (b[0] - a[0]) * s / (L || 1), z = a[1] + (b[1] - a[1]) * s / (L || 1); for (const q of this.near(x, z, w + 5)) if (!o.has(q) && (q.h > minH || q.extra) && (inRing(q.ring, x, z) || q.ring.some((p, j) => segDist(x, z, p, q.ring[(j + 1) % q.ring.length]) < w))) o.add(q); } } return [...o]; }
  hidden = new Set<number>();
  /** Hide trees where `test` is true; returns how many are hidden. */
  clearTrees(test: (x: number, z: number) => boolean, box: number[]) { for (let i = Math.floor(box[0] / 60); i <= Math.floor(box[2] / 60); i++) for (let j = Math.floor(box[1] / 60); j <= Math.floor(box[3] / 60); j++) for (const t of this.treeGrid.get(i + ',' + j) || []) { const q = this.trees[t]; if (!this.hidden.has(t) && test(q.x, q.z)) { this.hidden.add(t); q.mesh.setMatrixAt(q.i, new THREE.Matrix4().makeScale(0, 0, 0)); q.mesh.instanceMatrix.needsUpdate = true; } } }
  restoreTrees() { for (const t of this.hidden) { const q = this.trees[t]; q.mesh.setMatrixAt(q.i, q.m); q.mesh.instanceMatrix.needsUpdate = true; } this.hidden.clear(); }
}
