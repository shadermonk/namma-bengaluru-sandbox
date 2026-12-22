// Converts raw OSM + Open Buildings data into compact game data. Units in output: decimetres, x = east, z = south.
import fs from 'fs';import proj4 from 'proj4';
const rd=f=>JSON.parse(fs.readFileSync('data/raw/'+f+'.json'));
const LON0=77.6025,LAT0=12.9765,KX=111320*Math.cos(LAT0*Math.PI/180),KY=110650;
const P=(lon,lat)=>[Math.round((lon-LON0)*KX*10),Math.round(-(lat-LAT0)*KY*10)];
const [S,W,N,E]=[12.964,77.582,12.989,77.623];const [bx0,bz1]=P(W,S),[bx1,bz0]=P(E,N);const inB=(x,z,m=0)=>x>=bx0-m&&x<=bx1+m&&z>=bz0-m&&z<=bz1+m;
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
const rbb=r=>[Math.min(...r.map(p=>p[0])),Math.min(...r.map(p=>p[1])),Math.max(...r.map(p=>p[0])),Math.max(...r.map(p=>p[1]))];
// ---- heights raster
const hm=rd('heights'),f32=n=>new Float32Array(fs.readFileSync(`data/raw/heights_b${n}.f32`).buffer.slice(0));
const f=n=>{const b=fs.readFileSync(`data/raw/heights_b${n}.f32`);return new Float32Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.length))};
const HB=f(1),PB=f(2);const utm='+proj=utm +zone=43 +datum=WGS84 +units=m +no_defs';
const cor=[[W,S],[E,S],[W,N]].map(p=>proj4(utm,p)),lc=[P(W,S),P(E,S),P(W,N)];// affine local->utm
const ax=(cor[1][0]-cor[0][0])/(lc[1][0]-lc[0][0]),ay=(cor[1][1]-cor[0][1])/(lc[1][0]-lc[0][0]),cx=(cor[2][0]-cor[0][0])/(lc[2][1]-lc[0][1]),cy=(cor[2][1]-cor[0][1])/(lc[2][1]-lc[0][1]);
const px=(x,z)=>{const u=cor[0][0]+(x-lc[0][0])*ax+(z-lc[0][1])*cx,v=cor[0][1]+(x-lc[0][0])*ay+(z-lc[0][1])*cy;const i=Math.floor((u-hm.x0)/hm.res),j=Math.floor((hm.y1-v)/hm.res);return i<0||j<0||i>=hm.w||j>=hm.h?-1:j*hm.w+i};
const rasterH=r=>{const[a,b,c,d]=rbb(r),v=[],st=Math.max(15,Math.min(60,(c-a)/12));for(let x=a+st/2;x<c;x+=st)for(let z=b+st/2;z<d;z+=st)if(inR(r,x,z)){const k=px(x,z);if(k>=0&&PB[k]>.2&&HB[k]>1.5)v.push(HB[k])}if(v.length<2)return 0;v.sort((p,q)=>p-q);return v[Math.floor(v.length*.75)]};
// ---- land
const land=rd('core_land').elements,areas=[],luse=[],pow=[];
for(const e of land){const t=e.tags||{};if(e.type=='node'){if(t.amenity=='place_of_worship')pow.push({p:P(e.lon,e.lat),r:t.religion});continue}
 if(t.railway&&!t.landuse&&!t.natural)continue;
 let k=null;if(t.natural=='water'||t.leisure=='swimming_pool')k='water';else if(t.natural=='wood'||t.landuse=='forest')k='wood';else if(t.leisure=='pitch')k='pitch';else if(t.leisure=='stadium')k='stadium';else if(t.leisure=='park'||t.leisure=='garden'||t.leisure=='golf_course')k='park';else if(['scrub','shrubbery','grassland'].includes(t.natural)||['grass','recreation_ground','village_green','flowerbed','plant_nursery'].includes(t.landuse))k='grass';else if(t.leisure=='playground'||t.natural=='sand')k='sand';else if(t.leisure=='sports_centre')k='grass';
 for(const p of polys(e)){if(p.o.length<3)continue;if(k&&Math.abs(area(p.o))>25)areas.push({k,o:p.o,h:p.h,n:t.name});if(t.landuse)luse.push({k:t.landuse,o:p.o});if(t.amenity=='place_of_worship')pow.push({o:p.o,r:t.religion})}}
