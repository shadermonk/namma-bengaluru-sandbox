// Converts raw OSM + Open Buildings data into compact game data. Units in output: decimetres, x = east, z = south.
// Output: public/map/base.json (ground, metro, tile list), net.json (main streets everywhere and small ones in the inner city), old.json (where
// streets of earlier maps are now), over.png (the whole city from afar) and t/<x>_<z>.json (2 km squares: buildings, roads, trees, small outer streets).
import fs from 'fs';import proj4 from 'proj4';import {execSync} from 'child_process';import zlib from 'zlib';import {BOX,BEFORE,MAP,INNER,P,LON0,LAT0,PBF} from './area.mjs';import {extractAll} from './osm.mjs';import {openNet,OUT} from '../src/traffic/engine.ts';
const rd=f=>JSON.parse(fs.readFileSync('data/raw/'+f+'.json'));
const [S,W,N,E]=BOX;const [bx0,bz1]=P(W,S),[bx1,bz0]=P(E,N);const inB=(x,z,m=0)=>x>=bx0-m&&x<=bx1+m&&z>=bz0-m&&z<=bz1+m;
const [cx0,cz1]=P(INNER[1],INNER[0]),[cx1,cz0]=P(INNER[3],INNER[2]),inC=(x,z,m=0)=>x>=cx0-m&&x<=cx1+m&&z>=cz0-m&&z<=cz1+m;
console.time('extract');const wide=extractAll(PBF,BOX);console.timeEnd('extract');
// The first map covered only the centre. Its buildings are kept as they were, its small streets stay in the traffic model, and cities shared on it are translated.
const [ox0,oz1]=P(77.582,12.964),[ox1,oz0]=P(77.623,12.989);const inOld=(x,z)=>x>=ox0&&x<=ox1&&z>=oz0&&z<=oz1;
const first=f=>JSON.parse(execSync('git show f1e7dab:public/map/'+f+'.json',{maxBuffer:1<<28}));const oldCore=new Map(first('core').buildings.map(b=>[b[0],b])),oldNet=first('net'),oldWide=JSON.parse(execSync('git show d3bf6f2:public/map/net.json',{maxBuffer:1<<28})),outerMap=f=>JSON.parse(execSync('git show 09baae8:public/map/'+f+'.json',{maxBuffer:1<<28}));
/** All cells of one kind, plus the extract the first map was built from and the wide one, without repeats. */
const idn=new Map();
const cells=k=>{const m=new Map();for(const f of['core_'+k,...fs.readdirSync('data/raw').filter(f=>new RegExp('^'+k+'_\\d\\d\\.json$').test(f)).map(f=>f.slice(0,-5))])for(const e of rd(f).elements){const id=e.type+e.id;if(!m.has(id))m.set(id,e)}for(const e of wide[k])if(!m.has(e.type+e.id))m.set(e.type+e.id,e);return[...m.values()]};
let seed=7;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
const ring=g=>{const o=[];for(const p of g){if(!p)continue;const q=P(p.lon,p.lat);if(!o.length||o.at(-1)[0]!=q[0]||o.at(-1)[1]!=q[1])o.push(q)}if(o.length>1&&o[0][0]==o.at(-1)[0]&&o[0][1]==o.at(-1)[1])o.pop();return o};
const area=r=>{let a=0;for(let i=0,j=r.length-1;i<r.length;j=i++)a+=r[j][0]*r[i][1]-r[i][0]*r[j][1];return a/200};
const cen=r=>{let x=0,z=0;for(const p of r){x+=p[0];z+=p[1]}return[x/r.length,z/r.length]};
const inR=(r,x,z)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],b=r[j];if((a[1]>z)!=(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
// join multipolygon member ways into closed rings
const join=ms=>{const segs=ms.map(m=>m.geometry.filter(Boolean).map(p=>P(p.lon,p.lat))).filter(s=>s.length>1);const out=[];const eq=(a,b)=>a[0]==b[0]&&a[1]==b[1];
 while(segs.length){let r=segs.pop();for(let ch=true;ch&&!eq(r[0],r.at(-1));){ch=false;for(let i=0;i<segs.length;i++){const s=segs[i];if(eq(r.at(-1),s[0]))r=r.concat(s.slice(1));else if(eq(r.at(-1),s.at(-1)))r=r.concat(s.slice(0,-1).reverse());else continue;segs.splice(i,1);ch=true;break}}
  if(eq(r[0],r.at(-1)))r.pop();if(r.length>2)out.push(r)}return out};
const polys=e=>e.type=='way'?(e.geometry?[{o:ring(e.geometry),h:[]}]:[]):(()=>{const O=join(e.members.filter(m=>m.role!='inner'&&m.geometry)),I=join(e.members.filter(m=>m.role=='inner'&&m.geometry));return O.map(o=>({o,h:I.filter(h=>inR(o,...h[0]))}))})();
const grid=(items,bb,c=500)=>{const g=new Map();items.forEach((it,i)=>{const[a,b,d,e]=bb(it);for(let x=Math.floor(a/c);x<=Math.floor(d/c);x++)for(let z=Math.floor(b/c);z<=Math.floor(e/c);z++){const k=x+','+z;(g.get(k)||g.set(k,[]).get(k)).push(i)}});return(x,z)=>g.get(Math.floor(x/c)+','+Math.floor(z/c))||[]};
const rbb=r=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const p of r){if(p[0]<a)a=p[0];if(p[0]>c)c=p[0];if(p[1]<b)b=p[1];if(p[1]>d)d=p[1]}return[a,b,c,d]};
// ---- heights raster
const utm='+proj=utm +zone=43 +datum=WGS84 +units=m +no_defs';
const raster=(meta,hf,pf,[S,W,N,E],pm=.2,hm0=1.5)=>{const hm=rd(meta),f=n=>{const b=fs.readFileSync(`data/raw/${n}.f32`);return new Float32Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.length))},HB=f(hf),PB=f(pf);
 const cor=[[W,S],[E,S],[W,N]].map(p=>proj4(utm,p)),lc=[P(W,S),P(E,S),P(W,N)];// affine local->utm
 const ax=(cor[1][0]-cor[0][0])/(lc[1][0]-lc[0][0]),ay=(cor[1][1]-cor[0][1])/(lc[1][0]-lc[0][0]),cx=(cor[2][0]-cor[0][0])/(lc[2][1]-lc[0][1]),cy=(cor[2][1]-cor[0][1])/(lc[2][1]-lc[0][1]);
 // One straight-line fit drifts by up to 50 m in the north-east. It stays inside the last map, where plain houses get their ids from it; north of that, positions are worked out every 2 km.
 const zN=P(W,N)[1],G=20000,near=new Map(),node=(i,j)=>{const k=i+','+j;return near.get(k)||near.set(k,proj4(utm,[LON0+i*G/(P(LON0+1,LAT0)[0]),LAT0-j*G/-P(LON0,LAT0+1)[1]])).get(k)};
 const exact=(x,z)=>{const i=Math.floor(x/G),j=Math.floor(z/G),s=x/G-i,t=z/G-j,a=node(i,j),b=node(i+1,j),c=node(i,j+1),d=node(i+1,j+1);return[0,1].map(k=>(a[k]*(1-s)+b[k]*s)*(1-t)+(c[k]*(1-s)+d[k]*s)*t)};
 return(x,z)=>{const[u,v]=z<zN?exact(x,z):[cor[0][0]+(x-lc[0][0])*ax+(z-lc[0][1])*cx,cor[0][1]+(x-lc[0][0])*ay+(z-lc[0][1])*cy],i=Math.floor((u-hm.x0)/hm.res),j=Math.floor((hm.y1-v)/hm.res);if(i<0||j<0||i>=hm.w||j>=hm.h)return 0;const k=j*hm.w+i;return PB[k]>pm&&HB[k]>hm0?HB[k]:0}};
