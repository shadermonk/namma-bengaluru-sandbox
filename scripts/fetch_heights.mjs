// Google Open Buildings 2.5D Temporal (CC BY 4.0), 2023 epoch: building height and presence for the detailed area at 4 m, read by HTTP range requests.
import fs from 'fs';import proj4 from 'proj4';import {fromUrl} from 'geotiff';
const utm='+proj=utm +zone=43 +datum=WGS84 +units=m +no_defs';
const [S,W,N,E]=[12.925,77.555,13.012,77.655],res=4;
const c=[[W,S],[E,S],[W,N],[E,N]].map(p=>proj4(utm,p));
const x0=Math.floor(Math.min(...c.map(p=>p[0]))/res)*res-20,x1=Math.ceil(Math.max(...c.map(p=>p[0]))/res)*res+20,y0=Math.floor(Math.min(...c.map(p=>p[1]))/res)*res-20,y1=Math.ceil(Math.max(...c.map(p=>p[1]))/res)*res+20;
const w=(x1-x0)/res,h=(y1-y0)/res,out=[new Float32Array(w*h),new Float32Array(w*h)];
const m=JSON.parse(fs.readFileSync('data/raw/manifest.json')),tiles=[];
for(const s of m.tilesets[0].sources){const a=s.affineTransform,tw=s.dimensions.width*a.scaleX,th=-s.dimensions.height*a.scaleY;if(a.translateX<x1&&a.translateX+tw>x0&&a.translateY>y0&&a.translateY-th<y1)tiles.push({u:s.uris[0],x0:a.translateX,y1:a.translateY,x1:a.translateX+tw,y0:a.translateY-th})}
console.log(w,h,tiles.length,'tiles');const jobs=[];const D=2400;
for(const t of tiles)for(let x=x0;x<x1;x+=D)for(let y=y0;y<y1;y+=D){const b=[Math.max(x,t.x0),Math.max(y,t.y0),Math.min(x+D,x1,t.x1),Math.min(y+D,y1,t.y1)];if(b[2]-b[0]>=res&&b[3]-b[1]>=res)jobs.push([t,b])}
const files=new Map();let done=0;
await Promise.all(Array.from({length:6},async()=>{while(jobs.length){const[t,b]=jobs.shift();if(!files.has(t.u))files.set(t.u,fromUrl('https://storage.googleapis.com/open-buildings-temporal-data/v1/geotiffs/3b'+t.u,{blockSize:1<<18}));const f=await files.get(t.u);
 const bw=Math.round((b[2]-b[0])/res),bh=Math.round((b[3]-b[1])/res),r=await f.readRasters({bbox:b,width:bw,height:bh,samples:[1,2]}),i0=Math.round((b[0]-x0)/res),j0=Math.round((y1-b[3])/res);
 for(let j=0;j<bh;j++)for(let i=0;i<bw;i++){const k=(j0+j)*w+i0+i;if(j0+j<h&&i0+i<w){out[0][k]=r[0][j*bw+i];out[1][k]=r[1][j*bw+i]}}done++}}));
fs.writeFileSync('data/raw/area_heights.json',JSON.stringify({x0,y1,res,w,h}));out.forEach((o,i)=>fs.writeFileSync(`data/raw/area_h${i+1}.f32`,Buffer.from(o.buffer)));
let n=0,s=0;for(let i=0;i<w*h;i++)if(out[1][i]>.3&&out[0][i]>1.5){n++;s+=out[0][i]}console.log(done,'windows; built share',(n/w/h).toFixed(3),'mean height',(s/n).toFixed(1));
