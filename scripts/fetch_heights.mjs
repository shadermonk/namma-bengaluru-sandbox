// Google Open Buildings 2.5D Temporal (CC BY 4.0), 2023 epoch. Reads only the core window via HTTP range requests.
import fs from 'fs';import proj4 from 'proj4';import {fromUrl} from 'geotiff';
const utm='+proj=utm +zone=43 +datum=WGS84 +units=m +no_defs';
const [S,W,N,E]=[12.964,77.582,12.989,77.623];
const url='https://storage.googleapis.com/open-buildings-temporal-data/v1/geotiffs/3bae4_2023_06_30/tile_hXqKtZuLh78.tif';
const c=[[W,S],[E,S],[W,N],[E,N]].map(p=>proj4(utm,p));
const x0=Math.floor(Math.min(...c.map(p=>p[0])))-20,x1=Math.ceil(Math.max(...c.map(p=>p[0])))+20,y0=Math.floor(Math.min(...c.map(p=>p[1])))-20,y1=Math.ceil(Math.max(...c.map(p=>p[1])))+20;
const t=await fromUrl(url,{maxRanges:8,blockSize:1<<18});const n=await t.getImageCount();
for(let i=0;i<n;i++){const im=await t.getImage(i);console.log(i,im.getWidth(),im.getHeight(),im.getSamplesPerPixel(),im.getBitsPerSample(),im.getTileWidth(),im.fileDirectory.PlanarConfiguration??'')}
const im=await t.getImage(0);console.log(im.getGDALMetadata?.(0),im.getGDALMetadata?.(1),im.getGDALMetadata?.(2));
const res=2,w=Math.round((x1-x0)/res),h=Math.round((y1-y0)/res);
const r=await t.readRasters({bbox:[x0,y0,x1,y1],width:w,height:h,samples:[0,1,2]});
const st=a=>{let m=-1e9,mi=1e9,s=0;for(const v of a){if(v>m)m=v;if(v<mi)mi=v;s+=v}return[mi,m,s/a.length]};
console.log(w,h,r.map(st));
fs.writeFileSync('data/raw/heights.json',JSON.stringify({x0,y1,res,w,h}));
for(let b=0;b<3;b++)fs.writeFileSync(`data/raw/heights_b${b}.f32`,Buffer.from(Float32Array.from(r[b]).buffer));