const ord={grass:0,park:1,wood:2,sand:3,stadium:4,pitch:5,water:6};areas.sort((a,b)=>ord[a.k]-ord[b.k]||Math.abs(area(b.o))-Math.abs(area(a.o)));
const lug=grid(luse,l=>rbb(l.o),2000);
// ---- buildings
const HOVER={'Vidhana Soudha':26,'Vikasa Soudha':26,'Karnataka High Court':17,'State Central Library':11};
const B=[];let src={tag:0,raster:0,guess:0};
for(const e of rd('core_buildings').elements){const t=e.tags||{};if(t.location=='underground'||+t.layer<0)continue;for(const p of polys(e)){let o=p.o;if(o.length<3)continue;const a=Math.abs(area(o));if(a<9)continue;const c=cen(o);if(!inB(...c))continue;
 let h=parseFloat(t.height)||0,min=parseFloat(t.min_height)||0,s='tag';if(!h&&+t['building:levels'])h=+t['building:levels']*3.4+.6;if(HOVER[t.name])h=HOVER[t.name];
 if(!h){h=rasterH(o);s='raster'}if(!h){h=a<40?3.6:6.8;s='guess'}src[s]++;h=Math.max(3.2,Math.min(125,h));
 const b=t.building,lu=lug(...c).map(i=>luse[i]).filter(l=>inR(l.o,...c)).map(l=>l.k);const w=pow.find(q=>q.o?inR(q.o,...c)&&a>30:inR(o,...q.p));
 let k=0;if(['temple','church','cathedral','chapel','mosque'].includes(b)||w){const r=b=='temple'?'hindu':b=='mosque'?'muslim':['church','cathedral','chapel'].includes(b)?'christian':w?.r;k=r=='hindu'?4:r=='christian'?5:r=='muslim'?6:3}
 else if(['roof','kiosk','shed','garage'].includes(b))k=7;else if(b=='construction')k=8;else if(b=='train_station')k=9;else if(['school','college','university','hospital','government','public','civic'].includes(b)||t.amenity||t.office=='government')k=3;
 else if(['commercial','office','retail','hotel','industrial'].includes(b)||t.shop||t.office)k=2;else if(b=='apartments')k=1;
 else if(lu.includes('commercial')||lu.includes('retail'))k=h>9?2:0;else if(h>13)k=lu.includes('residential')?1:(rnd()<.5?1:2);
 if(t.leisure=='stadium')continue;
 const herit=t.heritage||/Vidhana Soudha|High Court|Central Library|Cathedral|Holy Trinity|Museum|Raj Bhavan|Hudson Memorial|Palace/.test(t.name||'')?1:0;
 B.push({id:(e.type=='way'?'w':'r')+e.id,o,h:p.h,H:Math.round(h*10),m:Math.round(min*10),k,n:t.name||t['addr:housename'],a,herit,part:!!t['building:part']&&!t.building})}}
const bg=grid(B,b=>rbb(b.o));const inBld=(x,z)=>bg(x,z).some(i=>inR(B[i].o,x,z));
const keep=B.filter(b=>{if(!b.part)return true;const c=cen(b.o);const host=bg(...c).map(i=>B[i]).find(q=>q!==b&&!q.part&&inR(q.o,...c));return!(host&&Math.abs(host.H-b.H)<8)});
// ---- roads
const DR={motorway:0,motorway_link:0,trunk:1,trunk_link:1,primary:2,primary_link:2,secondary:3,secondary_link:3,tertiary:4,tertiary_link:4,unclassified:5,residential:5,living_street:6,service:7,pedestrian:8,footway:9,path:9,steps:9,cycleway:9};
const lanesOf=(t,c)=>{const l=parseInt(t.lanes);if(l)return Math.min(8,l);const ow=t.oneway=='yes'||t.oneway=='-1';if(/_link/.test(t.highway))return ow?1:2;return[ow?3:6,ow?3:6,ow?3:4,ow?2:4,2,2,1,1,2,1][c]};
const wid=(l,c)=>c==9?2:c==8?6:c==7?3.6:c==6?4.6:c==5?6.4:Math.max(5,l*3.2+.6);
const roads=[],ways=new Map();
for(const e of rd('core_roads').elements){const t=e.tags,c=DR[t.highway];if(c===undefined||e.geometry.length<2)continue;if(t.area=='yes')continue;const tun=t.tunnel&&t.tunnel!='no';const l=lanesOf(t,c),ow=t.oneway=='yes'||t.junction=='roundabout'?1:t.oneway=='-1'?-1:0;
 if(c<7&&t.access!='private')ways.set(e.id,{c,l,ow,n:t.name,nodes:e.nodes,g:e.geometry.map(p=>P(p.lon,p.lat)),br:!!t.bridge&&t.bridge!='no',tun:!!tun});
 if(c==9&&(t.footway=='crossing'||t.footway=='sidewalk'||t.indoor=='yes'||t.level<0)||tun&&c>6)continue;
 roads.push({c,w:Math.round(wid(l,c)*10),l,ow,n:c<7?t.name:undefined,br:t.bridge&&t.bridge!='no'?(+t.layer||1):0,tun:tun?1:0,g:e.geometry.map(p=>P(p.lon,p.lat))})}