const hIn=raster('area_heights','area_h1','area_h2',INNER),hOut=raster('wide_heights','wide_h1','wide_h2',BEFORE),height=(x,z)=>inC(x,z)?hIn(x,z):hOut(x,z);
const rasterH=r=>{const[a,b,c,d]=rbb(r),v=[],st=Math.max(15,Math.min(60,(c-a)/12));for(let x=a+st/2;x<c;x+=st)for(let z=b+st/2;z<d;z+=st)if(inR(r,x,z)){const q=height(x,z);if(q)v.push(q)}if(v.length<2)return 0;v.sort((p,q)=>p-q);return v[Math.floor(v.length*.75)]};
// ---- land
const land=cells('land'),areas=[],luse=[],pow=[];
for(const e of land){const t=e.tags||{};if(e.type=='node'){if(t.amenity=='place_of_worship')pow.push({p:P(e.lon,e.lat),r:t.religion});continue}
 if(t.railway&&!t.landuse&&!t.natural)continue;
 // routes of drains and unclosed lines are not areas; covered water is not seen
 if(e.type=='relation'&&t.type!='multipolygon'||t.covered=='yes'||t.tunnel=='yes'||+t.layer<0&&t.natural=='water')continue;if(e.type=='way'){const g=e.geometry?.filter(Boolean)||[];if(g.length<4||g[0].lat!=g.at(-1).lat||g[0].lon!=g.at(-1).lon)continue}
 let k=null;if(t.natural=='water'||t.leisure=='swimming_pool')k='water';else if(t.natural=='wood'||t.landuse=='forest')k='wood';else if(t.leisure=='pitch')k='pitch';else if(t.leisure=='stadium')k='stadium';else if(t.leisure=='park'||t.leisure=='garden'||t.leisure=='golf_course')k='park';else if(['scrub','shrubbery','grassland'].includes(t.natural)||['grass','recreation_ground','village_green','flowerbed','plant_nursery'].includes(t.landuse))k='grass';else if(t.leisure=='playground'||t.natural=='sand')k='sand';else if(t.leisure=='sports_centre')k='grass';
 for(const p of polys(e)){if(p.o.length<3)continue;if(k&&p.o.some(q=>inB(...q))&&Math.abs(area(p.o))>25)if(p.o.some(q=>inC(...q))||Math.abs(area(p.o))>(k=='water'||k=='pitch'?300:900))areas.push({k,o:p.o,h:p.h,n:t.name});if(t.landuse)luse.push({k:t.landuse,o:p.o});if(t.amenity=='place_of_worship')pow.push({o:p.o,r:t.religion})}}
// ---- airfields: grounds, aprons and paved areas as outlines, runways and taxiways as lines with a width
const fields=[],strips=[],metres=v=>{const n=parseFloat(v);return n?n*(/ft|'/.test(v)?.3048:1):0};
{const run=[];for(const e of wide.aero){const t=e.tags,k=t.aeroway;if(t.disused=='yes'||t.abandoned=='yes')continue;const g=e.type=='way'?(e.geometry||[]).filter(Boolean):[],shut=e.type=='relation'||g.length>3&&g[0].lat==g.at(-1).lat&&g[0].lon==g.at(-1).lon;
  if(k=='aerodrome'||t.military=='airfield'){if(shut)for(const p of polys(e))if(p.o.length>2){fields.push(p.o);if(p.o.some(q=>inB(...q)))areas.push({k:'airfield',o:p.o,h:p.h,n:t.name})}continue}
  if(shut&&(k=='apron'||k=='helipad'||k=='runway'||t.area=='yes'||e.type=='relation')){for(const p of polys(e))if(p.o.length>2&&Math.abs(area(p.o))>100&&p.o.some(q=>inB(...q)))areas.push({k:k=='runway'?'runway':'apron',o:p.o,h:p.h});continue}
  if(k=='apron'||k=='helipad'||g.length<2)continue;const q={k:k=='runway'?0:1,w:Math.round(Math.max(8,Math.min(80,metres(t.width)||(k=='runway'?45:18)))*10),n:k=='runway'?t.ref||0:0,g:g.map(p=>P(p.lon,p.lat))};if(q.g.some(p=>inB(...p)))(q.k?strips:run).push(q)}
 // a runway drawn in several pieces is one runway, so it gets its markings at the real ends only
 const eq=(a,b)=>a[0]==b[0]&&a[1]==b[1],dir=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0]),straight=(a,b)=>Math.cos(dir(a.at(-2),a.at(-1))-dir(b[0],b[1]))>.99;
 while(run.length){const r=run.pop();for(let ch=true;ch;){ch=false;for(let i=0;i<run.length&&!ch;i++){const s=run[i];if(s.n!=r.n||s.w!=r.w)continue;for(const g of[s.g,s.g.slice().reverse()]){if(eq(r.g.at(-1),g[0])&&straight(r.g,g))r.g=r.g.concat(g.slice(1));else if(eq(g.at(-1),r.g[0])&&straight(g,r.g))r.g=g.concat(r.g.slice(1));else continue;run.splice(i,1);ch=true;break}}}strips.push(r)}
 console.log('airfields',fields.length,'runways',strips.filter(s=>!s.k).map(s=>(s.n||'?')+' '+Math.round(s.g.reduce((t,p,i)=>i?t+Math.hypot(p[0]-s.g[i-1][0],p[1]-s.g[i-1][1]):0,0)/10)+' m').join(', '),'taxiways',strips.filter(s=>s.k).length)}
