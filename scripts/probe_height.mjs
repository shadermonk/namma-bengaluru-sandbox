import fs from 'fs';import proj4 from 'proj4';
const utm='+proj=utm +zone=43 +datum=WGS84 +units=m +no_defs';
const [x,y]=proj4(utm,[77.6025,12.9765]);console.log('centre utm',x,y);
const m=JSON.parse(fs.readFileSync('data/raw/manifest.json'));
console.log(Object.keys(m),(m.tilesets||[]).length);
let hits=[];for(const t of m.tilesets||[])for(const s of t.sources||[]){const a=s.affineTransform||t.affineTransform;if(!a)continue;const d=s.dimensions||{};const w=(d.width||0)*Math.abs(a.scaleX),h=(d.height||0)*Math.abs(a.scaleY);if(x>=a.translateX&&x<=a.translateX+w&&y<=a.translateY&&y>=a.translateY-h)hits.push([s.uris,a,d]);}
console.log(JSON.stringify(hits).slice(0,900));