const hasCity=fs.existsSync('data/raw/city_main.json');
if(hasCity)for(const e of rd('city_main').elements){if(ways.has(e.id)||!e.geometry)continue;const t=e.tags,c=DR[t.highway];ways.set(e.id,{c,l:lanesOf(t,c),ow:t.oneway=='yes'||t.junction=='roundabout'?1:t.oneway=='-1'?-1:0,n:t.name,nodes:e.nodes,g:e.geometry.map(p=>P(p.lon,p.lat)),br:!!t.bridge&&t.bridge!='no',tun:!!t.tunnel&&t.tunnel!='no'})}
// ---- traffic graph: split at shared nodes, then merge plain degree-2 chains
const pos=new Map(),adj=new Map();let segs=[];const cnt=new Map();
for(const w of ways.values()){w.nodes.forEach((n,i)=>{pos.set(n,w.g[i]);cnt.set(n,(cnt.get(n)||0)+(i==0||i==w.nodes.length-1?1:2))})}
for(const w of ways.values()){let s=0;for(let i=1;i<w.nodes.length;i++)if(i==w.nodes.length-1||cnt.get(w.nodes[i])>2){segs.push({a:w.nodes[s],b:w.nodes[i],g:w.g.slice(s,i+1),c:w.c,l:w.l,ow:w.ow,n:w.n,br:w.br,tun:w.tun});s=i}}
for(const s of segs)if(s.ow==-1){[s.a,s.b]=[s.b,s.a];s.g.reverse();s.ow=1}
const add=(n,s)=>(adj.get(n)||adj.set(n,new Set()).get(n)).add(s);segs.forEach(s=>{add(s.a,s);add(s.b,s)});
for(const[n,set]of adj){if(set.size!=2)continue;const[s,t]=[...set];if(s===t||s.c!=t.c||s.l!=t.l||s.ow!=t.ow||s.br!=t.br||s.tun!=t.tun)continue;
 let A=s,Bb=t;if(s.ow){if(s.b==n&&t.a==n);else if(t.b==n&&s.a==n){A=t;Bb=s}else continue}else{if(A.b!=n){[A.a,A.b]=[A.b,A.a];A.g.reverse()}if(Bb.a!=n){[Bb.a,Bb.b]=[Bb.b,Bb.a];Bb.g.reverse()}}
 if(A.a==Bb.b)continue;const m={...A,b:Bb.b,g:A.g.concat(Bb.g.slice(1)),n:A.n||Bb.n};for(const q of[A,Bb]){adj.get(q.a).delete(q);adj.get(q.b).delete(q);q.dead=1}segs.push(m);add(m.a,m);add(m.b,m)}