const fieldG=grid(fields,rbb,2000),inField=(x,z)=>fieldG(x,z).some(i=>inR(fields[i],x,z));
const ord={airfield:-1,grass:0,park:1,wood:2,sand:3,stadium:4,pitch:5,water:6,apron:7,runway:8};areas.sort((a,b)=>ord[a.k]-ord[b.k]||Math.abs(area(b.o))-Math.abs(area(a.o)));
const lug=grid(luse,l=>rbb(l.o),2000);
// ---- buildings
const powG=grid(pow,q=>q.o?rbb(q.o):[q.p[0]-400,q.p[1]-400,q.p[0]+400,q.p[1]+400],1000),powNear=(x,z)=>powG(x,z).map(i=>pow[i]);const coin=id=>((id*2654435761)>>>0)/4294967296;
const HOVER={'Vidhana Soudha':26,'Vikasa Soudha':26,'Karnataka High Court':17,'State Central Library':11};
const B=[];let src={tag:0,raster:0,guess:0};
for(const e of cells('buildings')){const t=e.tags||{};if(t.location=='underground'||+t.layer<0)continue;for(const p of polys(e)){let o=p.o;if(o.length<3)continue;const a=Math.abs(area(o));if(a<9)continue;const c=cen(o);if(!inB(...c))continue;
 let h=parseFloat(t.height)||0,min=parseFloat(t.min_height)||0,s='tag';if(!h&&+t['building:levels'])h=+t['building:levels']*3.4+.6;if(HOVER[t.name])h=HOVER[t.name];
 if(!h){h=rasterH(o);s='raster'}if(!h){h=a<40?3.6:t.aeroway=='terminal'?18:6.8;s='guess'}src[s]++;h=Math.max(3.2,Math.min(125,h));
 const b=t.building,lu=lug(...c).map(i=>luse[i]).filter(l=>inR(l.o,...c)).map(l=>l.k);const w=powNear(...c).find(q=>q.o?inR(q.o,...c)&&a>30:inR(o,...q.p));
 let k=0;if(['temple','church','cathedral','chapel','mosque'].includes(b)||w){const r=b=='temple'?'hindu':b=='mosque'?'muslim':['church','cathedral','chapel'].includes(b)?'christian':w?.r;k=r=='hindu'?4:r=='christian'?5:r=='muslim'?6:3}
 else if(t.aeroway=='terminal')k=3;else if(['roof','kiosk','shed','garage','hangar'].includes(b)||t.aeroway=='hangar')k=7;else if(b=='construction')k=8;else if(b=='train_station')k=9;else if(['school','college','university','hospital','government','public','civic'].includes(b)||t.amenity||t.office=='government')k=3;
 else if(['commercial','office','retail','hotel','industrial'].includes(b)||t.shop||t.office)k=2;else if(b=='apartments')k=1;
 else if(lu.includes('commercial')||lu.includes('retail'))k=h>9?2:0;else if(h>13)k=lu.includes('residential')?1:(coin(e.id)<.5?1:2);
 if(t.leisure=='stadium')continue;
 const herit=t.heritage||/Vidhana Soudha|High Court|Central Library|Cathedral|Holy Trinity|Museum|Raj Bhavan|Hudson Memorial|Palace/.test(t.name||'')?1:0;
 const id0=(e.type=='way'?'w':'r')+e.id;const nth=(idn.get(id0)||0)+1;idn.set(id0,nth);// a relation can have several outlines
 B.push({id:nth>1?id0+'.'+nth:id0,o,h:p.h,H:Math.round(h*10),m:Math.round(min*10),k,n:t.name||t['addr:housename'],a,herit,part:!!t['building:part']&&!t.building})}}
const bg=grid(B,b=>rbb(b.o));let filled=()=>false;const inBld=(x,z)=>bg(x,z).some(i=>inR(B[i].o,x,z))||filled(x,z);
const keep=B.filter(b=>{if(!b.part)return true;const c=cen(b.o);const host=bg(...c).map(i=>B[i]).find(q=>q!==b&&!q.part&&inR(q.o,...c));return!(host&&Math.abs(host.H-b.H)<8)});
const rec=b=>oldCore.get(b.id)||[b.id,b.k,b.H,b.m,b.herit,b.n||0,b.o.flat(),b.h.map(r=>r.flat())];
// ---- roads
const DR={motorway:0,motorway_link:0,trunk:1,trunk_link:1,primary:2,primary_link:2,secondary:3,secondary_link:3,tertiary:4,tertiary_link:4,unclassified:5,residential:5,living_street:6,service:7,pedestrian:8,footway:9,path:9,steps:9,cycleway:9};
const lanesOf=(t,c)=>{const l=parseInt(t.lanes);if(l)return Math.min(8,l);const ow=t.oneway=='yes'||t.oneway=='-1';if(/_link/.test(t.highway))return ow?1:2;return[ow?3:6,ow?3:6,ow?3:4,ow?2:4,2,2,1,1,2,1][c]};
const wid=(l,c)=>c==9?2:c==8?6:c==7?3.6:c==6?4.6:c==5?6.4:Math.max(5,l*3.2+.6);
const roads=[],ways=new Map();
for(const e of cells('roads')){const t=e.tags,c=DR[t.highway];if(c===undefined||e.geometry.length<2||e.geometry.some(p=>!p))continue;if(t.area=='yes')continue;const tun=t.tunnel&&t.tunnel!='no';const l=lanesOf(t,c),ow=t.oneway=='yes'||t.junction=='roundabout'?1:t.oneway=='-1'?-1:0;
 if(c<7&&t.access!='private')ways.set(e.id,{c,l,ow,n:t.name,nodes:e.nodes,g:e.geometry.map(p=>P(p.lon,p.lat)),br:!!t.bridge&&t.bridge!='no',tun:!!tun});
 if(c==9&&(t.footway=='crossing'||t.footway=='sidewalk'||t.indoor=='yes'||t.level<0)||tun&&c>6)continue;
 if(!e.geometry.some(p=>inB(...P(p.lon,p.lat))))continue;roads.push({c,w:Math.round(wid(l,c)*10),l,ow,n:c<7?t.name:undefined,br:t.bridge&&t.bridge!='no'?(+t.layer||1):0,tun:tun?1:0,g:e.geometry.map(p=>P(p.lon,p.lat))})}
