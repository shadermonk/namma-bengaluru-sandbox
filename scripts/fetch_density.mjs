// City-wide built volume on a 500 m grid from Google Open Buildings 2.5D overviews (~8 m), used as a proxy for homes and jobs.
import fs from 'fs';import proj4 from 'proj4';import {fromUrl} from 'geotiff';
const utm='+proj=utm +zone=43 +datum=WGS84 +units=m +no_defs';const [S,W,N,E]=[12.84,77.47,13.11,77.76];
const c=[[W,S],[E,S],[W,N],[E,N]].map(p=>proj4(utm,p));const X0=Math.min(...c.map(p=>p[0])),X1=Math.max(...c.map(p=>p[0])),Y0=Math.min(...c.map(p=>p[1])),Y1=Math.max(...c.map(p=>p[1]));
const m=JSON.parse(fs.readFileSync('data/raw/manifest.json'));const tiles=[];
for(const s of m.tilesets[0].sources){const a=s.affineTransform,w=s.dimensions.width*a.scaleX,h=-s.dimensions.height*a.scaleY;if(a.translateX<X1&&a.translateX+w>X0&&a.translateY>Y0&&a.translateY-h<Y1)tiles.push({u:s.uris[0],x:a.translateX,y:a.translateY,w,h})}
console.log(tiles.length,'tiles');const cell=500,g=new Map();
await Promise.all(tiles.map(async t=>{const f=await fromUrl('https://storage.googleapis.com/open-buildings-temporal-data/v1/geotiffs/3b'+t.u,{blockSize:1<<18});
 const n=await f.getImageCount();let im;for(let i=0;i<n;i++){const k=await f.getImage(i);if(k.getWidth()>=1500&&k.getWidth()<=1600)im=k}
 const w=im.getWidth(),h=im.getHeight(),r=await im.readRasters({samples:[1,2]}),px=t.w/w;
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const H=r[0][j*w+i],P=r[1][j*w+i];if(!(H>1.5&&P>0.25))continue;const x=t.x+(i+.5)*px,y=t.y-(j+.5)*px;const k=Math.floor(x/cell)+','+Math.floor(y/cell);g.set(k,(g.get(k)||0)+H*px*px)}
}));
const out=[];for(const[k,v]of g){const[a,b]=k.split(',').map(Number);const[lon,lat]=proj4(utm,'WGS84',[(a+.5)*cell,(b+.5)*cell]);if(lat>S&&lat<N&&lon>W&&lon<E)out.push([+lon.toFixed(5),+lat.toFixed(5),Math.round(v)])}
fs.writeFileSync('data/raw/density.json',JSON.stringify(out));out.sort((a,b)=>b[2]-a[2]);console.log(out.length,'cells',out.slice(0,6));