segs=segs.filter(s=>!s.dead&&s.a!=s.b);
const rdp=(p,e)=>{if(p.length<3)return p;let m=0,k=0;const[a,b]=[p[0],p.at(-1)],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz)||1;for(let i=1;i<p.length-1;i++){const d=Math.abs((p[i][0]-a[0])*dz-(p[i][1]-a[1])*dx)/L;if(d>m){m=d;k=i}}return m>e?rdp(p.slice(0,k+1),e).slice(0,-1).concat(rdp(p.slice(k),e)):[a,b]};
const nid=new Map(),nodes=[],edges=[];const NI=n=>{if(!nid.has(n)){nid.set(n,nodes.length);nodes.push(pos.get(n))}return nid.get(n)};
// largest strongly connected component
{const F=new Map(),R=new Map();const ad=(m,a,b)=>(m.get(a)||m.set(a,[]).get(a)).push(b);for(const s of segs){ad(F,s.a,s.b);ad(R,s.b,s.a);if(!s.ow){ad(F,s.b,s.a);ad(R,s.a,s.b)}}
 const bfs=(m,s)=>{const v=new Set([s]),q=[s];while(q.length)for(const y of m.get(q.pop())||[])if(!v.has(y)){v.add(y);q.push(y)}return v};let best=new Set();for(const st of segs.filter(s=>s.c==2&&inB(...s.g[0])).slice(0,6)){const a=bfs(F,st.a),b=bfs(R,st.a),c=new Set([...a].filter(x=>b.has(x)));if(c.size>best.size)best=c}
 const n0=segs.length;segs=segs.filter(s=>best.has(s.a)&&best.has(s.b));console.log('scc',n0,'->',segs.length)}