const hasCity=fs.existsSync('data/raw/city_main.json');
if(hasCity)for(const e of rd('city_main').elements){if(ways.has(e.id)||!e.geometry)continue;const t=e.tags,c=DR[t.highway];ways.set(e.id,{c,l:lanesOf(t,c),ow:t.oneway=='yes'||t.junction=='roundabout'?1:t.oneway=='-1'?-1:0,n:t.name,nodes:e.nodes,g:e.geometry.map(p=>P(p.lon,p.lat)),br:!!t.bridge&&t.bridge!='no',tun:!!t.tunnel&&t.tunnel!='no'})}
// ---- where nobody has drawn the buildings yet but Google's data sees something built, stand plain houses along the nearest street
{const solid=raster('wide_heights','wide_h1','wide_h2',BEFORE,.5,2.2),U=20,[x0,z1]=P(BOX[1],BOX[0]),[x1,z0]=P(BOX[3],BOX[2]),W=Math.ceil((x1-x0)/U),Hh=Math.ceil((z1-z0)/U),bits=new Uint8Array(Math.ceil(W*Hh/8)),at=(x,z)=>{const i=Math.floor((x-x0)/U),j=Math.floor((z-z0)/U);return i<0||j<0||i>=W||j>=Hh?-1:j*W+i},set=(x,z)=>{const k=at(x,z);if(k>=0)bits[k>>3]|=1<<(k&7)},busy=(x,z)=>{const k=at(x,z);return k<0||!!(bits[k>>3]>>(k&7)&1)};
 for(const b of keep){const[a,c,d,e]=rbb(b.o);for(let x=a-20;x<=d+20;x+=U)for(let z=c-20;z<=e+20;z+=U){const nx=Math.max(a,Math.min(d,x)),nz=Math.max(c,Math.min(e,z));if(inR(b.o,x,z)||inR(b.o,nx,nz)||b.o.some(p=>Math.abs(p[0]-x)<30&&Math.abs(p[1]-z)<30))set(x,z)}for(let i=0;i<b.o.length;i++){const p=b.o[i],q=b.o[(i+1)%b.o.length],n=Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/U)||1;for(let k=0;k<n;k++)for(const[u,v]of[[0,0],[20,0],[-20,0],[0,20],[0,-20]])set(p[0]+(q[0]-p[0])*k/n+u,p[1]+(q[1]-p[1])*k/n+v)}}
 const sg=[];for(const r of roads){if(r.tun||r.c>7)continue;const R=r.w/2+(r.c<5?45:25);for(let i=1;i<r.g.length;i++){const p=r.g[i-1],q=r.g[i],l=Math.hypot(q[0]-p[0],q[1]-p[1]);if(!l)continue;if(l>60)sg.push([p,q]);for(let s=0;s<=l;s+=U)for(let u=-R;u<=R;u+=U)set(p[0]+(q[0]-p[0])*s/l-(q[1]-p[1])/l*u,p[1]+(q[1]-p[1])*s/l+(q[0]-p[0])/l*u)}}
 const near=grid(sg,s=>[Math.min(s[0][0],s[1][0])-1500,Math.min(s[0][1],s[1][1])-1500,Math.max(s[0][0],s[1][0])+1500,Math.max(s[0][1],s[1][1])+1500],1000),offTo=(x,z,[p,q])=>{const dx=q[0]-p[0],dz=q[1]-p[1],t=Math.max(0,Math.min(1,((x-p[0])*dx+(z-p[1])*dz)/(dx*dx+dz*dz)));return Math.hypot(p[0]+dx*t-x,p[1]+dz*t-z)};
 const wet=land.filter(e=>e.tags?.natural=='water'||e.tags?.landuse=='reservoir'||e.tags?.landuse=='quarry').flatMap(e=>polys(e).map(p=>p.o)).filter(o=>o.length>2),wg=grid(wet,rbb,1000);const S=640;let n=0;const mine=[];
 for(let bx=x0;bx<x1;bx+=S)for(let bz=z0;bz<z1;bz+=S){let any=false;for(let a=40;a<S&&!any;a+=80)for(let c=40;c<S;c+=80)if(solid(bx+a,bz+c)&&!busy(bx+a,bz+c)){any=true;break}if(!any)continue;
  const cx=bx+S/2,cz=bz+S/2;let best=null,bd=1500;for(const i of near(cx,cz)){const d=offTo(cx,cz,sg[i]);if(d<bd){bd=d;best=sg[i]}}const an=best?Math.atan2(best[1][1]-best[0][1],best[1][0]-best[0][0]):0,ca=Math.cos(an),sa=Math.sin(an);
  for(const[w0,d0,tall]of[[230,160,1],[118,104,0]])for(let u=-S*.75;u<S*.75;u+=w0+(tall?60:12))for(let v=-S*.75;v<S*.75;v+=d0+(tall?60:14)){const x=cx+u*ca-v*sa,z=cz+u*sa+v*ca;if(x<bx||x>=bx+S||z<bz||z>=bz+S||inC(x,z)||!inB(x,z))continue;const h=solid(x,z);if(!h||tall&&h<13)continue;const r=coin(Math.round(x)*7919+Math.round(z)),w=w0*(.78+r*.22),d=d0*(.8+(r*7%1)*.2);let ok=0,bad=false;for(let a=-2;a<3&&!bad;a++)for(let c=-2;c<3;c++){const X=x+a/4*w*ca-c/4*d*sa,Z=z+a/4*w*sa+c/4*d*ca;if(busy(X,Z)){bad=true;break}if(solid(X,Z))ok++}if(bad||ok<(tall?22:17)||inField(x,z)||wg(x,z).some(i=>inR(wet[i],x,z)))continue;
   const o=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,c])=>[Math.round(x+a*w/2*ca-c*d/2*sa),Math.round(z+a*w/2*sa+c*d/2*ca)]);for(let a=-w/2-8;a<=w/2+8;a+=15)for(let c=-d/2-8;c<=d/2+8;c+=15)set(x+a*ca-c*sa,z+a*sa+c*ca);
   mine.push({id:'g'+Math.round(x/10).toString(36)+'_'+Math.round(z/10).toString(36),o,h:[],H:Math.round(Math.max(3.4,Math.min(70,h))*10),m:0,k:h>13?1:0,n:undefined,a:w*d,herit:0});n++}}
 const xg=grid(mine,b=>rbb(b.o));filled=(x,z)=>xg(x,z).some(i=>inR(mine[i].o,x,z));const ids=new Set();for(const b of mine)if(!ids.has(b.id)){ids.add(b.id);keep.push(b)}src.fill=ids.size}
// ---- traffic graph: split at shared nodes, then merge plain degree-2 chains
const pos=new Map(),adj=new Map();let segs=[];const cnt=new Map();
for(const w of ways.values()){w.nodes.forEach((n,i)=>{pos.set(n,w.g[i]);cnt.set(n,(cnt.get(n)||0)+(i==0||i==w.nodes.length-1?1:2))})}
for(const w of ways.values()){let s=0;for(let i=1;i<w.nodes.length;i++)if(i==w.nodes.length-1||cnt.get(w.nodes[i])>2){segs.push({a:w.nodes[s],b:w.nodes[i],g:w.g.slice(s,i+1),c:w.c,l:w.l,ow:w.ow,n:w.n,br:w.br,tun:w.tun});s=i}}
for(const s of segs)if(s.ow==-1){[s.a,s.b]=[s.b,s.a];s.g.reverse();s.ow=1}
const add=(n,s)=>(adj.get(n)||adj.set(n,new Set()).get(n)).add(s);segs.forEach(s=>{add(s.a,s);add(s.b,s)});
for(const[n,set]of adj){if(set.size!=2)continue;const[s,t]=[...set];if(s===t||s.c!=t.c||s.l!=t.l||s.ow!=t.ow||s.br!=t.br||s.tun!=t.tun)continue;
 let A=s,Bb=t;if(s.ow){if(s.b==n&&t.a==n);else if(t.b==n&&s.a==n){A=t;Bb=s}else continue}else{if(A.b!=n){[A.a,A.b]=[A.b,A.a];A.g.reverse()}if(Bb.a!=n){[Bb.a,Bb.b]=[Bb.b,Bb.a];Bb.g.reverse()}}
 if(A.a==Bb.b)continue;const m={...A,b:Bb.b,g:A.g.concat(Bb.g.slice(1)),n:A.n||Bb.n};for(const q of[A,Bb]){adj.get(q.a).delete(q);adj.get(q.b).delete(q);q.dead=1}segs.push(m);add(m.a,m);add(m.b,m)}
segs=segs.filter(s=>!s.dead&&s.a!=s.b);for(const s of segs){s.g[0]=pos.get(s.a);s.g[s.g.length-1]=pos.get(s.b)}// the two sources can place a shared junction slightly apart
const rdp=(p,e)=>{if(p.length<3)return p;let m=0,k=0;const[a,b]=[p[0],p.at(-1)],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz)||1;for(let i=1;i<p.length-1;i++){const d=Math.abs((p[i][0]-a[0])*dz-(p[i][1]-a[1])*dx)/L;if(d>m){m=d;k=i}}return m>e?rdp(p.slice(0,k+1),e).slice(0,-1).concat(rdp(p.slice(k),e)):[a,b]};
const nid=new Map(),nodes=[],edges=[];const NI=n=>{if(!nid.has(n)){nid.set(n,nodes.length);nodes.push(pos.get(n))}return nid.get(n)};
// largest strongly connected component
const scc=S=>{const F=new Map(),R=new Map();const ad=(m,a,b)=>(m.get(a)||m.set(a,[]).get(a)).push(b);for(const s of S){ad(F,s.a,s.b);ad(R,s.b,s.a);if(!s.ow){ad(F,s.b,s.a);ad(R,s.a,s.b)}}
 const bfs=(m,s)=>{const v=new Set([s]),q=[s];while(q.length)for(const y of m.get(q.pop())||[])if(!v.has(y)){v.add(y);q.push(y)}return v};let best=new Set();for(const st of S.filter(s=>s.c==2&&inC(...s.g[0])).slice(0,6)){const a=bfs(F,st.a),b=bfs(R,st.a),c=new Set([...a].filter(x=>b.has(x)));if(c.size>best.size)best=c}return S.filter(s=>best.has(s.a)&&best.has(s.b))};
{const n0=segs.length;segs=scc(segs);console.log('connected',n0,'->',segs.length)}
// Main streets come first: only they, and the small streets of the first map's area, carry modelled trips. Other small streets can be edited but have typical traffic only.
const main=new Set(scc(segs.filter(s=>s.c<5||s.g.some(p=>inOld(...p)))));segs=[...segs.filter(s=>main.has(s)),...segs.filter(s=>!main.has(s))];
// Small streets outside the inner city go into the tiles, and join the network only while their part of the map is in use.
const outer=[];for(const s of segs){let L=0;for(let i=1;i<s.g.length;i++)L+=Math.hypot(s.g[i][0]-s.g[i-1][0],s.g[i][1]-s.g[i-1][1]);const core=s.g.some(p=>inB(...p));s.L=Math.max(1,Math.round(L/10));if(!main.has(s)&&!s.g.some(p=>inC(...p))){if(core)outer.push(s);continue}edges.push([NI(s.a),NI(s.b),s.c,s.l,s.ow,s.L,core?1:0,(s.br?1:0)|(s.tun?2:0),s.n||'',(core?rdp(s.g,main.has(s)&&!s.g.some(p=>inC(...p))?8:4):rdp(s.g,80)).flat()])}
const nMain=main.size;
// ---- where each street of an earlier map is now: [new street, start and end along it in metres, 1 or -1 for direction] for each piece
const seg=[];edges.forEach((e,i)=>{if(!e[6])return;const p=e[9];let s=0;for(let k=2;k<p.length;k+=2){const L=Math.hypot(p[k]-p[k-2],p[k+1]-p[k-1]);seg.push({i,s,L,a:[p[k-2],p[k-1]],b:[p[k],p[k+1]]});s+=L}});
 const g=grid(seg,q=>[Math.min(q.a[0],q.b[0])-30,Math.min(q.a[1],q.b[1])-30,Math.max(q.a[0],q.b[0])+30,Math.max(q.a[1],q.b[1])+30]);
// `old` gives [number, class, name, points] of each earlier street; `now` finds the piece of today's streets, `is` gives a street's class, name and length
const onEdges={at:(x,z)=>g(x,z).map(w=>seg[w]),is:i=>[edges[i][2],edges[i][8],edges[i][5]]},streetsOf=net=>net.edges.flatMap((e,n)=>e[6]?[[n,e[2],e[8],e[9]]]:[]);
const whereNow=(count,olds,tag,now)=>{const old=[];let whole=0,cut=0,lost=0;
 olds.forEach(([n,cl,name,p])=>{const hits=[];let S0=0;for(let k=2;k<p.length;k+=2){const a=[p[k-2],p[k-1]],b=[p[k],p[k+1]],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!L)continue;const st=Math.max(1,Math.ceil(L/40));for(let q=0;q<st;q++){const t=(q+.5)/st,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;let bd=12,best=null;for(const c of now.at(x,z)){const dx=c.b[0]-c.a[0],dz=c.b[1]-c.a[1],u=Math.max(0,Math.min(1,((x-c.a[0])*dx+(z-c.a[1])*dz)/(dx*dx+dz*dz||1))),d=Math.hypot(x-c.a[0]-u*dx,z-c.a[1]-u*dz)+(now.is(c.i)[0]==cl?0:6)+(now.is(c.i)[1]==name?0:3),cs=((b[0]-a[0])*dx+(b[1]-a[1])*dz)/(L*Math.hypot(dx,dz)||1);if(d<bd&&Math.abs(cs)>.8){bd=d;best={i:c.i,s:(c.s+u*c.L)/10,d:cs>0?1:-1}}}if(best)hits.push({...best,o:(S0+t*L)/10})}S0+=L}
  const m=new Map();for(const h of hits){const q=m.get(h.i)||m.set(h.i,{n:0,o:0,d:0}).get(h.i);q.n++;q.o+=h.o;q.d+=h.d}
  const l=[...m].filter(([i,q])=>q.n*4>now.is(i)[2]*.5||q.n>hits.length*.6).map(([i,q])=>[i,Math.round(q.o/q.n),Math.sign(q.d)||1]).sort((a,b)=>a[1]-b[1]);if(!l.length)lost++;else l.length>1?cut++:whole++;if(l.length)old.push([n,...l.flat()])});console.log('streets of the',tag,'map: same',whole,'now in pieces',cut,'not found',lost);return{n:count,e:old}};const was={'osm-2026-12-22':whereNow(oldNet.edges.length,streetsOf(oldNet),'first',onEdges),'osm-2026-12-22-wide':whereNow(oldWide.edges.length,streetsOf(oldWide),'second',onEdges)};