for(const s of segs){let L=0;for(let i=1;i<s.g.length;i++)L+=Math.hypot(s.g[i][0]-s.g[i-1][0],s.g[i][1]-s.g[i-1][1]);const core=s.g.some(p=>inB(...p));edges.push([NI(s.a),NI(s.b),s.c,s.l,s.ow,Math.round(L/10),core?1:0,(s.br?1:0)|(s.tun?2:0),s.n||'',(core?rdp(s.g,4):rdp(s.g,80)).flat()])}
// ---- zones
const HUB=[[77.735,12.985,1.8,1],[77.665,12.848,1.8,1],[77.620,13.046,1,1],[77.685,12.930,1.8,1],[77.605,12.973,1.6,.9],[77.625,12.935,1.2,.6],[77.520,13.030,2.2,.6],[77.575,12.978,1.2,.8],[77.645,12.955,1,.6],[77.70,12.96,1.2,.5]];
const js=(lo,la)=>Math.min(.85,.18+HUB.reduce((s,[a,b,r,w])=>s+w*.65*Math.exp(-(((lo-a)*108)**2+((la-b)*110)**2)/(2*r*r)),0));
const Z=new Map();for(const[lo,la,v]of rd('density')){const[x,z]=P(lo,la),c=inB(x,z,2000),g=c?5000:24000,k=(c?'c':'o')+Math.floor(x/g)+','+Math.floor(z/g);const q=Z.get(k)||Z.set(k,{x:0,z:0,h:0,j:0,v:0,c}).get(k),J=js(lo,la);q.x+=x*v;q.z+=z*v;q.v+=v;q.h+=v*(1-J);q.j+=v*J}
const deg=new Map();edges.forEach(e=>{deg.set(e[0],(deg.get(e[0])||0)+1);deg.set(e[1],(deg.get(e[1])||0)+1)});
const zones=[...Z.values()].filter(q=>q.v>2e4).map(q=>{const x=q.x/q.v,z=q.z/q.v;const nd=nodes.map((p,i)=>[Math.hypot(p[0]-x,p[1]-z),i]).filter(p=>deg.get(p[1])>1).sort((a,b)=>a[0]-b[0]);const pick=[];const sep=q.c?900:5000;for(const[d,i]of nd){if(pick.length>=6)break;if(d>(q.c?4000:22000)&&pick.length)break;if(pick.every(j=>Math.hypot(nodes[i][0]-nodes[j][0],nodes[i][1]-nodes[j][1])>sep))pick.push(i)}return[Math.round(x),Math.round(z),Math.round(q.h/1e3),Math.round(q.j/1e3),pick]});
// ---- trees
const T=[];const seg2=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));return Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz)};
const rs=[];for(const r of roads)if(!r.tun)for(let i=1;i<r.g.length;i++)rs.push({a:r.g[i-1],b:r.g[i],w:r.w/2});const rg=grid(rs,s=>[Math.min(s.a[0],s.b[0])-s.w-30,Math.min(s.a[1],s.b[1])-s.w-30,Math.max(s.a[0],s.b[0])+s.w+30,Math.max(s.a[1],s.b[1])+s.w+30]);
const onRoad=(x,z,m)=>rg(x,z).some(i=>seg2(x,z,rs[i].a,rs[i].b)<rs[i].w+m);
const ag=grid(areas,a=>rbb(a.o),1000);const bad=(x,z)=>ag(x,z).some(i=>(areas[i].k=='water'||areas[i].k=='pitch'||areas[i].k=='stadium')&&inR(areas[i].o,x,z));
const taken=new Set();const put=(x,z,sp,s)=>{const k=Math.round(x/50)+','+Math.round(z/50);if(taken.has(k)||!inB(x,z)||inBld(x,z)||bad(x,z)||onRoad(x,z,8))return;taken.add(k);T.push(Math.round(x),Math.round(z),sp,s)};
const sp=()=>{const r=rnd();return r<.62?0:r<.74?1:r<.86?2:3};// rain tree, tabebuia, palm, gulmohar
for(const e of land)if(e.type=='node'&&e.tags.natural=='tree')put(...P(e.lon,e.lat),sp(),80+rnd()*50|0);
for(const a of areas){const d={wood:110,park:230,grass:520}[a.k];if(!d)continue;const[x0,z0,x1,z1]=rbb(a.o),n=Math.abs(area(a.o))/d;let tries=0,ok=0;while(ok<n&&tries++<n*5){const x=x0+rnd()*(x1-x0),z=z0+rnd()*(z1-z0);if(inR(a.o,x,z)&&!a.h.some(h=>inR(h,x,z))){ok++;put(x,z,a.k=='wood'?(rnd()<.95?0:rnd()<.5?1:3):sp(),70+rnd()*70|0)}}}
for(const r of roads){if(r.c>6||r.c<2||r.br||r.tun)continue;for(let i=1;i<r.g.length;i++){const[a,b]=[r.g[i-1],r.g[i]],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let d=60;d<L;d+=130)for(const s of[-1,1])if(rnd()<(r.c<5?.5:.3)){const o=r.w/2+16,x=a[0]+(b[0]-a[0])*d/L-(b[1]-a[1])/L*o*s,z=a[1]+(b[1]-a[1])*d/L+(b[0]-a[0])/L*o*s;put(x,z,sp(),60+rnd()*50|0)}}}
// ---- metro
const metro=[],stations=[];for(const e of land){const t=e.tags;if(t.railway=='subway'&&t.bridge)metro.push(ring(e.geometry).flat());if(e.type=='node'&&t.railway=='station')stations.push([...P(e.lon,e.lat),t.name,+t.layer>0?1:0])}
const flat=r=>r.flat();
const out={v:1,origin:[LON0,LAT0],bounds:[bx0,bz0,bx1,bz1],buildings:keep.map(b=>[b.id,b.k,b.H,b.m,b.herit,b.n||0,flat(b.o),b.h.map(flat)]),areas:areas.map(a=>[a.k,flat(a.o),a.h.map(flat),a.n||0]),roads:roads.map(r=>[r.c,r.w,r.l,r.ow,r.br,r.tun,r.n||0,flat(r.g)]),trees:T,metro,stations};
fs.writeFileSync('public/map/core.json',JSON.stringify(out));
fs.writeFileSync('public/map/net.json',JSON.stringify({nodes:nodes.flat(),edges,zones}));
const kb=f=>(fs.statSync(f).size/1024|0)+'KB';
console.log({city:hasCity,buildings:keep.length,src,kinds:keep.reduce((m,b)=>(m[b.k]=(m[b.k]||0)+1,m),{}),areas:areas.length,roads:roads.length,trees:T.length/4,nodes:nodes.length,edges:edges.length,coreEdges:edges.filter(e=>e[6]).length,zones:zones.length,coreZones:[...Z.values()].filter(q=>q.c).length,metro:metro.length,core:kb('public/map/core.json'),net:kb('public/map/net.json')});
const hs=keep.map(b=>b.H/10).sort((a,b)=>a-b);console.log('height pct',[.1,.5,.9,.99].map(q=>hs[hs.length*q|0]));for(const n of['Vidhana Soudha','UB Tower','Karnataka High Court','Public Utility Building','Garuda Mall'])console.log(n,keep.find(b=>b.n==n)?.H/10);