// ---- zones
const HUB=[[77.735,12.985,1.8,1],[77.665,12.848,1.8,1],[77.620,13.046,1,1],[77.685,12.930,1.8,1],[77.605,12.973,1.6,.9],[77.625,12.935,1.2,.6],[77.520,13.030,2.2,.6],[77.575,12.978,1.2,.8],[77.645,12.955,1,.6],[77.70,12.96,1.2,.5],[77.708,13.198,1.5,.7]];
const js=(lo,la)=>Math.min(.85,.18+HUB.reduce((s,[a,b,r,w])=>s+w*.65*Math.exp(-(((lo-a)*108)**2+((la-b)*110)**2)/(2*r*r)),0));
const Z=new Map();for(const[lo,la,v]of rd('density_wide')){const[x,z]=P(lo,la),c=inC(x,z,2000),g=!c?24000:inOld(x,z)?5000:12000,k=(!c?'o':g==5000?'c':'m')+Math.floor(x/g)+','+Math.floor(z/g);const q=Z.get(k)||Z.set(k,{x:0,z:0,h:0,j:0,v:0,c}).get(k),J=js(lo,la);q.x+=x*v;q.z+=z*v;q.v+=v;q.h+=v*(1-J);q.j+=v*J}
const deg=new Map();edges.slice(0,nMain).forEach(e=>{deg.set(e[0],(deg.get(e[0])||0)+1);deg.set(e[1],(deg.get(e[1])||0)+1)});
const zones=[...Z.values()].filter(q=>q.v>2e4).map(q=>{const x=q.x/q.v,z=q.z/q.v;const nd=nodes.map((p,i)=>[Math.hypot(p[0]-x,p[1]-z),i]).filter(p=>deg.get(p[1])>1).sort((a,b)=>a[0]-b[0]);const pick=[];const sep=q.c?900:5000;for(const[d,i]of nd){if(pick.length>=6)break;if(d>(q.c?4000:22000)&&pick.length)break;if(pick.every(j=>Math.hypot(nodes[i][0]-nodes[j][0],nodes[i][1]-nodes[j][1])>sep))pick.push(i)}return[Math.round(x),Math.round(z),Math.round(q.h/1e3),Math.round(q.j/1e3),pick]});
// ---- trees
const T=[];const seg2=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));return Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz)};
const rs=[];for(const r of roads)if(!r.tun)for(let i=1;i<r.g.length;i++)rs.push({a:r.g[i-1],b:r.g[i],w:r.w/2});const rg=grid(rs,s=>[Math.min(s.a[0],s.b[0])-s.w-30,Math.min(s.a[1],s.b[1])-s.w-30,Math.max(s.a[0],s.b[0])+s.w+30,Math.max(s.a[1],s.b[1])+s.w+30]);
const onRoad=(x,z,m)=>rg(x,z).some(i=>seg2(x,z,rs[i].a,rs[i].b)<rs[i].w+m);
const ag=grid(areas,a=>rbb(a.o),1000);const bad=(x,z)=>ag(x,z).some(i=>['water','pitch','stadium','apron','runway'].includes(areas[i].k)&&inR(areas[i].o,x,z));
// open ground is kept beside runways and taxiways
const ss=strips.flatMap(s=>s.g.slice(1).map((b,i)=>({a:s.g[i],b,m:s.w/2+(s.k?350:1200)}))),sg=grid(ss,s=>[Math.min(s.a[0],s.b[0])-s.m,Math.min(s.a[1],s.b[1])-s.m,Math.max(s.a[0],s.b[0])+s.m,Math.max(s.a[1],s.b[1])+s.m],2000),onStrip=(x,z)=>sg(x,z).some(i=>seg2(x,z,ss[i].a,ss[i].b)<ss[i].m);
const taken=new Set();const put=(x,z,sp,s)=>{const k=Math.round(x/50)+','+Math.round(z/50);if(taken.has(k)||!inB(x,z)||inBld(x,z)||bad(x,z)||onRoad(x,z,8)||onStrip(x,z))return;taken.add(k);T.push(Math.round(x),Math.round(z),sp,s)};
const sp=()=>{const r=rnd();return r<.62?0:r<.74?1:r<.86?2:3};// rain tree, tabebuia, palm, gulmohar
for(const e of land)if(e.type=='node'&&e.tags.natural=='tree')put(...P(e.lon,e.lat),sp(),80+rnd()*50|0);
for(const a of areas){if(a.k=='grass'&&inField(...cen(a.o)))continue;const d={wood:110,park:230,grass:520}[a.k]*(a.o.some(p=>inOld(...p))?1:a.o.some(p=>inC(...p))?1.5:a.k=='wood'?Math.max(4,Math.min(14,Math.abs(area(a.o))/2e5)):3);if(!d)continue;const[x0,z0,x1,z1]=rbb(a.o),n=Math.abs(area(a.o))/d;let tries=0,ok=0;while(ok<n&&tries++<n*5){const x=x0+rnd()*(x1-x0),z=z0+rnd()*(z1-z0);if(inR(a.o,x,z)&&!a.h.some(h=>inR(h,x,z))){ok++;put(x,z,a.k=='wood'?(rnd()<.95?0:rnd()<.5?1:3):sp(),70+rnd()*70|0)}}}
for(const r of roads){if(r.c>6||r.c<2||r.br||r.tun)continue;for(let i=1;i<r.g.length;i++){const[a,b]=[r.g[i-1],r.g[i]],L=Math.hypot(b[0]-a[0],b[1]-a[1]),o0=inOld(...a);for(let d=60;d<L;d+=o0?130:inC(...a)?260:420)for(const s of[-1,1])if(rnd()<(r.c<5?.5:o0?.3:.22)){const o=r.w/2+16,x=a[0]+(b[0]-a[0])*d/L-(b[1]-a[1])/L*o*s,z=a[1]+(b[1]-a[1])*d/L+(b[0]-a[0])/L*o*s;put(x,z,sp(),60+rnd()*50|0)}}}
// ---- metro: one track per open line, in running order, as pieces that are raised (1), underground (0) or at ground level (2)
const mw=new Map(rd('metro_ways').elements.map(e=>[e.id,e])),mr=rd('metro').elements,LINES=[['Purple','#7b2d8e',/Whitefield/],['Green','#1f8a43',/Silk/],['Yellow','#e0a800',/Delta/],['Pink','#e0459b',/./]],D=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const metro=LINES.map(([ref,col,from])=>{const R=mr.filter(e=>e.type=='relation'&&e.tags.ref==ref&&from.test(e.tags.from||e.tags.name)).sort((a,b)=>b.members.length-a.members.length)[0];
 const ws=R.members.filter(m=>m.type=='way'&&(mw.get(m.ref)||m).geometry).map(m=>{const e=mw.get(m.ref)||m,t=e.tags||{};return{k:t.tunnel&&t.tunnel!='no'?0:t.bridge&&t.bridge!='no'?1:2,p:e.geometry.filter(Boolean).map(q=>P(q.lon,q.lat))}});
 // start from the end that touches only one other piece, then keep taking the nearest piece
 const ends=ws.flatMap((w,i)=>[[i,0],[i,1]]),at=([i,e])=>e?ws[i].p.at(-1):ws[i].p[0];let st=ends.map(q=>[Math.min(...ends.filter(r=>r[0]!=q[0]).map(r=>D(at(q),at(r)))),q]).sort((a,b)=>b[0]-a[0])[0][1];
 const left=new Set(ws.keys()),out=[];let cur=at(st),gap=0;while(left.size){let b=null,bd=1e9;for(const i of left)for(const e of[0,1]){const d=D(cur,at([i,e]));if(d<bd){bd=d;b=[i,e]}}if(bd>3000)break;gap=Math.max(gap,bd);left.delete(b[0]);const w=ws[b[0]],p=b[1]?w.p.slice().reverse():w.p,last=out.at(-1);if(last&&last.k==w.k)last.p.push(...p.slice(1));else out.push({k:w.k,p:last?[last.p.at(-1),...p.slice(bd<1?1:0)]:p});cur=p.at(-1)}
 for(const q of out)q.p=rdp(q.p,3);const len=out.reduce((s,q)=>s+q.p.reduce((t,p,i)=>i?t+D(p,q.p[i-1]):t,0),0);console.log(ref,'km',(len/1e4).toFixed(1),'pieces',out.map(q=>q.k).join(''),'largest gap m',(gap/10).toFixed(0),'unused',left.size);
 return{name:ref+' Line',col,parts:out.map(q=>[q.k,q.p.flat()])}});
const toLine=(x,z,l)=>{let b=[1e9,0];for(const[k,f]of l.parts)for(let i=2;i<f.length;i+=2){const d=seg2(x,z,[f[i-2],f[i-1]],[f[i],f[i+1]]);if(d<b[0])b=[d,k]}return b};
const stations=[];for(const e of mr){const t=e.tags||{};if(e.type!='node'||t.railway!='station'||t.station!='subway')continue;const p=P(e.lon,e.lat),on=metro.map((l,i)=>[i,...toLine(...p,l)]).filter(q=>q[1]<1500);if(!on.length)continue;if(stations.some(s=>s[2]==t.name&&D(s,p)<4000))continue;stations.push([...p,t.name.replace(/ metro station$/i,''),t['name:kn']||0,on.sort((a,b)=>a[1]-b[1])[0][2]?1:0,on.map(q=>q[0])])}
const exits=[...new Map([...mr.filter(e=>e.type=='node'&&e.tags?.railway=='subway_entrance'),...wide.exits].map(e=>[e.id,e])).values()].map(e=>P(e.lon,e.lat)).filter(p=>stations.some(s=>D(s,p)<4000)&&inB(...p,-50)&&!inBld(...p));console.log('stations',stations.length,'on the map',stations.filter(s=>inB(s[0],s[1])).length,'entrances',exits.length);
// ---- tiles: coordinates are relative to the tile corner, and each point after the first is relative to the one before
const TS=20000,nx=Math.ceil((bx1-bx0)/TS),nz=Math.ceil((bz1-bz0)/TS),tiles=new Map(),tile=(x,z)=>{const i=Math.max(0,Math.min(nx-1,Math.floor((x-bx0)/TS))),j=Math.max(0,Math.min(nz-1,Math.floor((z-bz0)/TS))),k=i+'_'+j;return tiles.get(k)||tiles.set(k,{x:bx0+i*TS,z:bz0+j*TS,b:[],r:[],t:[],s:[],o:[]}).get(k)};
const rel=(f,t)=>{const o=[];let x=t.x,z=t.z;for(let i=0;i<f.length;i+=2){o.push(f[i]-x,f[i+1]-z);x=f[i];z=f[i+1]}return o};
for(const b of keep){const q=rec(b),t=tile(...cen(b.o));t.b.push([q[0],q[1],q[2],q[3],q[4],q[5],rel(q[6],t),...(q[7].length?[q[7].map(h=>rel(h,t))]:[])])}
for(const r of roads){if(r.tun)continue;const m=r.g[r.g.length>>1],t=tile(...m);t.r.push([r.c,r.w,r.l,r.ow,rel(rdp(r.g,3).flat(),t)])}
for(let i=0;i<T.length;i+=4){const t=tile(T[i],T[i+1]);t.t.push(T[i]-t.x,T[i+1]-t.z,T[i+2],T[i+3])}
// small outer streets: ends are network junctions, or -1, -2... for junctions of small streets only
const onid=new Map(),ON=n=>nid.has(n)?nid.get(n):-1-(onid.get(n)??(onid.set(n,onid.size),onid.size-1));for(const s of outer){const p=rdp(s.g,6),t=tile(...s.g[s.g.length>>1]);t.o.push({c:s.c,n:s.n||'',L:s.L,p:p.flat()});t.s.push([ON(s.a),ON(s.b),s.c,s.l,s.ow,s.L,(s.br?1:0)|(s.tun?2:0),s.n||0,rel(p.flat(),t)])}
fs.rmSync('public/map/t',{recursive:true,force:true});fs.mkdirSync('public/map/t',{recursive:true});const list=[];let nth=0;for(const[k,t]of[...tiles].sort((a,b)=>a[0]<b[0]?-1:1)){const j=JSON.stringify({b:t.b,r:t.r,t:t.t,s:t.s});fs.writeFileSync(`public/map/t/${k}.json`,j);list.push([...k.split('_').map(Number),t.b.length,j.length,nth,t.s.length]);nth+=t.s.length}
// ---- the third map had numbers for small outer streets too. Most of its streets are still one street, drawn the same way: `same` holds runs of those as [number there, number here, how many].
{const small=[...tiles].sort((a,b)=>a[0]<b[0]?-1:1).flatMap(q=>q[1].o),pcs=[],cut=(i,p)=>{let s=0;for(let k=2;k<p.length;k+=2){const L=Math.hypot(p[k]-p[k-2],p[k+1]-p[k-1]);pcs.push({i,s,L,a:[p[k-2],p[k-1]],b:[p[k],p[k+1]]});s+=L}};edges.forEach((e,i)=>{if(e[6])cut(i,e[9])});small.forEach((s,i)=>cut(OUT+i,s.p));
 const near=grid(pcs,q=>[Math.min(q.a[0],q.b[0])-30,Math.min(q.a[1],q.b[1])-30,Math.max(q.a[0],q.b[0])+30,Math.max(q.a[1],q.b[1])+30]),is=i=>{if(i<OUT)return onEdges.is(i);const s=small[i-OUT];return[s.c,s.n,s.L]};
 const net=openNet(outerMap('net')),b=outerMap('base'),olds=streetsOf(net);for(const[i,j,,,n1,many]of b.tiles)if(many)outerMap(`t/${i}_${j}`).s.forEach((q,k)=>{let x=b.bounds[0]+i*b.size,z=b.bounds[1]+j*b.size;olds.push([OUT+n1+k,q[2],q[7]||'',q[8].map((v,m)=>m%2?z+=v:x+=v)])});
 const w=whereNow(net.edges.length,olds,'third',{at:(x,z)=>near(x,z).map(i=>pcs[i]),is}),same=[],e=[],len={};for(const q of w.e){if(q.length==4&&q[3]==1){const m=same.length-3;if(m>=0&&same[m]+same[m+2]==q[0]&&same[m+1]+same[m+2]==q[1])same[m+2]++;else same.push(q[0],q[1],1);continue}e.push(q);if(q.length==4&&q[1]>=OUT)len[q[1]]=is(q[1])[2]}
 was['osm-2026-12-22-outer']={n:w.n,e,same,len};console.log('third map: runs',same.length/3,'others',e.length)}
const thin=(o,e)=>{let k=1;o.forEach((p,i)=>{if(D(p,o[0])>D(o[k],o[0]))k=i});return[...rdp(o.slice(0,k+1),e).slice(0,-1),...rdp([...o.slice(k),o[0]],e).slice(0,-1)]};// closed outline: two halves
const clean=areas.map(a=>[a.k,thin(a.o,a.o.some(p=>inC(...p))?6:14).flat(),a.h.map(h=>h.flat()),a.n||0]).filter(a=>a[1].length>5);
fs.writeFileSync('public/map/base.json',JSON.stringify({v:3,map:MAP,origin:[LON0,LAT0],bounds:[bx0,bz0,bx1,bz1],size:TS,tiles:list,areas:clean,air:strips.map(s=>[s.k,s.w,s.n,rdp(s.g,3).flat()]),metro,stations,exits:exits.flat(),buildings:keep.length}));
// names once each, and points as steps from the street's first junction
{const T=new Map(),nm=n=>T.get(n)??(T.set(n,T.size),T.size-1);const E=edges.map(e=>{const g=e[9],a=nodes[e[0]],o=[];let[x,z]=a;if(g[0]!=x||g[1]!=z)throw new Error('street does not start at its junction');for(let i=2;i<g.length;i+=2){o.push(g[i]-x,g[i+1]-z);x=g[i];z=g[i+1]}return[...e.slice(0,8),nm(e[8]),o]});fs.writeFileSync('public/map/net.json',JSON.stringify({nodes:nodes.flat(),edges:E,zones,main:nMain,names:[...T.keys()]}))}
fs.writeFileSync('public/map/old.json',JSON.stringify(was));
const kb=f=>(fs.statSync(f).size/1024|0)+'KB';
console.log({buildings:keep.length,kept:keep.filter(b=>oldCore.has(b.id)).length+' of '+oldCore.size,src,kinds:keep.reduce((m,b)=>(m[b.k]=(m[b.k]||0)+1,m),{}),areas:clean.length,roads:roads.length,trees:T.length/4,nodes:nodes.length,edges:edges.length,outer:outer.length,outerNodes:onid.size,areaKB:JSON.stringify(clean).length/1024|0,old:kb('public/map/old.json'),main:nMain,zones:zones.length,tiles:list.length,biggest:list.reduce((a,b)=>Math.max(a,b[2]),0),tileKB:list.reduce((a,b)=>a+b[3],0)/1024|0,base:kb('public/map/base.json'),net:kb('public/map/net.json')});
// ---- the whole city from afar: how much of each spot is roofs (red), main roads (green) and small streets (blue), 0 to 15 of 15
{const PX=3072,K=4,pw=PX,ph=Math.round(PX*(bz1-bz0)/(bx1-bx0)),w=pw*K,h=ph*K,sc=w/(bx1-bx0),lay=()=>new Uint8Array(w*h),fill=(L,r)=>{const q=r.map(p=>[(p[0]-bx0)*sc,(p[1]-bz0)*sc]),[,a,,b]=rbb(q);for(let y=Math.max(0,Math.floor(a));y<=Math.min(h-1,b);y++){const c=y+.5,xs=[];for(let i=0,j=q.length-1;i<q.length;j=i++)if((q[i][1]>c)!=(q[j][1]>c))xs.push((q[j][0]-q[i][0])*(c-q[i][1])/(q[j][1]-q[i][1])+q[i][0]);xs.sort((u,v)=>u-v);for(let i=0;i+1<xs.length;i+=2)L.fill(1,y*w+Math.max(0,Math.round(xs[i])),y*w+Math.max(0,Math.min(w,Math.round(xs[i+1]))))}};
 const line=(L,g,wd)=>{const r=Math.max(.5,wd*sc/2);for(let i=1;i<g.length;i++){const a=g[i-1],b=g[i],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])*sc));for(let k=0;k<=n;k++){const x=(a[0]+(b[0]-a[0])*k/n-bx0)*sc,y=(a[1]+(b[1]-a[1])*k/n-bz0)*sc;for(let v=Math.round(y-r);v<y+r;v++)if(v>=0&&v<h){const p=Math.max(0,Math.round(x-r)),q=Math.min(w,Math.round(x+r));if(q>p)L.fill(1,v*w+p,v*w+q)}}}};
 const L=[lay(),lay(),lay()];for(const b of keep)fill(L[0],b.o);for(const r of roads)if(!r.tun&&r.c<7)line(L[r.c<5?1:2],r.g,r.c<5?r.w+(r.c<3?80:40):r.w);
 const raw=Buffer.alloc(ph*(pw*3+1));for(let y=0;y<ph;y++)for(let x=0;x<pw;x++)for(let c=0;c<3;c++){let n=0;for(let j=0;j<K;j++)for(let i=0;i<K;i++)n+=L[c][(y*K+j)*w+x*K+i];const lv=c==1?4:3;raw[y*(pw*3+1)+1+x*3+c]=Math.round(Math.round(n/16*lv)*255/lv)}
 const crcT=Array.from({length:256},(_,n)=>{let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c>>>0}),crc=b=>{let c=~0>>>0;for(const v of b)c=crcT[(c^v)&255]^(c>>>8);return~c>>>0},chunk=(t,d)=>{const b=Buffer.concat([Buffer.from(t),d]),o=Buffer.alloc(b.length+8);o.writeUInt32BE(d.length);b.copy(o,4);o.writeUInt32BE(crc(b),b.length+4);return o},hd=Buffer.alloc(13);hd.writeUInt32BE(pw);hd.writeUInt32BE(ph,4);hd.set([8,2,0,0,0],8);
 fs.writeFileSync('public/map/over.png',Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',hd),chunk('IDAT',zlib.deflateSync(raw,{level:9})),chunk('IEND',Buffer.alloc(0))]));console.log('over.png',pw,ph,kb('public/map/over.png'))}
