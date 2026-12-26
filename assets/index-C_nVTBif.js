(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,M=33777,N=33778,P=33779,F=35840,te=35841,I=35842,ne=35843,re=36196,ie=37492,ae=37496,oe=37488,L=37489,se=37490,ce=37491,le=37808,ue=37809,de=37810,fe=37811,pe=37812,me=37813,R=37814,he=37815,ge=37816,_e=37817,ve=37818,ye=37819,be=37820,xe=37821,Se=36492,Ce=36494,we=36495,Te=36283,Ee=36284,De=36285,Oe=36286,ke=2300,Ae=2301,z=2302,je=2303,Me=2400,Ne=2401,B=2402,Pe=3200,Fe=`srgb`,V=`srgb-linear`,Ie=`linear`,Le=`srgb`,Re=7680,ze=35044,Be=2e3;function Ve(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function He(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ue(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function We(){let e=Ue(`canvas`);return e.style.display=`block`,e}var Ge={};function Ke(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function qe(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Je(...e){let t=e.join(` `);t in Ge||(Ge[t]=!0,H(...e))}function Ye(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var W={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Xe=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},G=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Ze=Math.PI/180,Qe=180/Math.PI;function $e(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(G[e&255]+G[e>>8&255]+G[e>>16&255]+G[e>>24&255]+`-`+G[t&255]+G[t>>8&255]+`-`+G[t>>16&15|64]+G[t>>24&255]+`-`+G[n&63|128]+G[n>>8&255]+`-`+G[n>>16&255]+G[n>>24&255]+G[r&255]+G[r>>8&255]+G[r>>16&255]+G[r>>24&255]).toLowerCase()}function et(e,t,n){return Math.max(t,Math.min(n,e))}function tt(e,t){return(e%t+t)%t}function nt(e,t,n){return(1-n)*e+n*t}function rt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function it(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function at(e,t){if(t.constructor===Float32Array)return e;let n=it(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ot(e,t){if(t.constructor===Float32Array)return e;let n=it(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var st=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ct=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ut.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ut.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lt.copy(this).projectOnVector(e),this.sub(lt)}reflect(e){return this.sub(lt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lt=new K,ut=new ct,q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Je(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(dt.makeScale(e,t)),this}rotate(e){return Je(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(dt.makeRotation(-e)),this}translate(e,t){return Je(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(dt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dt=new q,ft=new q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pt=new q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mt(){let e={enabled:!0,workingColorSpace:V,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=gt(e.r),e.g=gt(e.g),e.b=gt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=_t(e.r),e.g=_t(e.g),e.b=_t(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ie:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[V]:{primaries:t,whitePoint:r,transfer:Ie,toXYZ:ft,fromXYZ:pt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:r,transfer:Le,toXYZ:ft,fromXYZ:pt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),e}var ht=mt();function gt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function _t(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var vt,yt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vt===void 0&&(vt=Ue(`canvas`)),vt.width=e.width,vt.height=e.height;let t=vt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=vt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ue(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=gt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(gt(t[e]/255)*255):t[e]=gt(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},bt=0,xt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bt++}),this.uuid=$e(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(St(r[t].image)):e.push(St(r[t]))}else e=St(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function St(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?yt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var Ct=0,wt=new K,Tt=class r extends Xe{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ct++}),this.uuid=$e(),this.name=``,this.source=new xt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wt).x}get height(){return this.source.getSize(wt).y}get depth(){return this.source.getSize(wt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tt.DEFAULT_IMAGE=null,Tt.DEFAULT_MAPPING=300,Tt.DEFAULT_ANISOTROPY=1;var Et=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dt=class extends Xe{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Tt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new xt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ot=class extends Dt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},kt=class extends Tt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},At=class extends Tt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},J=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/jt.setFromMatrixColumn(e,0).length(),i=1/jt.setFromMatrixColumn(e,1).length(),a=1/jt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nt,e,Pt)}lookAt(e,t,n){let r=this.elements;return Lt.subVectors(e,t),Lt.lengthSq()===0&&(Lt.z=1),Lt.normalize(),Ft.crossVectors(n,Lt),Ft.lengthSq()===0&&(Math.abs(n.z)===1?Lt.x+=1e-4:Lt.z+=1e-4,Lt.normalize(),Ft.crossVectors(n,Lt)),Ft.normalize(),It.crossVectors(Lt,Ft),r[0]=Ft.x,r[4]=It.x,r[8]=Lt.x,r[1]=Ft.y,r[5]=It.y,r[9]=Lt.y,r[2]=Ft.z,r[6]=It.z,r[10]=Lt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],M=r[3],N=r[7],P=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*ee+c*P,i[12]=a*w+o*O+s*j+c*F,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*ee+f*P,i[13]=l*w+u*O+d*j+f*F,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*ee+g*P,i[14]=p*w+m*O+h*j+g*F,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*ee+b*P,i[15]=_*w+v*O+y*j+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=jt.set(r[0],r[1],r[2]).length(),o=jt.set(r[4],r[5],r[6]).length(),s=jt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Mt.copy(this);let c=1/a,l=1/o,u=1/s;return Mt.elements[0]*=c,Mt.elements[1]*=c,Mt.elements[2]*=c,Mt.elements[4]*=l,Mt.elements[5]*=l,Mt.elements[6]*=l,Mt.elements[8]*=u,Mt.elements[9]*=u,Mt.elements[10]*=u,t.setFromRotationMatrix(Mt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Be,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Be,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},jt=new K,Mt=new J,Nt=new K(0,0,0),Pt=new K(1,1,1),Ft=new K,It=new K,Lt=new K,Rt=new J,zt=new ct,Bt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-et(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(et(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zt.setFromEuler(this),this.setFromQuaternion(zt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bt.DEFAULT_ORDER=`XYZ`;var Vt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Ht=0,Ut=new K,Wt=new ct,Gt=new J,Kt=new K,qt=new K,Jt=new K,Yt=new ct,Xt=new K(1,0,0),Zt=new K(0,1,0),Qt=new K(0,0,1),$t={type:`added`},en={type:`removed`},tn={type:`childadded`,child:null},nn={type:`childremoved`,child:null},rn=class e extends Xe{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ht++}),this.uuid=$e(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new Bt,r=new ct,i=new K(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new J},normalMatrix:{value:new q}}),this.matrix=new J,this.matrixWorld=new J,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wt.setFromAxisAngle(e,t),this.quaternion.multiply(Wt),this}rotateOnWorldAxis(e,t){return Wt.setFromAxisAngle(e,t),this.quaternion.premultiply(Wt),this}rotateX(e){return this.rotateOnAxis(Xt,e)}rotateY(e){return this.rotateOnAxis(Zt,e)}rotateZ(e){return this.rotateOnAxis(Qt,e)}translateOnAxis(e,t){return Ut.copy(e).applyQuaternion(this.quaternion),this.position.add(Ut.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xt,e)}translateY(e){return this.translateOnAxis(Zt,e)}translateZ(e){return this.translateOnAxis(Qt,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Kt.copy(e):Kt.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),qt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gt.lookAt(qt,Kt,this.up):Gt.lookAt(Kt,qt,this.up),this.quaternion.setFromRotationMatrix(Gt),r&&(Gt.extractRotation(r.matrixWorld),Wt.setFromRotationMatrix(Gt),this.quaternion.premultiply(Wt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(U(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($t),tn.child=e,this.dispatchEvent(tn),tn.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(en),nn.child=e,this.dispatchEvent(nn),nn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($t),tn.child=e,this.dispatchEvent(tn),tn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qt,e,Jt),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qt,Yt,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};rn.DEFAULT_UP=new K(0,1,0),rn.DEFAULT_MATRIX_AUTO_UPDATE=!0,rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var an=class extends rn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},on={type:`move`},sn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(on)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new an;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},cn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ln={h:0,s:0,l:0},un={h:0,s:0,l:0};function dn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var fn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Fe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ht.workingColorSpace){if(e=tt(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=dn(i,r,e+1/3),this.g=dn(i,r,e),this.b=dn(i,r,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,t=Fe){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Fe){let n=cn[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gt(e.r),this.g=gt(e.g),this.b=gt(e.b),this}copyLinearToSRGB(e){return this.r=_t(e.r),this.g=_t(e.g),this.b=_t(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fe){return ht.workingToColorSpace(pn.copy(this),e),Math.round(et(pn.r*255,0,255))*65536+Math.round(et(pn.g*255,0,255))*256+Math.round(et(pn.b*255,0,255))}getHexString(e=Fe){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(pn.copy(this),t);let n=pn.r,r=pn.g,i=pn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Fe){ht.workingToColorSpace(pn.copy(this),e);let t=pn.r,n=pn.g,r=pn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ln),this.setHSL(ln.h+e,ln.s+t,ln.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ln),e.getHSL(un);let n=nt(ln.h,un.h,t),r=nt(ln.s,un.s,t),i=nt(ln.l,un.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new fn;fn.NAMES=cn;var mn=class extends rn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bt,this.environmentIntensity=1,this.environmentRotation=new Bt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hn=new K,gn=new K,_n=new K,vn=new K,yn=new K,bn=new K,xn=new K,Sn=new K,Cn=new K,wn=new K,Tn=new Et,En=new Et,Dn=new Et,On=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),hn.subVectors(e,t),r.cross(hn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){hn.subVectors(r,t),gn.subVectors(n,t),_n.subVectors(e,t);let a=hn.dot(hn),o=hn.dot(gn),s=hn.dot(_n),c=gn.dot(gn),l=gn.dot(_n),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,vn)!==null&&vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,vn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,vn.x),s.addScaledVector(a,vn.y),s.addScaledVector(o,vn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Tn.setScalar(0),En.setScalar(0),Dn.setScalar(0),Tn.fromBufferAttribute(e,t),En.fromBufferAttribute(e,n),Dn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Tn,i.x),a.addScaledVector(En,i.y),a.addScaledVector(Dn,i.z),a}static isFrontFacing(e,t,n,r){return hn.subVectors(n,t),gn.subVectors(e,t),hn.cross(gn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hn.subVectors(this.c,this.b),gn.subVectors(this.a,this.b),hn.cross(gn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;yn.subVectors(r,n),bn.subVectors(i,n),Sn.subVectors(e,n);let s=yn.dot(Sn),c=bn.dot(Sn);if(s<=0&&c<=0)return t.copy(n);Cn.subVectors(e,r);let l=yn.dot(Cn),u=bn.dot(Cn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(yn,a);wn.subVectors(e,i);let f=yn.dot(wn),p=bn.dot(wn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(bn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return xn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(xn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(yn,a).addScaledVector(bn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kn=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,jn):jn.fromBufferAttribute(r,t),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Mn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Mn.copy(e.boundingBox)),Mn.applyMatrix4(e.matrixWorld),this.union(Mn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zn),Bn.subVectors(this.max,zn),Nn.subVectors(e.a,zn),Pn.subVectors(e.b,zn),Fn.subVectors(e.c,zn),In.subVectors(Pn,Nn),Ln.subVectors(Fn,Pn),Rn.subVectors(Nn,Fn);let t=[0,-In.z,In.y,0,-Ln.z,Ln.y,0,-Rn.z,Rn.y,In.z,0,-In.x,Ln.z,0,-Ln.x,Rn.z,0,-Rn.x,-In.y,In.x,0,-Ln.y,Ln.x,0,-Rn.y,Rn.x,0];return!Un(t,Nn,Pn,Fn,Bn)||(t=[1,0,0,0,1,0,0,0,1],!Un(t,Nn,Pn,Fn,Bn))?!1:(Vn.crossVectors(In,Ln),t=[Vn.x,Vn.y,Vn.z],Un(t,Nn,Pn,Fn,Bn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(An)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},An=[new K,new K,new K,new K,new K,new K,new K,new K],jn=new K,Mn=new kn,Nn=new K,Pn=new K,Fn=new K,In=new K,Ln=new K,Rn=new K,zn=new K,Bn=new K,Vn=new K,Hn=new K;function Un(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Hn.fromArray(e,a);let o=i.x*Math.abs(Hn.x)+i.y*Math.abs(Hn.y)+i.z*Math.abs(Hn.z),s=t.dot(Hn),c=n.dot(Hn),l=r.dot(Hn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Wn=new K,Gn=new st,Kn=0,qn=class extends Xe{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kn++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ze,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:it(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix3(e),this.setXY(t,Gn.x,Gn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix3(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?at(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ot(e,this.array):Math.round(e*t)}},Jn=class extends qn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Yn=class extends qn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Xn=class extends qn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Zn=new kn,Qn=new K,$n=new K,er=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Zn.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qn.subVectors(e,this.center);let t=Qn.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Qn,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($n.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qn.copy(e.center).add($n)),this.expandByPoint(Qn.copy(e.center).sub($n))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},tr=0,nr=new J,rr=new rn,ir=new K,ar=new kn,or=new kn,sr=new K,cr=class e extends Xe{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=$e(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ve(e)?Yn:Jn)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new q().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return nr.makeRotationFromQuaternion(e),this.applyMatrix4(nr),this}rotateX(e){return nr.makeRotationX(e),this.applyMatrix4(nr),this}rotateY(e){return nr.makeRotationY(e),this.applyMatrix4(nr),this}rotateZ(e){return nr.makeRotationZ(e),this.applyMatrix4(nr),this}translate(e,t,n){return nr.makeTranslation(e,t,n),this.applyMatrix4(nr),this}scale(e,t,n){return nr.makeScale(e,t,n),this.applyMatrix4(nr),this}lookAt(e){return rr.lookAt(e),rr.updateMatrix(),this.applyMatrix4(rr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Xn(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ar.setFromBufferAttribute(n),this.morphTargetsRelative?(sr.addVectors(this.boundingBox.min,ar.min),this.boundingBox.expandByPoint(sr),sr.addVectors(this.boundingBox.max,ar.max),this.boundingBox.expandByPoint(sr)):(this.boundingBox.expandByPoint(ar.min),this.boundingBox.expandByPoint(ar.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new er);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(ar.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];or.setFromBufferAttribute(n),this.morphTargetsRelative?(sr.addVectors(ar.min,or.min),ar.expandByPoint(sr),sr.addVectors(ar.max,or.max),ar.expandByPoint(sr)):(ar.expandByPoint(or.min),ar.expandByPoint(or.max))}ar.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)sr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(sr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)sr.fromBufferAttribute(a,t),o&&(ir.fromBufferAttribute(e,t),sr.add(ir)),r=Math.max(r,n.distanceToSquared(sr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new qn(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new st,p=new st,m=new st,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new qn(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sr.fromBufferAttribute(e,t),sr.normalize(),e.setXYZ(t,sr.x,sr.y,sr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new qn(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},lr=new K,ur=new K,dr=new q,fr=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=lr.subVectors(n,t).cross(ur.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(lr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||dr.getNormalMatrix(e),r=this.coplanarPoint(lr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},pr=0,mr=class extends Xe{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pr++}),this.uuid=$e(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fn(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Re,this.stencilZFail=Re,this.stencilZPass=Re,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new fn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new fr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new st().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},hr=new K,gr=new K,_r=new K,vr=new K,yr=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hr.copy(this.origin).addScaledVector(this.direction,t),hr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){gr.copy(e).add(t).multiplyScalar(.5),_r.copy(t).sub(e).normalize(),vr.copy(this.origin).sub(gr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(_r),o=vr.dot(this.direction),s=-vr.dot(_r),c=vr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(gr).addScaledVector(_r,d),f}intersectSphere(e,t){if(e.radius<0)return null;hr.subVectors(e.center,this.origin);let n=hr.dot(this.direction),r=hr.dot(hr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,hr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let N=S/w,P=C/w,F=1/w,te=T-N*D,I=E-P*D,ne=O-N*A,re=k-P*A,ie=ee-N*M,ae=j-P*M,oe=ie*re-ae*ne,L=te*ae-I*ie,se=ne*I-re*te;if(r){if(oe<0||L<0||se<0)return null}else if((oe<0||L<0||se<0)&&(oe>0||L>0||se>0))return null;let ce=oe+L+se;if(ce===0)return null;let le=F*(oe*D+L*A+se*M);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},br=class extends mr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new fn(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xr=new J,Sr=new yr,Cr=new er,wr=new K,Tr=new K,Er=new K,Dr=new K,Or=new K,kr=new K,Ar=new K,jr=new K,Mr=class extends rn{constructor(e=new cr,t=new br){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){kr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Or.fromBufferAttribute(s,e),a?kr.addScaledVector(Or,r):kr.addScaledVector(Or.sub(t),r))}t.add(kr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(i),Sr.copy(e.ray).recast(e.near),Cr.containsPoint(Sr.origin)===!1&&(Sr.intersectSphere(Cr,wr)===null||Sr.origin.distanceToSquared(wr)>(e.far-e.near)**2)||(xr.copy(i).invert(),Sr.copy(e.ray).applyMatrix4(xr),(n.boundingBox===null||Sr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Sr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Pr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Pr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Pr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Pr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Nr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;jr.copy(s),jr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(jr);return l<n.near||l>n.far?null:{distance:l,point:jr.clone(),object:e}}function Pr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Tr),e.getVertexPosition(c,Er),e.getVertexPosition(l,Dr);let u=Nr(e,t,n,r,Tr,Er,Dr,Ar);if(u){let e=new K;On.getBarycoord(Ar,Tr,Er,Dr,e),i&&(u.uv=On.getInterpolatedAttribute(i,s,c,l,e,new st)),a&&(u.uv1=On.getInterpolatedAttribute(a,s,c,l,e,new st)),o&&(u.normal=On.getInterpolatedAttribute(o,s,c,l,e,new K),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new K,materialIndex:0};On.getNormal(Tr,Er,Dr,t.normal),u.face=t,u.barycoord=e}return u}var Fr=class extends Tt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ir=class extends qn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Lr=new J,Rr=new J,zr=[],Br=new kn,Vr=new J,Hr=new Mr,Ur=new er,Wr=class extends Mr{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ir(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Vr)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Lr),Br.copy(e.boundingBox).applyMatrix4(Lr),this.boundingBox.union(Br)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new er),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Lr),Ur.copy(e.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(Ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(n),e.ray.intersectsSphere(Ur)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Lr),Rr.multiplyMatrices(n,Lr),Hr.matrixWorld=Rr,Hr.raycast(e,zr);for(let e=0,n=zr.length;e<n;e++){let n=zr[e];n.instanceId=i,n.object=this,t.push(n)}zr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fr(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gr=new er,Kr=new st(.5,.5),qr=new K,Jr=class{constructor(e=new fr,t=new fr,n=new fr,r=new fr,i=new fr,a=new fr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Be,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(e){return Gr.center.set(0,0,0),Gr.radius=.7071067811865476+Kr.distanceTo(e.center),Gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(qr.x=r.normal.x>0?e.max.x:e.min.x,qr.y=r.normal.y>0?e.max.y:e.min.y,qr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(qr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yr=new J,Xr=class e{constructor(){this.coordinateSystem=Be,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Yr.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Jr),n[e].setFromProjectionMatrix(Yr,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Jr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Zr=class extends Tt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qr=class extends Tt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$r=class extends Tt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ei=class extends $r{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ti=class extends Tt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ni=class e extends cr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Xn(c,3)),this.setAttribute(`normal`,new Xn(l,3)),this.setAttribute(`uv`,new Xn(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ri=class e extends cr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Xn(u,3)),this.setAttribute(`normal`,new Xn(d,3)),this.setAttribute(`uv`,new Xn(f,2));function _(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new st,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ii=class e extends ri{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ai=class e extends cr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Xn(i,3)),this.setAttribute(`normal`,new Xn(i.slice(),3)),this.setAttribute(`uv`,new Xn(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new K,r=new K,i=new K;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new K;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new K;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new K,t=new K,n=new K,r=new K,o=new st,s=new st,c=new st;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}};function oi(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=si(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=mi(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return li(a,o,n,s,c,l,0),o}function si(e,t,n,r,i){let a;if(i===Ri(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Fi(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Fi(i/r|0,e[i],e[i+1],a);return a&&Di(a,a.next)&&(Ii(a),a=a.next),a}function ci(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Di(n,n.next)||Ei(n.prev,n,n.next)===0)){if(Ii(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function li(e,t,n,r,i,a,o){if(!e)return;!o&&a&&yi(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?di(e,r,i,a):ui(e))t.push(c.i,e.i,l.i),Ii(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=fi(ci(e),t),li(e,t,n,r,i,a,2)):o===2&&pi(e,t,n,r,i,a):li(ci(e),t,n,r,i,a,1);break}}}function ui(e){let t=e.prev,n=e,r=e.next;if(Ei(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&wi(i,s,a,c,o,l,m.x,m.y)&&Ei(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function di(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Ei(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=xi(p,m,t,n,r),v=xi(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&wi(s,u,c,d,l,f,y.x,y.y)&&Ei(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&wi(s,u,c,d,l,f,b.x,b.y)&&Ei(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&wi(s,u,c,d,l,f,y.x,y.y)&&Ei(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&wi(s,u,c,d,l,f,b.x,b.y)&&Ei(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function fi(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Di(r,i)&&Oi(r,n,n.next,i)&&Mi(r,i)&&Mi(i,r)&&(t.push(r.i,n.i,i.i),Ii(n),Ii(n.next),n=e=i),n=n.next}while(n!==e);return ci(n)}function pi(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Ti(o,e)){let s=Pi(o,e);o=ci(o,o.next),s=ci(s,s.next),li(o,t,n,r,i,a,0),li(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function mi(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=si(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Si(o))}i.sort(hi);for(let e=0;e<i.length;e++)n=gi(i[e],n);return n}function hi(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function gi(e,t){let n=_i(e,t);if(!n)return t;let r=Pi(n,e);return ci(r,r.next),ci(n,n.next)}function _i(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Di(e,n))return n;do{if(Di(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Ci(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Mi(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&vi(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function vi(e,t){return Ei(e.prev,e,t.prev)<0&&Ei(t.next,e,e.next)<0}function yi(e,t,n,r){let i=e;do i.z===0&&(i.z=xi(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,bi(i)}function bi(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function xi(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Si(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Ci(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function wi(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Ci(e,t,n,r,i,a,o,s)}function Ti(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!ji(e,t)&&(Mi(e,t)&&Mi(t,e)&&Ni(e,t)&&(Ei(e.prev,e,t.prev)||Ei(e,t.prev,t))||Di(e,t)&&Ei(e.prev,e,e.next)>0&&Ei(t.prev,t,t.next)>0)}function Ei(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Di(e,t){return e.x===t.x&&e.y===t.y}function Oi(e,t,n,r){let i=Ai(Ei(e,t,n)),a=Ai(Ei(e,t,r)),o=Ai(Ei(n,r,e)),s=Ai(Ei(n,r,t));return!!(i!==a&&o!==s||i===0&&ki(e,n,t)||a===0&&ki(e,r,t)||o===0&&ki(n,e,r)||s===0&&ki(n,t,r))}function ki(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ai(e){return e>0?1:e<0?-1:0}function ji(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Oi(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Mi(e,t){return Ei(e.prev,e,e.next)<0?Ei(e,t,e.next)>=0&&Ei(e,e.prev,t)>=0:Ei(e,t,e.prev)<0||Ei(e,e.next,t)<0}function Ni(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Pi(e,t){let n=Li(e.i,e.x,e.y),r=Li(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Fi(e,t,n,r){let i=Li(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Ii(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Li(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ri(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var zi=class{static triangulate(e,t,n=2){return oi(e,t,n)}},Bi=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Vi(e),Hi(n,e);let a=e.length;t.forEach(Vi);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Hi(n,t[e]);let o=zi.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Vi(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Hi(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Ui=class e extends ai{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Wi=class e extends cr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Xn(p,3)),this.setAttribute(`normal`,new Xn(m,3)),this.setAttribute(`uv`,new Xn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Gi=class e extends cr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Xn(p,3)),this.setAttribute(`normal`,new Xn(m,3)),this.setAttribute(`uv`,new Xn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ki(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Ji(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Ji(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function qi(e){let t={};for(let n=0;n<e.length;n++){let r=Ki(e[n]);for(let e in r)t[e]=r[e]}return t}function Ji(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Yi(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Xi(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ht.workingColorSpace}var Zi={clone:Ki,merge:qi},Qi=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$i=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ea=class extends mr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qi,this.fragmentShader=$i,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=Yi(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new fn().setHex(r.value);break;case`v2`:this.uniforms[n].value=new st().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Et().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new J().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ta=class extends ea{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},na=class extends mr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new fn(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bt,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ra=class extends mr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Pe,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ia=class extends mr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function aa(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function oa(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var sa=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ca=class extends sa{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Me,endingEnd:Me}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ne:i=e,o=2*t-n;break;case B:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ne:a=e,s=2*n-t;break;case B:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},la=class extends sa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ua=class extends sa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},da=class extends sa{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ma(n,t,g,y,r);i[p]=fa(x,o,_,b,m)}return i}};function fa(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function pa(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ma(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=fa(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=pa(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ha=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=aa(t,this.TimeBufferType),this.values=aa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:aa(e.times,Array),values:aa(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),oa(e.settings)&&(n.settings={inTangents:aa(e.settings.inTangents,Array),outTangents:aa(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new la(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new da(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ke:t=this.InterpolantFactoryMethodDiscrete;break;case Ae:t=this.InterpolantFactoryMethodLinear;break;case z:t=this.InterpolantFactoryMethodSmooth;break;case je:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ke;case this.InterpolantFactoryMethodLinear:return Ae;case this.InterpolantFactoryMethodSmooth:return z;case this.InterpolantFactoryMethodBezier:return je}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;oa(this.settings)&&(ga(this.settings.inTangents,e),ga(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;oa(this.settings)&&(_a(this.settings.inTangents,e),_a(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&He(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===z,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,oa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ga(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function _a(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ha.prototype.ValueTypeName=``,ha.prototype.TimeBufferType=Float32Array,ha.prototype.ValueBufferType=Float32Array,ha.prototype.DefaultInterpolation=Ae;var va=class extends ha{constructor(e,t,n){super(e,t,n)}};va.prototype.ValueTypeName=`bool`,va.prototype.ValueBufferType=Array,va.prototype.DefaultInterpolation=ke,va.prototype.InterpolantFactoryMethodLinear=void 0,va.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends ha{constructor(e,t,n,r){super(e,t,n,r)}};ya.prototype.ValueTypeName=`color`;var ba=class extends ha{constructor(e,t,n,r){super(e,t,n,r)}};ba.prototype.ValueTypeName=`number`;var xa=class extends sa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ct.slerpFlat(i,0,a,c-o,a,c,s);return i}},Sa=class extends ha{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xa(this.times,this.values,this.getValueSize(),e)}};Sa.prototype.ValueTypeName=`quaternion`,Sa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends ha{constructor(e,t,n){super(e,t,n)}};Ca.prototype.ValueTypeName=`string`,Ca.prototype.ValueBufferType=Array,Ca.prototype.DefaultInterpolation=ke,Ca.prototype.InterpolantFactoryMethodLinear=void 0,Ca.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends ha{constructor(e,t,n,r){super(e,t,n,r)}};wa.prototype.ValueTypeName=`vector`;var Ta=class extends rn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new fn(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ea=class extends Ta{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new fn(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Da=new J,Oa=new K,ka=new K,Aa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new J,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jr,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Oa.setFromMatrixPosition(e.matrixWorld),t.position.copy(Oa),ka.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ka),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Da.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Da,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Da)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ja=new K,Ma=new ct,Na=new K,Pa=class extends rn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new J,this.projectionMatrix=new J,this.projectionMatrixInverse=new J,this.coordinateSystem=Be,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ja,Ma,Na),Na.x===1&&Na.y===1&&Na.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Ma,Na.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ja,Ma,Na),Na.x===1&&Na.y===1&&Na.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Ma,Na.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fa=new K,Ia=new st,La=new st,Ra=class extends Pa{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qe*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ze*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qe*2*Math.atan(Math.tan(Ze*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fa.x,Fa.y).multiplyScalar(-e/Fa.z),Fa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fa.x,Fa.y).multiplyScalar(-e/Fa.z)}getViewSize(e,t){return this.getViewBounds(e,Ia,La),t.subVectors(La,Ia)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ze*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},za=class extends Pa{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ba=class extends Aa{constructor(){super(new za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Va=class extends Ta{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Ba}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ha=-90,Ua=1,Wa=class extends rn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ra(Ha,Ua,e,t);r.layers=this.layers,this.add(r);let i=new Ra(Ha,Ua,e,t);i.layers=this.layers,this.add(i);let a=new Ra(Ha,Ua,e,t);a.layers=this.layers,this.add(a);let o=new Ra(Ha,Ua,e,t);o.layers=this.layers,this.add(o);let s=new Ra(Ha,Ua,e,t);s.layers=this.layers,this.add(s);let c=new Ra(Ha,Ua,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ga=class extends Ra{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ka=`\\[\\]\\.:\\/`,qa=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ja=`[^\\[\\]\\.:\\/]`,Ya=`[^`+Ka.replace(`\\.`,``)+`]`,Xa=`((?:WC+[\\/:])*)`.replace(`WC`,Ja),Za=`(WCOD+)?`.replace(`WCOD`,Ya),Qa=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ja),$a=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ja),eo=RegExp(`^`+Xa+Za+Qa+$a+`$`),to=[`material`,`materials`,`bones`,`map`],no=class{constructor(e,t,n){let r=n||ro.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ro=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(qa,``)}static parseTrackName(e){let t=eo.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);to.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){U(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ro.Composite=no,ro.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ro.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ro.prototype.GetterByBindingType=[ro.prototype._getValue_direct,ro.prototype._getValue_array,ro.prototype._getValue_arrayElement,ro.prototype._getValue_toArray],ro.prototype.SetterByBindingTypeAndVersioning=[[ro.prototype._setValue_direct,ro.prototype._setValue_direct_setNeedsUpdate,ro.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ro.prototype._setValue_array,ro.prototype._setValue_array_setNeedsUpdate,ro.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ro.prototype._setValue_arrayElement,ro.prototype._setValue_arrayElement_setNeedsUpdate,ro.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ro.prototype._setValue_fromArray,ro.prototype._setValue_fromArray_setNeedsUpdate,ro.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var io=new J,ao=class{constructor(e,t,n=0,r=1/0){this.ray=new yr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Vt,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):U(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return io.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(io),this}intersectObject(e,t=!0,n=[]){return so(e,this,n,t),n.sort(oo),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)so(e[r],this,n,t);return n.sort(oo),n}};function oo(e,t){return e.distance-t.distance}function so(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)so(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function co(e,t,n,r){let i=lo(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case te:case ne:return Math.max(e,16)*Math.max(t,8)/4;case F:case I:return Math.max(e,8)*Math.max(t,8)/2;case re:case ie:case oe:case L:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ae:case se:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case R:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ge:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case be:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case xe:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Se:case Ce:case we:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Te:case Ee:return Math.ceil(e/4)*Math.ceil(t/4)*8;case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function lo(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function uo(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function fo(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var po={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Y={common:{diffuse:{value:new fn(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fn(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new fn(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new fn(0xffffff)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},mo={basic:{uniforms:qi([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:po.meshbasic_vert,fragmentShader:po.meshbasic_frag},lambert:{uniforms:qi([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new fn(0)},envMapIntensity:{value:1}}]),vertexShader:po.meshlambert_vert,fragmentShader:po.meshlambert_frag},phong:{uniforms:qi([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new fn(0)},specular:{value:new fn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:po.meshphong_vert,fragmentShader:po.meshphong_frag},standard:{uniforms:qi([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new fn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:po.meshphysical_vert,fragmentShader:po.meshphysical_frag},toon:{uniforms:qi([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new fn(0)}}]),vertexShader:po.meshtoon_vert,fragmentShader:po.meshtoon_frag},matcap:{uniforms:qi([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:po.meshmatcap_vert,fragmentShader:po.meshmatcap_frag},points:{uniforms:qi([Y.points,Y.fog]),vertexShader:po.points_vert,fragmentShader:po.points_frag},dashed:{uniforms:qi([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:po.linedashed_vert,fragmentShader:po.linedashed_frag},depth:{uniforms:qi([Y.common,Y.displacementmap]),vertexShader:po.depth_vert,fragmentShader:po.depth_frag},normal:{uniforms:qi([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:po.meshnormal_vert,fragmentShader:po.meshnormal_frag},sprite:{uniforms:qi([Y.sprite,Y.fog]),vertexShader:po.sprite_vert,fragmentShader:po.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:po.background_vert,fragmentShader:po.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:po.backgroundCube_vert,fragmentShader:po.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:po.cube_vert,fragmentShader:po.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:po.equirect_vert,fragmentShader:po.equirect_frag},distance:{uniforms:qi([Y.common,Y.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:po.distance_vert,fragmentShader:po.distance_frag},shadow:{uniforms:qi([Y.lights,Y.fog,{color:{value:new fn(0)},opacity:{value:1}}]),vertexShader:po.shadow_vert,fragmentShader:po.shadow_frag}};mo.physical={uniforms:qi([mo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new fn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new fn(0)},specularColor:{value:new fn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:po.meshphysical_vert,fragmentShader:po.meshphysical_frag};var ho={r:0,b:0,g:0},go=new J,_o=new q;_o.set(-1,0,0,0,1,0,0,0,1);function vo(e,t,n,r,i,a){let o=new fn(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Mr(new ni(1,1,1),new ea({name:`BackgroundCubeMaterial`,uniforms:Ki(mo.backgroundCube.uniforms),vertexShader:mo.backgroundCube.vertexShader,fragmentShader:mo.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(go.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(_o),l.material.toneMapped=ht.getTransfer(i.colorSpace)!==Le,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Mr(new Wi(2,2),new ea({name:`BackgroundMaterial`,uniforms:Ki(mo.background.uniforms),vertexShader:mo.background.vertexShader,fragmentShader:mo.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ht.getTransfer(i.colorSpace)!==Le,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(ho,Xi(e)),n.buffers.color.setClear(ho.r,ho.g,ho.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function yo(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function bo(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function xo(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(H(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function So(e){let t=this,n=null,r=0,i=!1,a=!1,o=new fr,s=new q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Co=class extends Ot{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Zr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ni(5,5,5),i=new ea({name:`CubemapFromEquirect`,uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Mr(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new Wa(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},wo=256,To=3,Eo=20,Do=256,Oo=16,ko=3,Ao=new K,jo=new fn,Mo=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Wa(1,10,null),this._boxMesh=new Mr(new ni(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Ao}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(jo));let h=new Wa(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ro(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wo,rt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?wo:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=No(e,!1,!1),n=Math.log2(e)-To;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=No(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=zo()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ro()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Fo(),this._integrationMaterial=Io());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Oo);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ko)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Do*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Lo());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function No(e,t,n){return new Co(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:V,depthBuffer:n})}function Po(e,t,n){return new ea({name:e,uniforms:t,vertexShader:po.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Fo(){return Po(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Do}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Io(){return Po(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Oo}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Lo(){return Po(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Eo}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ro(){return Po(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function zo(){return Po(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Bo(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Co(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Mo(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Mo(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Vo(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Je(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Ho(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Yn:Jn)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Uo(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Wo(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Go(e,t,n){let r=new WeakMap,i=new Et;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new kt(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new st(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Ko(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var qo={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Jo(e,t,n,r,i,a){let o=new Ot(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new cr;u.setAttribute(`position`,new Xn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Xn([0,2,0,0,2,0],2));let d=new ta({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Mr(u,d),p=new za(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Ot(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new Ot(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new $r(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ht.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=qo[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Yo=new Tt,Xo=new $r(1,1),Zo=new ei(1),Qo=new kt,$o=new At,es=new Zr,ts=[],ns=[],rs=new Float32Array(16),is=new Float32Array(9),as=new Float32Array(4);function os(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ts[i];if(a===void 0&&(a=new Float32Array(i),ts[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ss(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function cs(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ls(e,t){let n=ns[t];n===void 0&&(n=new Int32Array(t),ns[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function us(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ds(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ss(n,t))return;e.uniform2fv(this.addr,t),cs(n,t)}}function fs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ss(n,t))return;e.uniform3fv(this.addr,t),cs(n,t)}}function ps(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ss(n,t))return;e.uniform4fv(this.addr,t),cs(n,t)}}function ms(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ss(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),cs(n,t)}else{if(ss(n,r))return;as.set(r),e.uniformMatrix2fv(this.addr,!1,as),cs(n,r)}}function hs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ss(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),cs(n,t)}else{if(ss(n,r))return;is.set(r),e.uniformMatrix3fv(this.addr,!1,is),cs(n,r)}}function gs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ss(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),cs(n,t)}else{if(ss(n,r))return;rs.set(r),e.uniformMatrix4fv(this.addr,!1,rs),cs(n,r)}}function _s(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function vs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ss(n,t))return;e.uniform2iv(this.addr,t),cs(n,t)}}function ys(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ss(n,t))return;e.uniform3iv(this.addr,t),cs(n,t)}}function bs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ss(n,t))return;e.uniform4iv(this.addr,t),cs(n,t)}}function xs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Ss(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ss(n,t))return;e.uniform2uiv(this.addr,t),cs(n,t)}}function Cs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ss(n,t))return;e.uniform3uiv(this.addr,t),cs(n,t)}}function ws(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ss(n,t))return;e.uniform4uiv(this.addr,t),cs(n,t)}}function Ts(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Es(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Ts(Xo):Yo,n.setTexture2D(t||a,i)}function Ds(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||$o,i)}function Os(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Ts(Zo):es,n.setTextureCube(t||a,i)}function ks(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Qo,i)}function As(e){switch(e){case 5126:return us;case 35664:return ds;case 35665:return fs;case 35666:return ps;case 35674:return ms;case 35675:return hs;case 35676:return gs;case 5124:case 35670:return _s;case 35667:case 35671:return vs;case 35668:case 35672:return ys;case 35669:case 35673:return bs;case 5125:return xs;case 36294:return Ss;case 36295:return Cs;case 36296:return ws;case 35678:case 36198:case 36298:case 36306:case 35682:return Es;case 35679:case 36299:case 36307:return Ds;case 35680:case 36300:case 36308:case 36293:return Os;case 36289:case 36303:case 36311:case 36292:return ks}}function js(e,t){e.uniform1fv(this.addr,t)}function Ms(e,t){let n=os(t,this.size,2);e.uniform2fv(this.addr,n)}function Ns(e,t){let n=os(t,this.size,3);e.uniform3fv(this.addr,n)}function Ps(e,t){let n=os(t,this.size,4);e.uniform4fv(this.addr,n)}function Fs(e,t){let n=os(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Is(e,t){let n=os(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ls(e,t){let n=os(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Rs(e,t){e.uniform1iv(this.addr,t)}function zs(e,t){e.uniform2iv(this.addr,t)}function Bs(e,t){e.uniform3iv(this.addr,t)}function Vs(e,t){e.uniform4iv(this.addr,t)}function Hs(e,t){e.uniform1uiv(this.addr,t)}function Us(e,t){e.uniform2uiv(this.addr,t)}function Ws(e,t){e.uniform3uiv(this.addr,t)}function Gs(e,t){e.uniform4uiv(this.addr,t)}function Ks(e,t,n){let r=this.cache,i=t.length,a=ls(n,i);ss(r,a)||(e.uniform1iv(this.addr,a),cs(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Ts(Xo):Yo;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function qs(e,t,n){let r=this.cache,i=t.length,a=ls(n,i);ss(r,a)||(e.uniform1iv(this.addr,a),cs(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||$o,a[e])}function Js(e,t,n){let r=this.cache,i=t.length,a=ls(n,i);ss(r,a)||(e.uniform1iv(this.addr,a),cs(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Ts(Zo):es;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Ys(e,t,n){let r=this.cache,i=t.length,a=ls(n,i);ss(r,a)||(e.uniform1iv(this.addr,a),cs(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Qo,a[e])}function Xs(e){switch(e){case 5126:return js;case 35664:return Ms;case 35665:return Ns;case 35666:return Ps;case 35674:return Fs;case 35675:return Is;case 35676:return Ls;case 5124:case 35670:return Rs;case 35667:case 35671:return zs;case 35668:case 35672:return Bs;case 35669:case 35673:return Vs;case 5125:return Hs;case 36294:return Us;case 36295:return Ws;case 36296:return Gs;case 35678:case 36198:case 36298:case 36306:case 35682:return Ks;case 35679:case 36299:case 36307:return qs;case 35680:case 36300:case 36308:case 36293:return Js;case 36289:case 36303:case 36311:case 36292:return Ys}}var Zs=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=As(t.type)}},Qs=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xs(t.type)}},$s=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ec=/(\w+)(\])?(\[|\.)?/g;function tc(e,t){e.seq.push(t),e.map[t.id]=t}function nc(e,t,n){let r=e.name,i=r.length;for(ec.lastIndex=0;;){let a=ec.exec(r),o=ec.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){tc(n,l===void 0?new Zs(s,e,t):new Qs(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new $s(s),tc(n,e)),n=e}}}var rc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);nc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ic(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ac=37297,oc=0;function sc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var cc=new q;function lc(e){ht._getMatrix(cc,ht.workingColorSpace,e);let t=`mat3( ${cc.elements.map(e=>e.toFixed(4))} )`;switch(ht.getTransfer(e)){case Ie:return[t,`LinearTransferOETF`];case Le:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function uc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+sc(e.getShaderSource(t),r)}return i}function dc(e,t){let n=lc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var fc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function pc(e,t){let n=fc[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var mc=new K;function hc(){return ht.getLuminanceCoefficients(mc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${mc.x.toFixed(4)}, ${mc.y.toFixed(4)}, ${mc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function gc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(yc).join(`
`)}function _c(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function vc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function yc(e){return e!==``}function bc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sc=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cc(e){return e.replace(Sc,wc)}function wc(e,t){let n=po[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Cc(n)}var Tc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ec(e){return e.replace(Tc,Dc)}function Dc(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Oc(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var kc={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Ac(e){return kc[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var jc={302:`ENVMAP_MODE_REFRACTION`};function Mc(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:jc[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Nc={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Pc(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Nc[e.combine]||`ENVMAP_BLENDING_NONE`}function Fc(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Ac(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Mc(n),d=Pc(n),f=gc(n),p=_c(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(yc).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(yc).join(`
`),g.length>0&&(g+=`
`)):(h=[Oc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(yc).join(`
`),g=[Oc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:po.tonemapping_pars_fragment,n.toneMapping===0?``:pc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,po.colorspace_pars_fragment,dc(`linearToOutputTexel`,n.outputColorSpace),hc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(yc).join(`
`)),o=Cc(o),o=bc(o,n),o=xc(o,n),s=Cc(s),s=bc(s,n),s=xc(s,n),o=Ec(o),s=Ec(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ic(i,i.VERTEX_SHADER,v),x=ic(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=uc(i,b,`vertex`),n=uc(i,x,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new rc(i,m),w=vc(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ac)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=oc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Ic=0,Lc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Rc(e),t.set(e,n)),n}},Rc=class{constructor(e){this.id=Ic++,this.code=e,this.usedTimes=0}};function zc(e){return e===1030||e===37490||e===36285}function Bc(e,t,n,r,i,a){let o=new Vt,s=new Lc,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=mo[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,N=!!i.map,P=!!i.matcap,F=!!b,te=F&&b.isPMREMTexture===!0,I=!!i.aoMap,ne=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,L=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,R=i.transmission>0,he=ce&&!!i.anisotropyMap,ge=le&&!!i.clearcoatMap,_e=le&&!!i.clearcoatNormalMap,ve=le&&!!i.clearcoatRoughnessMap,ye=ue&&!!i.diffuseRoughnessMap,be=pe&&!!i.iridescenceMap,xe=pe&&!!i.iridescenceThicknessMap,Se=me&&!!i.sheenColorMap,Ce=me&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,Ee=!!i.specularIntensityMap,De=R&&!!i.transmissionMap,Oe=R&&!!i.thicknessMap,ke=!!i.gradientMap,Ae=!!i.alphaMap,z=i.alphaTest>0,je=!!i.alphaHash,Me=!!i.extensions,Ne=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ne=e.toneMapping);let B=te?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Pe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:P,envMap:F,envMapMode:F&&b.mapping,envMapPMREM:te,envMapMaxLod:te?B.length-1:null,envMapSize:te?B[0].width:null,aoMap:I,lightMap:ne,bumpMap:re,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&zc(i.normalMap.format),metalnessMap:L,roughnessMap:se,anisotropy:ce,anisotropyMap:he,clearcoat:le,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:ue,diffuseRoughnessMap:ye,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:me,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:R,transmissionMap:De,thicknessMap:Oe,gradientMap:ke,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ae,alphaTest:z,alphaHash:je,combine:i.combine,mapUv:N&&p(i.map.channel),aoMapUv:I&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:L&&p(i.metalnessMap.channel),roughnessMapUv:se&&p(i.roughnessMap.channel),anisotropyMapUv:he&&p(i.anisotropyMap.channel),clearcoatMapUv:ge&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:be&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:Te&&p(i.specularColorMap.channel),specularIntensityMapUv:Ee&&p(i.specularIntensityMap.channel),transmissionMapUv:De&&p(i.transmissionMap.channel),thicknessMapUv:Oe&&p(i.thicknessMap.channel),alphaMapUv:Ae&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ie||ce),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(N||Ae),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&ht.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&ht.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Me&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Me&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=mo[t];n=Zi.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Fc(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Vc(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Hc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Uc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Wc(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Hc),r.length>1&&r.sort(t||Uc),i.length>1&&i.sort(t||Uc)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Gc(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Wc,e.set(t,[i])):n>=r.length?(i=new Wc,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Kc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new fn};break;case`SpotLight`:n={position:new K,direction:new K,color:new fn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new fn,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new fn,groundColor:new fn};break;case`RectAreaLight`:n={color:new fn,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}function qc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Jc=0;function Yc(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Xc(e){let t=new Kc,n=qc(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new K);let i=new K,a=new J,o=new J;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Yc);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Jc++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Zc(e){let t=new Xc(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Qc(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Zc(e),t.set(n,[a])):r>=i.length?(a=new Zc(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var $c=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,el=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,tl=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],nl=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],rl=new J,il=new K,al=new K;function ol(e,t,n){let i=new Jr,a=new st,s=new st,c=new Et,l=new ra,u=new ia,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new ea({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:$c,fragmentShader:el}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new cr;y.setAttribute(`position`,new qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Mr(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){H(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Ot(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new $r(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new Co(a.x),p.map.depthTexture=new ei(a.x,m)):(p.map=new Ot(a.x,a.y),p.map.depthTexture=new $r(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),il.setFromMatrixPosition(d.matrixWorld),e.position.copy(il),al.copy(e.position),al.add(tl[t]),e.up.copy(nl[t]),e.lookAt(al),e.updateMatrixWorld(),n.makeTranslation(-il.x,-il.y,-il.z),rl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(rl,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Ot(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function sl(e,t){function n(){let t=!1,n=new Et,r=null,i=new Et(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=W[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new fn(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,P=e.getParameter(e.VERSION);P.indexOf(`WebGL`)===-1?P.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(P)[1]),M=N>=1);let F=null,te={},I=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new Et().fromArray(I),ie=new Et().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),L(e.DEPTH_TEST),o.setFunc(3),R(!1),he(1),L(e.CULL_FACE),pe(0);function L(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function se(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ce(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function le(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ue(t){return h!==t&&(e.useProgram(t),h=t,!0)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(se(e.BLEND),g=!1);else if(g===!1&&(L(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(de[n],de[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function me(t,n){t.side===2?se(e.CULL_FACE):L(e.CULL_FACE);let r=t.side===1;n&&(r=!r),R(r),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)}function R(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function he(t){t===0?se(e.CULL_FACE):(L(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ge(t){t!==k&&(M&&e.lineWidth(t),k=t)}function _e(t,n,r){t?(L(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):se(e.POLYGON_OFFSET_FILL)}function ve(t){t?L(e.SCISSOR_TEST):se(e.SCISSOR_TEST)}function ye(t){t===void 0&&(t=e.TEXTURE0+j-1),F!==t&&(e.activeTexture(t),F=t)}function be(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+j-1:F);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)}function xe(){let t=te[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Se(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Ce(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function we(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Te(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Oe(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function ke(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Ae(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function z(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function je(t){return d[t]===void 0?e.getParameter(t):d[t]}function Me(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ne(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))}function B(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))}function Pe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Fe(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function V(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},F=null,te={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new fn(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:L,disable:se,bindFramebuffer:ce,drawBuffers:le,useProgram:ue,setBlending:pe,setMaterial:me,setFlipSided:R,setCullFace:he,setLineWidth:ge,setPolygonOffset:_e,setScissorTest:ve,activeTexture:ye,bindTexture:be,unbindTexture:xe,compressedTexImage2D:Se,compressedTexImage3D:Ce,texImage2D:Ae,texImage3D:z,pixelStorei:Me,getParameter:je,updateUBOMapping:Pe,uniformBlockBinding:Fe,texStorage2D:Oe,texStorage3D:ke,texSubImage2D:we,texSubImage3D:Te,compressedTexSubImage2D:Ee,compressedTexSubImage3D:De,scissor:Ne,viewport:B,reset:V}}function cl(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new st,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):Ue(`canvas`)}function O(e,t,n){let r=1,i=De(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Ie:ht.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function M(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function N(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function te(e){ne(e.target)}function I(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,te),F(e),ie(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function re(e){e.removeEventListener(`dispose`,I),F(e),oe(e)}function ie(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ae(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ae(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function oe(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ne(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let L=0;function se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ce(e,t){let n=f.get(e);if(e.isVideoTexture&&Te(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function le(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?_e(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let ue={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},de={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},fe={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function pe(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&H(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,ue[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,ue[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,ue[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,de[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,de[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,fe[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function me(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,te),P(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=se(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ae(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function R(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=R(r.start,t.width,4),c=R(n.start,t.width,4);r.start<=o+1&&s===c&&R(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function ge(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=me(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=ht.getPrimaries(ht.workingColorSpace),n=t.colorSpace===``?null:ht.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=Ee(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);pe(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=N(t,e);if(t.isDepthTexture)u=M(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&he(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=co(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=co(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=De(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=De(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function _e(e,t,n){if(t.image.length!==6)return;let r=me(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=ht.getPrimaries(ht.workingColorSpace),o=t.colorSpace===``?null:ht.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Ee(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=N(t,h);pe(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=M(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=De(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ve(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),we(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Ce(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function ye(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=M(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;we(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ce(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ce(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);we(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ce(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ce(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function be(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?le(t.depthTexture,0):ce(t.depthTexture,0);let o=i.__webglTexture,s=Ce(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)we(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)we(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function xe(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)be(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?be(t.__webglFramebuffer[0],e,0):be(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),ye(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),ye(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let Se=[];function Ce(e){return Math.min(p.maxSamples,e.samples)}function we(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Te(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Ee(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ht.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function De(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=L;return e>=p.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),L+=1,e},this.resetTextureUnits=function(){L=0},this.getTextureUnits=function(){return L},this.setTextureUnits=function(e){L=e},this.setTexture2D=ce,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ge(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ge(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=le,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&ve(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&xe(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,I),P(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&we(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Ce(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),ye(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),pe(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)ve(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else ve(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),pe(o,r),ve(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),pe(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)ve(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else ve(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&xe(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(we(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Se.length=0,Se.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Se.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Se))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=we,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}C.clear(),b.clear()}}function ll(e,t){function n(n,r=``){let i,a=ht.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ul=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dl=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,fl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ti(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ea({vertexShader:ul,fragmentShader:dl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mr(new Wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pl=class extends Xe{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new fl,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new st,k=null,A=null,ee=new Ra;ee.viewport=new Et;let j=new Ra;j.viewport=new Et;let M=[ee,j],N=new Ga,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new sn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new sn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new sn,C[e]=t),t.getHandSpace()};function te(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function I(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,I),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}P=null,F=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,I),r.addEventListener(`inputsourceschange`,ne),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Ot(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new $r(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Ot(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=j.near=ee.near=t,N.far=j.far=ee.far=n,(P!==N.near||F!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,F=N.far),N.layers.mask=e.layers.mask|6,ee.layers.mask=N.layers.mask&-5,j.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;re(N,i);for(let e=0;e<a.length;e++)re(a[e],i);N.projectionMatrix.copy(ee.projectionMatrix),N.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,N,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Qe*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let ae=null;function oe(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new Ra,o.layers.enable(n),o.viewport=new Et,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new ti,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let L=new uo;L.setAnimationLoop(oe),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},ml=new J,hl=new q;hl.set(-1,0,0,0,1,0,0,0,1);function gl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Xi(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ml.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(hl),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function _l(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var vl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yl=null;function bl(){return yl===null&&(yl=new Fr(vl,16,16,k,g),yl.name=`DFG_LUT`,yl.minFilter=o,yl.magFilter=o,yl.wrapS=t,yl.wrapT=t,yl.generateMipmaps=!1,yl.needsUpdate=!0),yl}var xl=class{constructor(e={}){let{canvas:t=We(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,j=null,M=[],N=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,te=!1,I=null,ne=null,re=null,ie=null;this._outputColorSpace=Fe;let ae=0,oe=0,L=null,se=-1,ce=null,le=new Et,ue=new Et,de=null,fe=new fn(0),pe=0,me=t.width,R=t.height,he=1,ge=null,_e=null,ve=new Et(0,0,me,R),ye=new Et(0,0,me,R),be=!1,xe=new Jr,Se=new Xr,Ce=!1,we=!1,Te=new J,Ee=new K,De=new Et,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function Ae(){return L===null?he:1}let z=n;function je(e,n){return t.getContext(e,n)}let Me,Ne,B,Pe,V,Ie,Le,Re,ze,Ve,He,Ue,Ge,qe,Je,W,Xe,G,Ze,Qe,$e,et,tt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,it,!1),t.addEventListener(`webglcontextrestored`,at,!1),t.addEventListener(`webglcontextcreationerror`,ot,!1),z===null){let t=`webgl2`;if(z=je(t,e),z===null)throw je(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}nt()}catch(e){throw t.removeEventListener(`webglcontextlost`,it,!1),t.removeEventListener(`webglcontextrestored`,at,!1),t.removeEventListener(`webglcontextcreationerror`,ot,!1),U(`WebGLRenderer: `+e.message),e}function nt(){Me=new Vo(z),Me.init(),$e=new ll(z,Me),Ne=new xo(z,Me,e,$e),B=new sl(z,Me),Ne.reversedDepthBuffer&&h&&B.buffers.depth.setReversed(!0),ne=z.createFramebuffer(),re=z.createFramebuffer(),ie=z.createFramebuffer(),Pe=new Wo(z),V=new Vc,Ie=new cl(z,Me,B,V,Ne,$e,Pe),Le=new Bo(F),Re=new fo(z),et=new yo(z,Re),ze=new Ho(z,Re,Pe,et),Ve=new Ko(z,ze,Re,et,Pe),G=new Go(z,Ne,Ie),Je=new So(V),He=new Bc(F,Le,Me,Ne,et,Je),Ue=new gl(F,V),Ge=new Gc,qe=new Qc(Me),Xe=new vo(F,Le,B,Ve,x,s),W=new ol(F,Ve,Ne),tt=new _l(z,Pe,Ne,B),Ze=new bo(z,Me,Pe),Qe=new Uo(z,Me,Pe),Pe.programs=He.programs,F.capabilities=Ne,F.extensions=Me,F.properties=V,F.renderLists=Ge,F.shadowMap=W,F.state=B,F.info=Pe}S!==1009&&(P=new Jo(S,t.width,t.height,o,r,i));let rt=new pl(F,z);this.xr=rt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=Me.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Me.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(e){e!==void 0&&(he=e,this.setSize(me,R,!1))},this.getSize=function(e){return e.set(me,R)},this.setSize=function(e,n,r=!0){rt.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(me=e,R=n,t.width=Math.floor(e*he),t.height=Math.floor(n*he),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(me*he,R*he).floor()},this.setDrawingBufferSize=function(e,n,r){me=e,R=n,he=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(le)},this.getViewport=function(e){return e.copy(ve)},this.setViewport=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),B.viewport(le.copy(ve).multiplyScalar(Ae()).round())},this.getScissor=function(e){return e.copy(ye)},this.setScissor=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),B.scissor(ue.copy(ye).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(e){B.setScissorTest(be=e)},this.setOpaqueSort=function(e){ge=e},this.setTransparentSort=function(e){_e=e},this.getClearColor=function(e){return e.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(L!==null){let t=L.texture.format;e=C.has(t)}if(e){let e=L.texture.type,t=w.has(e),n=Xe.getClearColor(),r=Xe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,z.clearBufferuiv(z.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,z.clearBufferiv(z.COLOR,0,E))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),I=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,it,!1),t.removeEventListener(`webglcontextrestored`,at,!1),t.removeEventListener(`webglcontextcreationerror`,ot,!1),Xe.dispose(),Ge.dispose(),qe.dispose(),Ie.dispose(),V.dispose(),Le.dispose(),Ve.dispose(),ze.dispose(),et.dispose(),tt.dispose(),He.dispose(),rt.dispose(),rt.removeEventListener(`sessionstart`,ft),rt.removeEventListener(`sessionend`,pt),mt.stop()};function it(e){e.preventDefault(),Ke(`WebGLRenderer: Context Lost.`),te=!0}function at(){Ke(`WebGLRenderer: Context Restored.`),te=!1;let e=Pe.autoReset,t=W.enabled,n=W.autoUpdate,r=W.needsUpdate,i=W.type;nt(),Pe.autoReset=e,W.enabled=t,W.autoUpdate=n,W.needsUpdate=r,W.type=i}function ot(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function st(e){let t=e.target;t.removeEventListener(`dispose`,st),ct(t)}function ct(e){lt(e),V.remove(e)}function lt(e){let t=V.get(e).programs;t!==void 0&&(t.forEach(function(e){He.releaseProgram(e)}),e.isShaderMaterial&&He.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Oe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Dt(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ze.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;et.setup(i,r,s,n,c);let h,g=Ze;if(c!==null&&(h=Re.get(c),g=Qe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*Ae()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*Ae()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(Me.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Re.get(c).bytesPerElement:1,o=V.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ut(e,t,n,r){I!==null&&e.isNodeMaterial&&I.setObject(r,e),Ce===!0&&Je.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,St(e,t,r),e.side=0,e.needsUpdate=!0,St(e,t,r),e.side=2):St(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),I!==null&&I.renderStart(e,t,n),j=qe.get(n),j.init(t),N.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),I!==null&&I.updateLights(j.state.lightsArray),we=this.localClippingEnabled,Ce=Je.init(this.clippingPlanes,we),Ce===!0&&Je.setGlobalState(this.clippingPlanes,t),I!==null&&W.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ut(o,n,t,e),r.add(o)}else ut(i,n,t,e),r.add(i)}}),j=N.pop(),I!==null&&I.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=V.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Me.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let q=null;function dt(e){q&&q(e)}function ft(){mt.stop()}function pt(){mt.start()}let mt=new uo;mt.setAnimationLoop(dt),typeof self<`u`&&mt.setContext(self),this.setAnimationLoop=function(e){q=e,rt.setAnimationLoop(e),e===null?mt.stop():mt.start()},rt.addEventListener(`sessionstart`,ft),rt.addEventListener(`sessionend`,pt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;I!==null&&I.renderStart(e,t);let n=rt.enabled===!0&&rt.isPresenting===!0,r=P!==null&&(L===null||n)&&P.begin(F,L);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(t),t=rt.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,L),j=qe.get(e,N.length),j.init(t),j.state.textureUnits=Ie.getTextureUnits(),N.push(j),Te.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Se.setFromArrayCamera(t):xe.setFromProjectionMatrix(Te,Be,t.reversedDepth),we=this.localClippingEnabled,Ce=Je.init(this.clippingPlanes,we),k=Ge.get(e,M.length),k.init(),M.push(k),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&gt(e,t,-1/0,F.sortObjects)}gt(e,t,0,F.sortObjects),k.finish(),I!==null&&I.updateLights(j.state.lightsArray),F.sortObjects===!0&&k.sort(ge,_e),ke=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,ke&&Xe.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&Je.beginShadows();let i=j.state.shadowsArray;if(W.render(i,e,t),Ce===!0&&Je.endShadows(),(r&&P.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vt(n,r,e,i[t]);ke&&Xe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_t(k,e,n,n.viewport)}}else r.length>0&&vt(n,r,e,t),ke&&Xe.render(e),_t(k,e,t)}L!==null&&oe===0&&(Ie.updateMultisampleRenderTarget(L),Ie.updateRenderTargetMipmap(L)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),et.resetDefaultState(),se=-1,ce=null,N.pop(),N.length>0?(j=N[N.length-1],Ie.setTextureUnits(j.state.textureUnits),Ce===!0&&Je.setGlobalState(F.clippingPlanes,j.state.camera)):j=null,M.pop(),k=M.length>0?M[M.length-1]:null,I!==null&&I.renderEnd()};function gt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&De.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Te);let i=Ve.update(e),a=e.material;a.visible&&k.push(e,i,a,n,De.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ve.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),De.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),De.copy(e.boundingSphere.center)),De.applyMatrix4(e.matrixWorld).applyMatrix4(Te)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,De.z,s,t)}}else a.visible&&k.push(e,i,a,n,De.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gt(i[e],t,n,r)}function _t(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),Ce===!0&&Je.setGlobalState(F.clippingPlanes,n),r&&B.viewport(le.copy(r)),i.length>0&&yt(i,t,n),a.length>0&&yt(a,t,n),o.length>0&&yt(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function vt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=Me.has(`EXT_color_buffer_half_float`)||Me.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new Ot(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Ne.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||le;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),u=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(fe),pe=F.getClearAlpha(),pe<1&&F.setClearColor(0xffffff,.5),F.clear(),ke&&Xe.render(n);let f=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),Ce===!0&&Je.setGlobalState(F.clippingPlanes,r),yt(e,n,r),Ie.updateMultisampleRenderTarget(a),Ie.updateRenderTargetMipmap(a),Me.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ie.updateMultisampleRenderTarget(a),Ie.updateRenderTargetMipmap(a))}F.setRenderTarget(s,u,d),F.setClearColor(fe,pe),p!==void 0&&(r.viewport=p),F.toneMapping=f}function yt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bt(o,t,n,s,l,c)}}function bt(e,t,n,r,i,a){I!==null&&i.isNodeMaterial&&I.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function xt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function St(e,t,n){t.isScene!==!0&&(t=Oe);let r=V.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=He.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=He.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Le.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,st),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tt(e,s),d}else s.uniforms=He.getUniforms(e),I!==null&&e.isNodeMaterial&&I.build(e,n,s),e.onBeforeCompile(s,F),d=He.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Je.uniform),Tt(e,s),r.needsLights=At(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=xt(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Ct(e,t,n,r,i){let a=V.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=St(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function wt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=rc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tt(e,t){let n=V.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Dt(e,t,n,r,i){t.isScene!==!0&&(t=Oe),Ie.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=L===null?F.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ht.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Le.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(h=F.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=V.get(r),y=j.state.lights;if(Ce===!0&&(we===!0||e!==ce)){let t=e===ce&&r.id===se;Je.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Je.numPlanes||v.numIntersection!==Je.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===xt(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Ct(r,t,i,s,h):St(r,t,i),I&&r.isNodeMaterial&&I.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(B.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==se&&(se=r.id,w=!0),C||ce!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(z,`projectionMatrix`,e.projectionMatrix),E.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(z,Ee.setFromMatrixPosition(e.matrixWorld)),Ne.logarithmicDepthBuffer&&E.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),ce!==e&&(ce=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(z,`sunShadowMap`,y.state.sunShadowMap,Ie),y.state.directionalShadowMap.length>0&&E.setValue(z,`directionalShadowMap`,y.state.directionalShadowMap,Ie),y.state.spotShadowMap.length>0&&E.setValue(z,`spotShadowMap`,y.state.spotShadowMap,Ie),y.state.pointShadowMap.length>0&&E.setValue(z,`pointShadowMap`,y.state.pointShadowMap,Ie)),i.isSkinnedMesh){E.setOptional(z,i,`bindMatrix`),E.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(z,`boneTexture`,e.boneTexture,Ie))}i.isBatchedMesh&&(E.setOptional(z,i,`batchingTexture`),E.setValue(z,`batchingTexture`,i._matricesTexture,Ie),E.setOptional(z,i,`batchingIdTexture`),E.setValue(z,`batchingIdTexture`,i._indirectTexture,Ie),E.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(z,`batchingColorTexture`,i._colorsTexture,Ie));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&G.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=bl()),w){if(E.setValue(z,`toneMappingExposure`,F.toneMappingExposure),v.needsLights&&kt(O,T),a&&r.fog===!0&&Ue.refreshFogUniforms(O,a),Ue.refreshMaterialUniforms(O,r,he,R,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}rc.upload(z,wt(v),O,Ie)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(rc.upload(z,wt(v),O,Ie),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(z,`center`,i.center),E.setValue(z,`modelViewMatrix`,i.modelViewMatrix),E.setValue(z,`normalMatrix`,i.normalMatrix),E.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];tt.update(n,S),tt.bind(n,S)}}return S}function kt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function At(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(e,t,n){let r=V.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),V.get(e.texture).__webglTexture=t,V.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=V.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){L=e,ae=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=V.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest,B.viewport(le),B.scissor(ue),B.setScissorTest(de),se=-1;return}if(o.__webglFramebuffer===void 0)Ie.setupRenderTarget(e);else if(o.__hasExternalTextures)Ie.rebindTextures(e,V.get(e.texture).__webglTexture,V.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&V.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ie.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=V.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ie.useMultisampledRTT(e)===!1?V.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest}else le.copy(ve).multiplyScalar(he).floor(),ue.copy(ye).multiplyScalar(he).floor(),de=be;if(n!==0&&(r=ne),B.bindFramebuffer(z.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(le),B.scissor(ue),B.setScissorTest(de),i){let r=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=V.get(e.textures[t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}se=-1};function jt(e){let t=V.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ne.textureFormatReadable(e.format),t.__typeReadable=Ne.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){B.bindFramebuffer(z.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=jt(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,$e.convert(c),$e.convert(l),a)}finally{let e=L===null?null:V.get(L).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){B.bindFramebuffer(z.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let d=jt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,$e.convert(l),$e.convert(u),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let p=L===null?null:V.get(L).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,p);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Ye(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(f),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ie.setTexture2D(e,0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=$e.convert(t.format),_=$e.convert(t.type),v;t.isData3DTexture?(Ie.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ie.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(Ie.setTexture2D(t,0),v=z.TEXTURE_2D),B.activeTexture(z.TEXTURE0),B.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(z.UNPACK_ROW_LENGTH),b=B.getParameter(z.UNPACK_IMAGE_HEIGHT),x=B.getParameter(z.UNPACK_SKIP_PIXELS),S=B.getParameter(z.UNPACK_SKIP_ROWS),C=B.getParameter(z.UNPACK_SKIP_IMAGES);B.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(z.UNPACK_SKIP_PIXELS,l),B.pixelStorei(z.UNPACK_SKIP_ROWS,u),B.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=V.get(e),r=V.get(t),h=V.get(n.__renderTarget),g=V.get(r.__renderTarget);B.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.DEPTH_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||V.has(e)){let n=V.get(e),r=V.get(t);B.bindFramebuffer(z.READ_FRAMEBUFFER,re),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,ie);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.COLOR_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(z.UNPACK_ROW_LENGTH,y),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(z.UNPACK_SKIP_PIXELS,x),B.pixelStorei(z.UNPACK_SKIP_ROWS,S),B.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&z.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){V.get(e).__webglFramebuffer===void 0&&Ie.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ie.setTextureCube(e,0):e.isData3DTexture?Ie.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ie.setTexture2DArray(e,0):Ie.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){ae=0,oe=0,L=null,B.reset(),et.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Be}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};function Sl(e,t=-1){let n=e.onBeforeCompile,r=e.customProgramCacheKey.call(e),i=t>=0?t.toFixed(3):`fract(dot(vColor.rgb,vec3(7.31,11.93,5.77)))*.9+.05`;return e.onBeforeCompile=(t,r)=>{n.call(e,t,r),t.fragmentShader=t.fragmentShader.replace(`#include <dithering_fragment>`,`#include <dithering_fragment>\ngl_FragColor.a=${i};`)},e.customProgramCacheKey=()=>r+`ink`+t,e}function Cl(e,t=`mix`){return e.transparent=!0,e.blending=5,e.blendSrc=t===`solid`?201:204,e.blendDst=t===`solid`?200:t===`add`?201:205,e.blendSrcAlpha=200,e.blendDstAlpha=201,t===`solid`&&(e.depthWrite=!0),e}var wl=class{r;rt;s=new mn;c=new za(-1,1,1,-1,0,1);u;constructor(e,t){this.r=e;let n=new $r(4,4,h);n.minFilter=n.magFilter=r,this.rt=new Ot(4,4,{samples:4,depthTexture:n,colorSpace:Fe}),this.u={tC:{value:this.rt.texture},tD:{value:n},wob:{value:2},view:{value:new st},org:{value:new st},mpp:{value:1},range:{value:1},night:t,cloud:{value:0},rain:{value:0},fog:{value:0},t:{value:0},drift:{value:new st}};let i=new ea({uniforms:this.u,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
      uniform sampler2D tC;uniform highp sampler2D tD;uniform vec2 view,org;uniform vec2 drift;uniform float wob,mpp,range,night,cloud,rain,fog,t;varying vec2 vUv;
      float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      ivec2 lim;float D(ivec2 p){return texelFetch(tD,clamp(p,ivec2(0),lim),0).r*range;}
      float A(ivec2 p){return texelFetch(tC,clamp(p,ivec2(0),lim),0).a;}
      void main(){
        vec2 w=(vUv-.5)*view+org;float k=mpp*50.;
        lim=textureSize(tD,0)-1;ivec2 u=ivec2(gl_FragCoord.xy+(vec2(n(w/k),n(w/k+37.))-.5)*wob); // a slightly unsteady hand
        float d=D(u);ivec2 X=ivec2(1,0),Y=ivec2(0,1);
        float a=D(u+X)+D(u-X)-2.*d,b=D(u+Y)+D(u-Y)-2.*d,c=D(u+X+Y)+D(u-X-Y)-2.*d,e=D(u+X-Y)+D(u-X+Y)-2.*d;
        float s=max(max(a,b),max(c,e)*.72)/mpp,q=-min(min(a,b),min(c,e)*.72)/mpp;
        float far=smoothstep(.3,1.5,mpp);
        float line=max(smoothstep(.95,1.7,s)*mix(.95,.6,far),smoothstep(1.1,2.2,q)*mix(.5,.22,far));
        vec4 C=texture2D(tC,vUv);float i0=A(u+X),i1=A(u-X),i2=A(u+Y),i3=A(u-Y);
        line=max(line,smoothstep(.02,.07,max(abs(i0-i1),abs(i2-i3)))*mix(.72,.22,far));
        vec3 col=C.rgb;float hi=max(col.r,max(col.g,col.b)),lo=min(col.r,min(col.g,col.b)),sat=(hi-lo)/(hi+.001)*step(.035,C.a);
        float blot=n(w/(mpp*150.))*.55+n(w/(mpp*48.))*.3+n(w/(mpp*15.))*.15; // pigment pooling and thinning
        col=mix(col,vec3(hi)*1.04,clamp((blot-.42)*1.5,0.,.5)*min(1.,sat*2.2)*(1.-night*.7));col*=1.-(.5-blot)*.16*min(1.,sat*3.+.25);
        line*=1.-.55*smoothstep(1.4,3.,mpp);float g=h(floor(gl_FragCoord.xy*.5)+.5)*.5+n(gl_FragCoord.xy*.21)*.5;col*=1.-(g-.4)*.05;
        vec3 pen=mix(vec3(.028,.026,.03),vec3(.006,.008,.022),night);col=mix(col,mix(pen,C.rgb*.2,min(.75,sat*1.5)),line);
        if(cloud>.05){vec2 q=w+drift;float c=n(q/760.)*.66+n(q/270.+9.)*.34;col*=1.-smoothstep(mix(.74,.34,cloud),mix(.84,.6,cloud),c)*.17*min(1.,5.*cloud*(1.05-cloud))*(1.-night*.8);} // shadows of passing clouds
        if(fog>0.){col=mix(col,vec3(.86,.88,.89)*(1.-night*.6),fog*(.16+.42*n((w+drift*2.)/420.)));}
        if(rain>0.){vec2 r=gl_FragCoord.xy/wob*1.6;float R=0.;for(int i=0;i<2;i++){float z=1.+float(i)*.7,x=(r.x+r.y*.2)/(7.*z),k=h(vec2(floor(x),float(i)));float f=fract(r.y/(130.*z)+t*(1.5+k)+k*7.);R+=step(.82,f)*smoothstep(.5,.2,abs(fract(x)-.5)*2.2)*step(h(vec2(floor(x)+3.,floor(r.y/(130.*z)+t*(1.5+k)+k*7.))),rain);}col=mix(col*(1.-rain*.1),mix(vec3(.3,.38,.5),vec3(.75,.8,.95),night),min(1.,R)*.4);} // rain as pen strokes
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`}),a=new Mr(new Wi(2,2),i);a.frustumCulled=!1,this.s.add(a)}size(e,t,n){this.rt.setSize(Math.round(e*n),Math.round(t*n)),this.u.wob.value=1.6*n}render(e,t,n,r,i=null){let a=t.top-t.bottom,o=t.matrixWorld.elements;this.u.view.value.set(t.right-t.left,a),this.u.mpp.value=a/this.rt.height,this.u.range.value=t.far-t.near,this.u.org.value.set(n.x*o[0]+n.z*o[2],n.x*o[4]+n.z*o[6]),this.r.setRenderTarget(this.rt),this.r.render(e,t),this.r.setRenderTarget(i),this.r.render(this.s,this.c),this.r.setRenderTarget(null)}},Tl=e=>{let t=[];for(let n=0;n<e.length;n+=2)t.push([e[n]/10,e[n+1]/10]);return t},El=e=>{let t=0;for(let n=0,r=e.length-1;n<e.length;r=n++)t+=e[r][0]*e[n][1]-e[n][0]*e[r][1];return t/2},Dl=e=>{let t=0,n=0;for(let r of e)t+=r[0],n+=r[1];return[t/e.length,n/e.length]},Ol=(e,t,n)=>{let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let o=e[i],s=e[a];o[1]>n!=s[1]>n&&t<(s[0]-o[0])*(n-o[1])/(s[1]-o[1])+o[0]&&(r=!r)}return r},kl=(e,t,n,r)=>{let i=r[0]-n[0],a=r[1]-n[1],o=Math.max(0,Math.min(1,((e-n[0])*i+(t-n[1])*a)/(i*i+a*a||1)));return Math.hypot(e-n[0]-o*i,t-n[1]-o*a)},Al=e=>()=>(e=e*1664525+0x3c6ef35f>>>0,e/4294967296),jl=e=>{let t=0x811c9dc5;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0};function Ml(e){let t={a:1/0,cx:0,cz:0,w:0,d:0,ang:0};for(let n=0;n<e.length;n++){let r=e[n],i=e[(n+1)%e.length],a=Math.atan2(i[1]-r[1],i[0]-r[0]),o=Math.cos(a),s=Math.sin(a),c=1e9,l=-1e9,u=1e9,d=-1e9;for(let[t,n]of e){let e=t*o+n*s,r=-t*s+n*o;c=Math.min(c,e),l=Math.max(l,e),u=Math.min(u,r),d=Math.max(d,r)}let f=(l-c)*(d-u);if(f<t.a){let e=(c+l)/2,n=(u+d)/2;t={a:f,cx:e*o-n*s,cz:e*s+n*o,w:l-c,d:d-u,ang:a}}}return t.d>t.w&&([t.w,t.d]=[t.d,t.w],t.ang+=Math.PI/2),t}function Nl(e,t){let n=(e,n)=>n===0?e[0]-t[0]:n===1?e[1]-t[1]:n===2?t[2]-e[0]:t[3]-e[1];for(let t=0;t<4&&e.length;t++){let r=[];for(let i=0;i<e.length;i++){let a=e[i],o=e[(i+1)%e.length],s=n(a,t),c=n(o,t);if(s>=0&&r.push(a),s>=0!=c>=0){let e=s/(s-c);r.push([a[0]+(o[0]-a[0])*e,a[1]+(o[1]-a[1])*e])}}e=r}return e}function Pl(e,t){let n=[],r=[],i=e=>e[0]>=t[0]&&e[0]<=t[2]&&e[1]>=t[1]&&e[1]<=t[3];for(let a=1;a<e.length;a++){let o=e[a-1],s=e[a],c=s[0]-o[0],l=s[1]-o[1],u=0,d=1,f=!0;for(let[e,n]of[[-c,o[0]-t[0]],[c,t[2]-o[0]],[-l,o[1]-t[1]],[l,t[3]-o[1]]])if(!e)n<0&&(f=!1);else{let t=n/e;e<0?u=Math.max(u,t):d=Math.min(d,t)}if(!f||u>=d){r.length>1&&n.push(r),r=[];continue}let p=e=>[o[0]+c*e,o[1]+l*e];r.length||r.push(p(u)),r.push(p(d)),i(s)||(n.push(r),r=[])}return r.length>1&&n.push(r),n}var Fl=e=>{let t=0;for(let n=1;n<e.length;n++)t+=Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]);return t},Il=class{p=[];n=[];c=[];x=[];i=[];get count(){return this.p.length/3}v(e,t,n,r,i,a,o,s=0,c=0,l=0,u=0){return this.p.push(e,t,n),this.n.push(r,i,a),this.c.push(o.r,o.g,o.b),this.x.push(s,c,l,u),this.count-1}ribbon(e,t,n,r,i=0,a=[0,0]){let o=t/2,s=0,c=this.count,l=typeof n==`number`?()=>n:n;for(let t=0;t<e.length;t++){let n=e[t],u=e[Math.max(0,t-1)],d=e[Math.min(e.length-1,t+1)];t&&(s+=Math.hypot(n[0]-u[0],n[1]-u[1]));let f=n[0]-u[0],p=n[1]-u[1],m=d[0]-n[0],h=d[1]-n[1],g=Math.hypot(f,p),_=Math.hypot(m,h);g&&(f/=g,p/=g),_&&(m/=_,h/=_),g||(f=m,p=h),_||(m=f,h=p);let v=-(p+h),y=f+m,b=Math.hypot(v,y)||1;v/=b,y/=b;let x=1/Math.max(.45,v*-p+y*f);if(this.v(n[0]+v*(i-o)*x,l(s),n[1]+y*(i-o)*x,0,1,0,r,-o,s,a[0],a[1]),this.v(n[0]+v*(i+o)*x,l(s),n[1]+y*(i+o)*x,0,1,0,r,o,s,a[0],a[1]),t){let e=c+t*2;this.i.push(e-2,e-1,e,e-1,e+1,e)}}}disc(e,t,n,r,i,a=12){let o=this.v(e,r,t,0,1,0,i);for(let s=0;s<=a;s++){let c=s/a*Math.PI*2;this.v(e+Math.cos(c)*n,r,t+Math.sin(c)*n,0,1,0,i),s&&this.i.push(o,o+s+1,o+s)}}poly(e,t,n,r){if(e.length<3)return;El(e)>0&&(e=e.slice().reverse());let i=t.map(e=>El(e)<0?e.slice().reverse():e),a=e=>e.map(e=>new st(e[0],e[1])),o=Bi.triangulateShape(a(e),i.map(a)),s=this.count;for(let t of[e,...i])for(let e of t)this.v(e[0],n,e[1],0,1,0,r);for(let e of o){let[t,n,r]=e.map(e=>e+s),i=this.p;(i[n*3]-i[t*3])*(i[r*3+2]-i[t*3+2])-(i[n*3+2]-i[t*3+2])*(i[r*3]-i[t*3])<0?this.i.push(t,n,r):this.i.push(t,r,n)}}add(e,t,n){let r=e.index?e.toNonIndexed():e;r.computeVertexNormals();let i=r.getAttribute(`position`),a=new K,o=new K,s=new K,c=new K,l=new K;for(let e=0;e<i.count;e+=3){o.fromBufferAttribute(i,e).applyMatrix4(t),s.fromBufferAttribute(i,e+1).applyMatrix4(t),c.fromBufferAttribute(i,e+2).applyMatrix4(t),l.copy(s).sub(o).cross(a.copy(c).sub(o)).normalize();for(let e of[o,s,c])this.i.push(this.v(e.x,e.y,e.z,l.x,l.y,l.z,n,0,-1))}}box(e,t,n,r,i,a,o,s){this.add(new ni(r,i,a),new J().makeRotationY(-o).setPosition(e,t+i/2,n),s)}geo(){let e=new cr;return e.setAttribute(`position`,new Xn(this.p,3)),e.setAttribute(`normal`,new qn(Int8Array.from(this.n,e=>Math.round(e*127)),3,!0)),e.setAttribute(`color`,new qn(Uint8Array.from(this.c,e=>Math.round(e*255)),3,!0)),e.setAttribute(`ex`,new Xn(this.x,4)),e.setIndex(this.i),e.computeBoundingSphere(),e}};function Ll(e){if(!e.names)return e;let t=e.nodes,n=e.names;return{nodes:t,zones:e.zones,main:e.main,edges:e.edges.map(([e,r,i,a,o,s,c,l,u,d])=>{let f=t[2*e],p=t[2*e+1],m=[f,p];for(let e=0;e<d.length;e+=2)m.push(f+=d[e],p+=d[e+1]);return[e,r,i,a,o,s,c,l,n[u],m]})}}var Rl=1e6,zl=()=>({closed:[],dir:{},lanes:{},added:[],extraNodes:0,bans:[],boost:[]}),Bl=[3,7,9,12,15,18,20,23],Vl=[65,45,34,30,26,20,13],Hl=[1900,1500,1100,950,750,450,220],Ul=1.2,Wl=3,Gl=3,Kl=1.15;function ql(e,t,n=1){let r=e.edges.length,i=r+t.added.length,a=i*2,o=e.nodes.length/2+t.extraNodes,s=[],c=[],l=[],u=[],d=[],f=[],p=new Set(t.closed),m=new Set(t.boost),h=e.main??r,g=new Set(t.wake),_=[];for(let a=0;a<i;a++){let i=e.edges[a],o=a>=r?t.added[a-r]:null,v=o?o.a:i[0],y=o?o.b:i[1],b=o?o.cls:i[2],x=Math.max(5,o?o.len:i[5]),S=o?o.lanes:t.lanes[a]??i[3],C=o?o.ow:t.dir[a]??i[4],w=C===0?Math.max(.5,S/2):S,T=Vl[b]*n;for(let e=0;e<2;e++){let t=e?v:y;s.push(e?y:v),c.push(t),d.push(x),l.push(x/1e3/T*60),u.push(Hl[b]*w*(m.has(t)?Kl:1)),f.push(+(!p.has(a)&&(C===0||(C===1?e===0:e===1)))),_.push(f[f.length-1]&&(a<h||o&&(o.out===void 0?o.base===void 0||o.base<h||g.has(o.base):g.has(o.out))||!o&&g.has(a))?1:0)}}let v=Int32Array.from(s),y=Int32Array.from(c),b=new Map,x=new Set(t.bans.map(e=>e[1]+`>`+e[2]));for(let e of new Set(t.bans.map(e=>e[0]))){let t=[],n=[];for(let r=0;r<a;r++)f[r]&&(y[r]===e&&t.push([r,o++]),v[r]===e&&n.push([r,o++]));let r=o++;b.set(e,r);let i=(e,t)=>{s.push(e),c.push(t),l.push(1e-4),u.push(1e9),d.push(0),f.push(1),_.push(1)};for(let[e,a]of t){c[e]=a,i(a,r);for(let[t,r]of n)t!==(e^1)&&!x.has(e+`>`+t)&&i(a,r)}for(let[t,r]of n)s[t]=r,i(e,r)}let S=s.length,C={n:o,m:S,mE:a,from:Int32Array.from(s),to:Int32Array.from(c),nfrom:v,nto:y,t0:Float64Array.from(l),cap:Float64Array.from(u),len:Float64Array.from(d),on:Uint8Array.from(f),go:Uint8Array.from(_),head:new Int32Array(o+1),next:new Int32Array(S),sink:b,banned:x},w=C.head;for(let e=0;e<S;e++)C.go[e]&&w[C.from[e]+1]++;for(let e=0;e<o;e++)w[e+1]+=w[e];let T=w.slice();for(let e=0;e<S;e++)C.go[e]&&(C.next[T[C.from[e]]++]=e);return C}var Jl=e=>1+Ul*Math.min(Gl,e)**+Wl;function Yl(e,t,n){return e.t0[t]*Jl(n/e.cap[t])}function Xl(e,t){let{n,m:r}=t,i=new Uint8Array(n),a=new Int32Array(r).fill(-1),o=new Uint8Array(r).fill(1),s=new Int32Array(n),c=new Int32Array(n),l=new Int32Array(n);for(let n of e.zones)for(let e of n[4])i[e]=1,i[t.sink.get(e)??e]=1;for(let e=0;e<r;e++)if(t.go[e]){let n=t.to[e];s[n]++===0?c[n]=e:l[n]=e}let u=(e,t)=>{a[e]=t,o[t]=0};for(let e=0;e<n;e++){if(i[e])continue;let n=t.head[e],r=t.head[e+1]-n;if(r===1&&s[e]===1){let r=c[e],i=t.next[n];t.from[r]!==t.to[i]&&t.cap[r]===t.cap[i]&&u(r,i)}else if(r===2&&s[e]===2){let r=c[e],i=l[e],a=t.next[n],o=t.next[n+1];if(t.from[r]===t.from[i])continue;t.to[a]===t.from[r]&&([a,o]=[o,a]),t.to[a]===t.from[i]&&t.to[o]===t.from[r]&&t.cap[r]===t.cap[a]&&t.cap[i]===t.cap[o]&&(u(r,a),u(i,o))}}let d=new Int32Array(r).fill(-1),f=new Int32Array(n).fill(-1),p=[],m=[],h=[],g=[],_=0,v=e=>f[e]<0?f[e]=_++:f[e];for(let n of e.zones)for(let e of n[4])v(e),v(t.sink.get(e)??e);for(let e=0;e<r;e++){if(!t.go[e]||!o[e])continue;let n=p.length,r=0,i=e,s=e;for(;i>=0;)d[i]=n,r+=t.t0[i],s=i,i=a[i];p.push(v(t.from[e])),m.push(v(t.to[s])),h.push(r),g.push(t.cap[e])}let y=p.length,b=new Int32Array(_+1),x=new Int32Array(y);for(let e of p)b[e+1]++;for(let e=0;e<_;e++)b[e+1]+=b[e];let S=b.slice();for(let e=0;e<y;e++)x[S[p[e]]++]=e;return{n:_,m:y,from:Int32Array.from(p),to:Int32Array.from(m),t0:Float64Array.from(h),cap:Float64Array.from(g),head:b,next:x,of:d,at:f}}var Zl=(e,t,n)=>{let r=new Float32Array(n);for(let i=0;i<n;i++)e.of[i]>=0&&(r[i]=t[e.of[i]]);return r},Ql=(e,t)=>e[t]/Math.max(...e),$l=(e,t,n)=>(e===6?18:e===5?45:160)*n*(t?1.6:1);function eu(e,t,n,r){let i=e.edges.length,a=e.main??i,o=new Float32Array(i*2),s=Ql(n,t);for(let e=0;e<a*2;e++)o[e]=r[e];for(let t=a;t<i;t++){let n=e.edges[t],r=$l(n[2],n[4],s);n[4]>=0&&(o[t*2]=r),n[4]<=0&&(o[t*2+1]=r)}return o}function tu(e,t,n,r,i=0){let a=new Float32Array(e.m);for(let e=0;e<n*2;e++)a[e]=r[e];return t.added.forEach((e,t)=>{if(e.out!==void 0){let r=$l(e.cls,e.ow,i);e.ow>=0&&(a[(n+t)*2]=r),e.ow<=0&&(a[(n+t)*2+1]=r)}else if(e.base!==void 0&&e.base>=0)for(let i of[0,1])a[(n+t)*2+i]=r[e.base*2+i]}),a}function nu(e,t,n){let r=new Float64Array(e.m),i=new Float64Array(e.m);for(let a=0;a<t.m;a++){let o=e.of[a];o>=0&&(r[o]+=(n[a]??0)*t.t0[a],i[o]+=t.t0[a])}for(let t=0;t<e.m;t++)r[t]/=i[t]||1;return r}function ru(e,t,n,r){let i=2/(n+r*2+2);for(let n=0;n<e.length;n++)e[n]+=i*(t[n]-e[n])}function iu(e,t,n,r,i,a){let o=new Float32Array(e.m),s=0,c=0;for(let r=0;r<e.m;r++)t.of[r]>=0&&(o[r]=n[t.of[r]]),r<e.mE&&e.on[r]&&o[r]>0&&(s+=o[r]*Yl(e,r,o[r]),c+=o[r]*e.len[r]/1e3);if(r)for(let t=0;t<e.mE;t++)e.on[t]&&!e.go[t]&&(o[t]=r[t]??0);return{v:o,minPer10k:s/c*10,trips:i,unserved:a}}var au={street:{name:`Street`,cls:4,lanes:2,w:7},avenue:{name:`Avenue`,cls:3,lanes:4,w:13.4},fly:{name:`Flyover`,cls:1,lanes:4,w:13.4},under:{name:`Underpass`,cls:1,lanes:4,w:13.4},path:{name:`Footpath`,cls:9,lanes:0,w:3.2}},ou=(e,t)=>e===6?4.6:e===5?6.4:Math.max(5,t*3.2+.6),su=e=>{for(let t=0;t<2&&e.length>2;t++){let t=[e[0]];for(let n=0;n<e.length-1;n++){let r=e[n],i=e[n+1];n&&t.push([r[0]*.75+i[0]*.25,r[1]*.75+i[1]*.25]),n<e.length-2&&t.push([r[0]*.25+i[0]*.75,r[1]*.25+i[1]*.75])}t.push(e[e.length-1]),e=t}return e},cu=(e,t)=>{let n=[e[0]];for(let r=1;r<e.length;r++){let i=e[r-1],a=e[r],o=Math.max(1,Math.ceil(Math.hypot(a[0]-i[0],a[1]-i[1])/t));for(let e=1;e<=o;e++)n.push([i[0]+(a[0]-i[0])*e/o,i[1]+(a[1]-i[1])*e/o])}return n},lu=e=>cu(su(e),7),uu=e=>t=>{let n=Math.min(95,e*.38),r=Math.max(0,Math.min(1,Math.min(t,e-t)/n));return .25+7.6*Math.min(1,e/160)*r*r*(3-2*r)},du=e=>Math.min(60,e*.32);function fu(e,t,n){let r=[],i=0;for(let a=1;a<e.length;a++){let o=e[a-1],s=e[a],c=Math.hypot(s[0]-o[0],s[1]-o[1]);if(!c)continue;let l=e=>[o[0]+(s[0]-o[0])*e,o[1]+(s[1]-o[1])*e];i+c>t&&i<n&&(r.length||r.push(l(Math.max(0,(t-i)/c))),r.push(l(Math.min(1,(n-i)/c)))),i+=c}return r.length>1?r:[e[0],e[e.length-1]]}function pu(e,t,n){let r=0,i={d:1/0,s:0,p:e[0]};for(let a=1;a<e.length;a++){let o=e[a-1],s=e[a],c=s[0]-o[0],l=s[1]-o[1],u=Math.hypot(c,l)||1e-9,d=Math.max(0,Math.min(1,((t-o[0])*c+(n-o[1])*l)/(u*u))),f=[o[0]+c*d,o[1]+l*d],p=Math.hypot(t-f[0],n-f[1]);p<i.d&&(i={d:p,s:r+u*d,p:f}),r+=u}return i}var mu=e=>{let t=[1e9,1e9,-1e9,-1e9];for(let n of e)t[0]=Math.min(t[0],n[0]),t[1]=Math.min(t[1],n[1]),t[2]=Math.max(t[2],n[0]),t[3]=Math.max(t[3],n[1]);return t},hu=1.6,gu=class{raw;out=new Map;lineOf(e){return e>=1e6?this.out.get(e).line:this.lines[e]}lenOf(e){return e>=1e6?this.out.get(e).len:this.lens[e]}boxOf(e){return e>=1e6?this.out.get(e)?.box:this.box[e]}static small([e,t,n,r,i,,a,o],s){let c=Fl(s);return{a:e,b:t,cls:n,lanes:r,ow:i,len:c,tun:!!(a&2),ground:!(a&2)&&!(a&1&&c>90),name:o||``,line:s,box:mu(s)}}n0;nb;core=[];lines=[];lens=[];box=[];nodes=new Set;ground=[];constructor(e){this.raw=e,this.n0=e.edges.length,this.nb=e.nodes.length/2,e.edges.forEach((e,t)=>{this.lines[t]=Tl(e[9]),e[6]&&(this.core.push(t),this.lens[t]=Fl(this.lines[t]),this.box[t]=mu(this.lines[t]),this.nodes.add(e[0]),this.nodes.add(e[1]),this.ground[t]=!(e[7]&2)&&!(e[7]&1&&e[5]>90))})}},_u=(e,t)=>e.b===t?e.parent*2:e.parent*2+1,vu=(e,t)=>e.a===t?e.parent*2:e.parent*2+1,yu=(e,t)=>e.b===t?e.i*2:e.i*2+1,bu=(e,t)=>e.a===t?e.i*2:e.i*2+1,xu=(e,t)=>!e.shut&&!e.walk&&!e.rip&&(e.ow===0||e.ow===1===t),Su=(e,t)=>{let n=e.line,r=e.a===t?n[0]:n[n.length-1],i=e.a===t?fu(n,0,Math.min(18,e.len)):fu(n,Math.max(0,e.len-18),e.len),a=e.a===t?i[i.length-1]:i[0];return Math.atan2(a[1]-r[1],a[0]-r[0])},Cu=(e,t,n)=>{let r=(Su(t,n)-Su(e,n))*180/Math.PI+180;return r=((r+180)%360+360)%360-180},wu=e=>Math.abs(e)>150?`U-turn`:e>35?`Right`:e<-35?`Left`:`Straight`,Tu=350,Eu=(e,t,n=Tu)=>e[0]<t[2]+n&&e[2]>t[0]-n&&e[1]<t[3]+n&&e[3]>t[1]-n,Du=(e,t,n,r,i)=>{if(e>=0)return e;let a=i.get(e);return a===void 0&&(i.set(e,a=n+r.length),r.push(t)),a},Ou=(e,t,n,r,i)=>({i:n,parent:e,s0:0,s1:t.len,a:r,b:i,cls:t.cls,lanes:t.lanes,lanes0:t.lanes,ow:t.ow,ow0:t.ow,len:t.len,line:t.line,surf:t.tun?[]:[t.line],w:ou(t.cls,t.lanes),y:ku,name:t.name,shut:!1,walk:!1,rip:!1,ground:t.ground}),ku=()=>.22,Au=(e,t)=>({a:e.a,b:e.b,cls:e.cls,lanes:e.lanes,ow:e.ow,len:e.len,base:!e.kind&&e.parent<t?e.parent:-1,fast:e.kind===`fly`||e.kind===`under`,...e.parent>=1e6?{out:e.parent}:{}});function ju(e,t){let n=t.n0+e.mods.front;for(let[n,r]of t.out)if(!e.near.has(n)&&e.hot.some(e=>Eu(r.box,e)))return!1;for(let t=n;t<e.E.length;t++)for(let r of[e.E[t].a,e.E[t].b]){let t=e.legs.get(r);if(!t)continue;let i=t.filter(e=>e<n);i.length?e.legs.set(r,i):e.legs.delete(r)}for(;e.act.length&&e.act[e.act.length-1]>=n;)e.act.pop();e.E.length=n;let r=e.mods.added.slice(0,e.mods.front);for(let[n,i]of t.out){if(e.near.has(n))continue;let a=Ou(n,i,e.E.length,Du(i.a,i.line[0],t.nb,e.extra,e.onode),Du(i.b,i.line[i.line.length-1],t.nb,e.extra,e.onode));e.E.push(a),r.push(Au(a,t.n0)),e.act.push(a.i);for(let t of[a.a,a.b])(e.legs.get(t)||e.legs.set(t,[]).get(t)).push(a.i)}return e.mods={...e.mods,added:r,extraNodes:e.extra.length},!0}function Mu(e,t,n,r){let{raw:i,n0:a,nb:o}=e,s=[],c=new Map,l=new Map,u=new Map,d=e=>e<o?[i.nodes[2*e]/10,i.nodes[2*e+1]/10]:s[e-o];for(let[t,n]of e.out)l.set(t,[Du(n.a,n.line[0],o,s,c),Du(n.b,n.line[n.line.length-1],o,s,c)]);let f=t.map(e=>lu(e.p)),p=f.map(Fl),m=f.map(mu),h=t.map(e=>e.kind===`street`||e.kind===`avenue`),g=(t,n=hu)=>{let r=-1,i=n;for(let n of e.nodes){let e=d(n),a=Math.hypot(e[0]-t[0],e[1]-t[1]);a<=i&&(i=a,r=n)}return r<0&&s.forEach((e,n)=>{let a=Math.hypot(e[0]-t[0],e[1]-t[1]);a<=i&&(i=a,r=o+n)}),r},_=e=>{let t=g(e);return t>=0?t:(s.push(e),o+s.length-1)},v=e=>e>=a&&e<1e6,y=(e,t)=>e<a?i.edges[e][t]:l.get(e)[t],b=t=>v(t)?f[t-a]:e.lineOf(t),x=t=>v(t)?p[t-a]:e.lenOf(t),S=t=>v(t)?m[t-a]:e.boxOf(t),C=(e,t,n)=>{let r=u.get(e)||u.set(e,[]).get(e);r.some(e=>e.n===n)||r.push({s:t,n})},w=(e,t,n)=>{let r=b(e),i=x(e);if(t<5)return v(e)?_(r[0]):y(e,0);if(t>i-5)return v(e)?_(r[r.length-1]):y(e,1);let a=_(n);return C(e,t,a),a},T=[...e.core.filter(t=>e.ground[t]),...[...e.out].filter(([,e])=>e.ground).map(([e])=>e),...t.map((e,t)=>t).filter(e=>h[e]).map(e=>a+e)],E=t.map((e,t)=>e.kind===`path`?[-1,-1]:[f[t][0],f[t][f[t].length-1]].map(e=>{let n=g(e);if(n>=0)return n;let r=-1,i={d:hu,s:0,p:e};for(let n of T){if(n===a+t)continue;let o=S(n);if(e[0]<o[0]-2||e[0]>o[2]+2||e[1]<o[1]-2||e[1]>o[3]+2)continue;let s=pu(b(n),e[0],e[1]);s.d<=i.d&&(i=s,r=n)}return r<0?_(e):w(r,i.s,i.p)}));t.forEach((e,t)=>{if(!h[t])return;let n=a+t,r=f[t],i=p[t],o=m[t];for(let e of T){if(e===n||e>=a&&e<n)continue;let s=S(e);if(o[0]>s[2]||o[2]<s[0]||o[1]>s[3]||o[3]<s[1])continue;let c=b(e),l=0;for(let a=1;a<r.length;a++){let o=r[a-1],s=r[a],u=Math.hypot(s[0]-o[0],s[1]-o[1]),f=0;for(let r=1;r<c.length;r++){let a=c[r-1],p=c[r],m=Math.hypot(p[0]-a[0],p[1]-a[1]),h=s[0]-o[0],g=s[1]-o[1],_=p[0]-a[0],v=p[1]-a[1],y=h*v-g*_;if(Math.abs(y)>1e-9){let r=((a[0]-o[0])*v-(a[1]-o[1])*_)/y,s=((a[0]-o[0])*g-(a[1]-o[1])*h)/y;if(r>=0&&r<=1&&s>=0&&s<=1){let a=l+r*u;a>5&&a<i-5?C(n,a,w(e,f+s*m,[o[0]+h*r,o[1]+g*r])):w(e,f+s*m,d(a<=5?E[t][0]:E[t][1]))}}f+=m}l+=u}}});let D=[],O=new Map,k=a,A=e=>{D[e.i]=e,(O.get(e.parent)||O.set(e.parent,[]).get(e.parent)).push(e)},ee=new Set,j=new Set,M=(e,t,n,r)=>{let i=x(e),a=(u.get(e)||[]).filter(e=>e.n!==t&&e.n!==n).sort((e,t)=>e.s-t.s),o=0,s=t;for(let e of a)e.s-o<2||(r(o,e.s,s,e.n,!1),o=e.s,s=e.n);r(o,i,s,n,o===0)};for(let t of e.core){let n=i.edges[t],r=!!(n[7]&2);M(t,n[0],n[1],(i,a,o,s,c)=>{c||ee.add(t);let l=c?e.lines[t]:fu(e.lines[t],i,a);A({i:c?t:k++,parent:t,s0:i,s1:a,a:o,b:s,cls:n[2],lanes:n[3],lanes0:n[3],ow:n[4],ow0:n[4],len:c?n[5]:a-i,line:l,surf:r?[]:[l],w:ou(n[2],n[3]),y:ku,name:n[8],shut:!1,walk:!1,rip:!1,ground:e.ground[t]})})}let N=new Set(n.map(e=>e.e)),P=t=>{let n=e.out.get(t),[r,i]=l.get(t);j.add(t),M(t,r,i,(e,r,i,a,o)=>A(o?Ou(t,n,k++,i,a):{...Ou(t,n,k++,i,a),s0:e,s1:r,len:r-e,line:fu(n.line,e,r),surf:n.tun?[]:[fu(n.line,e,r)]}))};for(let t of e.out.keys())(u.has(t)||N.has(t))&&P(t);let F=[];t.forEach((e,t)=>{let n=au[e.kind],r=a+t;if(e.kind===`path`){F.push({n:t,line:f[t]});return}let i=p[t],o=e.kind===`fly`?uu(i):ku;E[t][0]!==E[t][1]&&M(r,E[t][0],E[t][1],(a,s,c,l)=>{let u=fu(f[t],a,s),d=du(i),p=e.kind===`under`?[d,i-d]:void 0;A({i:k++,parent:r,s0:a,s1:s,a:c,b:l,cls:n.cls,lanes:n.lanes,lanes0:n.lanes,ow:0,ow0:0,len:s-a,line:u,surf:p?[fu(u,0,d),fu(u,i-d,i)]:[u],w:n.w,y:e.kind===`fly`?e=>o(a+e):ku,name:``,kind:e.kind,shut:!1,walk:!1,rip:!1,ground:h[t],hide:p})})});let te=new Set;for(let e of n)if(e.t===`rip`&&v(e.e)&&t[e.e-a]?.kind===`path`)e.on?te.add(e.e-a):te.delete(e.e-a);else for(let t of O.get(e.e)||[]){let n=(t.s0+t.s1)/2;e.r&&(n<e.r[0]||n>e.r[1])||(e.t===`dir`?t.ow=e.d:e.t===`lanes`?(t.lanes=e.l,t.w=ou(t.cls,e.l)):e.t===`close`?t.shut=e.on:e.t===`walk`?t.walk=e.on:t.rip=e.on)}let I=r.filter(e=>e.ban.length).map(e=>[e.x,e.z,e.x,e.z]);for(let e of D)e&&(e.i>=a||e.ow!==e.ow0||e.lanes!==e.lanes0||e.shut||e.walk||e.rip)&&I.push(mu(e.line));let ne=[];if(I.length){for(let t of e.core)t>=(i.main??a)&&I.some(n=>Eu(e.box[t],n))&&ne.push(t);for(let[t,n]of e.out)I.some(e=>Eu(n.box,e))&&(ne.push(t),j.has(t)||P(t))}let re=k-a,ie=new Set(j);for(let t of e.out.keys())ie.has(t)||P(t);let ae={closed:[...ee],dir:{},lanes:{},added:[],extraNodes:s.length,bans:[],boost:[],front:re,...ne.length?{wake:ne}:{}},oe=[],L=[],se=new Map,ce=0;for(let e=0;e<D.length;e++){let t=D[e];if(t){if(e<a?(t.ow!==t.ow0&&(ae.dir[e]=t.ow),t.lanes!==t.lanes0&&(ae.lanes[e]=t.lanes)):ae.added.push(Au(t,a)),(t.shut||t.walk||t.rip)&&ae.closed.push(e),t.rip)L.push(t);else{t.walk&&(ce+=t.len),oe.push(e);for(let n of[t.a,t.b])(se.get(n)||se.set(n,[]).get(n)).push(e)}}}let le=new Map;for(let e of r){let t=g([e.x,e.z],3);t<0||!se.has(t)||(le.delete(t),e.ban.length&&le.set(t,new Set(e.ban.map(e=>e[0]+`>`+e[1]))))}for(let[e,t]of le){let n=se.get(e).map(e=>D[e]),r=0,i=0;for(let a of n)if(xu(a,a.b===e))for(let o of n){if(a===o||!xu(o,o.a===e))continue;let n=t.has(_u(a,e)+`>`+vu(o,e));n&&ae.bans.push([e,yu(a,e),bu(o,e)]),wu(Cu(a,o,e))===`Right`&&(r++,n||i++)}r&&!i&&n.length>2&&ae.boost.push(e)}let ue=F.filter(e=>!te.has(e.n));for(let e of ue)ce+=Fl(e.line);return{E:D,act:oe,ripped:L,paths:ue,pos:d,legs:se,bans:le,mods:ae,walkKm:ce/1e3,extra:s,onode:c,near:ie,hot:I}}var X=e=>new fn(e),Nu=`#f3f0e6`,Pu=`#e7e4da`,Fu=`#77767a`,Iu={value:0},Lu=`float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`;function Ru(){let e=new na({vertexColors:!0});return e.onBeforeCompile=e=>{e.uniforms.uNight=Iu,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 ex;varying vec4 vEx;varying float vUp;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vEx=ex;vUp=normal.y;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\nvarying vec4 vEx;varying float vUp;uniform float uNight;${Lu}`).replace(`#include <color_fragment>`,`#include <color_fragment>
      float glow=0.;
      if(abs(vUp)<.5&&vEx.y>=0.){float k=vEx.z;float seed=vEx.w;bool glass=k>1.5&&k<2.5;
        vec2 cell=glass?vec2(2.4,3.4):vec2(3.1+seed*1.2,3.3);vec2 q=vEx.xy/cell;vec2 f=fract(q),id=floor(q);
        vec2 lo=glass?vec2(.07,.2):vec2(.28,.32),hi=glass?vec2(.93,.92):vec2(.72,.78);vec2 aa=fwidth(q)*.7+.001;
        float w=smoothstep(lo.x-aa.x,lo.x+aa.x,f.x)*(1.-smoothstep(hi.x-aa.x,hi.x+aa.x,f.x))*smoothstep(lo.y-aa.y,lo.y+aa.y,f.y)*(1.-smoothstep(hi.y-aa.y,hi.y+aa.y,f.y));
        float far=clamp(max(aa.x,aa.y)*2.2-.35,0.,1.);float avg=(hi.x-lo.x)*(hi.y-lo.y);w=mix(w,avg,far);if(k>3.5&&k<7.5)w*=.35;if(k>6.5&&k<8.5)w=0.;
        vec3 win=mix(glass?vec3(.36,.56,.68):vec3(.46,.62,.72),vec3(.72,.82,.88),h21(id+seed*17.)*.6);vec2 lo2=lo-vec2(.05,.04),hi2=hi+vec2(.05,.04);float fr=smoothstep(lo2.x-aa.x,lo2.x+aa.x,f.x)*(1.-smoothstep(hi2.x-aa.x,hi2.x+aa.x,f.x))*smoothstep(lo2.y-aa.y,lo2.y+aa.y,f.y)*(1.-smoothstep(hi2.y-aa.y,hi2.y+aa.y,f.y));if(k>3.5)fr=0.;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.09,.1),clamp(fr-w,0.,1.)*.62*(1.-far));diffuseColor.rgb=mix(diffuseColor.rgb,win,w*mix(.9,.55,far));
        float slab=1.-smoothstep(.0,.07+aa.y,f.y);diffuseColor.rgb*=1.-slab*.14*(1.-far);
        float on=step(glass?.45:.55,h21(id+seed*91.7));on=mix(on,.45,far);glow=w*on*uNight;}`).replace(`#include <opaque_fragment>`,`outgoingLight+=glow*mix(vec3(1.,.72,.36),vec3(.95,.92,.8),step(.6,vEx.w))*1.05;
#include <opaque_fragment>`)},Sl(e)}function zu(){let e=new na({vertexColors:!0});return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 ex;varying vec4 vEx;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vEx=ex;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vEx;`).replace(`#include <color_fragment>`,`#include <color_fragment>
      if(vEx.z>1.5){float lw=3.2;float a=fwidth(vEx.x)+.02;float fade=1.-smoothstep(.35,1.1,a);float u=vEx.x/lw+vEx.z*.5;float d=abs(fract(u+.5)-.5)*lw;float edge=step(.4,u)*step(u,vEx.z-.4);
        float dash=step(.45,fract(vEx.y/9.));float mid=vEx.w<.5?1.-smoothstep(.12,.12+a,abs(abs(vEx.x)-.18)):0.;float ln=(1.-smoothstep(.09,.09+a,d))*dash*edge*(vEx.w<.5?step(1.,abs(vEx.x)):1.);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.91,.85),max(ln*.8,mid*.9)*fade);}`)},Sl(e)}var Bu={0:[`#ffffff`,`#fdfcf8`,`#faf6ec`,`#f7f7f4`,`#fbf3e6`],1:[`#ffffff`,`#faf8f2`,`#f6f4ee`,`#f9f2e6`],2:[`#f3f6f7`,`#fbfbf9`,`#eef2f3`,`#f5f3ee`],3:[`#fbf4e2`,`#f7e6d4`,`#faf3e6`],4:[`#fbeccb`,`#f8dfb8`],5:[`#ffffff`,`#faf5e8`],6:[`#fbfdf8`,`#eaf4ea`],7:[`#ecebe6`,`#e2e6e7`],8:[`#efede7`,`#e8e5dd`],9:[`#f4f0f7`,`#ece6f2`]},Vu=[`#f7f6f2`,`#f1f0eb`,`#ffffff`,`#ebe9e3`,`#f4f1ea`,`#e9e9e7`],Hu=[`#e6a888`,`#dd9a78`,`#ecb898`],Uu={grass:[`#d3e2ae`,.02],park:[`#bfd898`,.03],wood:[`#adcb86`,.04],sand:[`#f2e6c8`,.05],stadium:[`#ebe6da`,.05],pitch:[`#c9e09c`,.06],water:[`#a5d0e4`,.07],airfield:[`#dbe6bb`,.01],apron:[`#cfccc3`,.05],runway:[`#8d8c90`,.07]},Wu=[`grass`,`park`,`wood`];function Gu(e,t,n){let r=X(`#8d8c90`),i=X(`#aeaba6`),a=X(`#fbfaf5`),o=X(`#dcae3a`);for(let[r,a,s]of[[.06,0,i],[.065,1,o]])for(let[i,o,,c]of t)if(i)for(let t of Pl(Tl(c),n))Fl(t)>=1&&e.ribbon(t,a||o/10,r,s);for(let[i,o,,s]of t){if(i)continue;let t=o/10,c=Tl(s);for(let i of Pl(c,n)){let n=Fl(i),o=(t,n,r,o=0)=>e.ribbon(fu(i,t,n),r,.08,a,o);if(n<1||(e.ribbon(i,t,.07,r),n<300))continue;let s=Math.max(2,Math.floor((t/2-3)/3.6));for(let e of[-1,1]){o(0,n,.9,e*(t/2-1));for(let t=0;t<s;t++)for(let r of[6,n-36])o(r,r+30,1.8,e*(2.7+t*3.6));for(let t of[300,n-345])n>1200&&o(t,t+45,6,e*9)}for(let e=60;e+90<n;e+=50)o(e,e+30,.9)}}}var Ku=[`House or shop`,`Apartments`,`Offices or shops`,`Public building`,`Temple`,`Church`,`Mosque`,`Shed`,`Building site`,`Metro station`],qu={"Vidhana Soudha":{wall:`#f0e2c2`,roof:`#e8d9b8`},"Vikasa Soudha":{wall:`#efe3c8`,roof:`#e6dabd`},"Karnataka High Court":{wall:`#dd8a72`,roof:`#d07b62`},"State Central Library":{wall:`#dd8a72`,roof:`#c98470`},"UB Tower":{wall:`#bcd6e2`,roof:`#d6e2e6`}},Ju=500,Yu=new J().makeScale(0,0,0),Xu=60,Zu=async e=>{let t=await fetch(`./map/${e}.json`);if(!t.ok)throw Error(`tile `+t.status);return t.json()};async function Qu(e,t){return Zu(`t/${e}_${t}`)}var $u=class{base;net;small;get;scene=new mn;chunks=[];ids=new Map;gone=new Set;bounds;b;grid=new Map;facade=Ru();road=zu();plain=Sl(new na({vertexColors:!0}));treeProto=[];clears=[];lampMat;backdrop;green=0;land=0;tiles;pins=new Set;reach=1300;busy=0;frame=0;eye={x:0,z:0};hutG=new ni(3.2,2.5,3).translate(0,1.25,0);tankG=new ri(.95,1.05,1.9,8).translate(0,.95,0);hutM=Sl(new na({color:`#f8f7f3`}),.5);tankM=Sl(new na({color:`#5a5b60`}),.5);lampG=new Wi(34,34).rotateX(-Math.PI/2);ontile=()=>{};offtile=()=>{};constructor(e,t,n=!1,r=Qu){this.base=e,this.net=t,this.small=n,this.get=r,this.bounds=this.b=e.bounds.map(e=>e/10);let i=e.size/10;this.tiles=e.tiles.map(([e,t,,,n,r])=>({i:e,j:t,state:0,box:[this.b[0]+e*i,this.b[1]+t*i,this.b[0]+(e+1)*i,this.b[1]+(t+1)*i],tries:0,wait:0,first:Rl+n,many:r,cs:[],d:null})),this.ground(),this.lampPaint(),this.protoTrees(),this.stadiums()}dist(e,t,n){return Math.hypot(Math.max(e[0]-t,0,t-e[2]),Math.max(e[1]-n,0,n-e[3]))}async load(e){e.state=1,this.busy++;try{this.add(e,await this.get(e.i,e.j)),e.state=2,this.trim()}catch{e.state=0,e.tries++,e.wait=Date.now()+Math.min(60,2**e.tries)*1e3}finally{this.busy--}}pump(){let e=this.small?3:5;for(;this.busy<e;){let e=null,t=1e9;for(let n of this.tiles){if(n.state||n.wait>Date.now())continue;let r=this.dist(n.box,this.eye.x,this.eye.z);r>this.reach&&!this.pins.has(n)||r<t&&(t=r,e=n)}if(!e)return;this.load(e)}}async fetch(e){for(let t=0;t<4&&e.some(e=>e.state!==2);t++)for(await Promise.all(e.filter(e=>!e.state).map(e=>this.load(e)));e.some(e=>e.state===1);)await new Promise(e=>setTimeout(e,40));return e.every(e=>e.state===2)}need(e,t,n){return this.needTiles(this.tiles.filter(r=>this.dist(r.box,e,t)<=n))}needTiles(e){return this.hold=new Set(e),this.fetch([...this.hold])}hold=new Set;needPins(){return this.fetch([...this.pins])}tilesFor(e,t=[],n){let r=new Set,i=this.base.size/10,a=new Map(this.tiles.map(e=>[e.i+`_`+e.j,e]));for(let t of e){let e=a.get(Math.floor((t[0]-this.b[0])/i)+`_`+Math.floor((t[1]-this.b[1])/i));e&&r.add(e)}for(let e of t){let t=this.tiles.find(t=>e>=t.first&&e<t.first+t.many);t&&r.add(t)}if(n)for(let e of this.tiles)e.box[0]<n[2]&&e.box[2]>n[0]&&e.box[1]<n[3]&&e.box[3]>n[1]&&r.add(e);return r}tileOf(e){return this.tiles.find(t=>t.cs.includes(e))}trim(){let e=this.tiles.filter(e=>e.state===2),t=this.small?9:34;if(e.length<=t)return;let n=e.filter(e=>!this.pins.has(e)&&!this.hold.has(e)).map(e=>({t:e,d:this.dist(e.box,this.eye.x,this.eye.z)})).filter(e=>e.d>this.reach+150).sort((e,t)=>t.d-e.d);for(let{t:r}of n.slice(0,e.length-t))this.unload(r)}unload(e){for(let t of e.cs){t.full&&this.drop(t),t.far&&=(this.scene.remove(t.far),t.far.geometry.dispose(),null);for(let e of t.raw)this.ids.delete(e[0]);if(t.bl)for(let e of t.bl)this.cells(e.ring,t=>{let n=this.grid.get(t);if(!n)return;let r=n.indexOf(e);r>=0&&n.splice(r,1),n.length||this.grid.delete(t)})}let t=new Set(e.cs);this.chunks=this.chunks.filter(e=>!t.has(e)),this.offtile(e.d),e.cs=[],e.d=null,e.small=void 0,e.state=0,this.masked()}cells(e,t){let n=1e9,r=1e9,i=-1e9,a=-1e9;for(let t of e)n=Math.min(n,t[0]),i=Math.max(i,t[0]),r=Math.min(r,t[1]),a=Math.max(a,t[1]);for(let e=Math.floor(n/Xu);e<=Math.floor(i/Xu);e++)for(let n=Math.floor(r/Xu);n<=Math.floor(a/Xu);n++)t(e+`,`+n)}streetsNear(e,t,n,r){let i=n=>this.tiles.filter(r=>r.state===2&&r.many&&(this.pins.has(r)||this.dist(r.box,e,t)<n));return r&&i(n).every(e=>r.has(e))?null:new Set(i(n+900))}smalls(e){return e.small||(e.small=new Map,(e.d?.s||[]).forEach((t,n)=>{let r=[],i=e.box[0]*10,a=e.box[1]*10;for(let e=0;e<t[8].length;e+=2)r.push([(i+=t[8][e])/10,(a+=t[8][e+1])/10]);e.small.set(e.first+n,gu.small(t,r))})),e.small}add(e,t){let n=e.box[0]*10,r=e.box[1]*10,i=e=>{let t=Array(e.length),i=n,a=r;for(let n=0;n<e.length;n+=2)t[n]=i+=e[n],t[n+1]=a+=e[n+1];return t},a=Math.round((e.box[2]-e.box[0])/Ju),o=[];for(let t=0;t<a;t++)for(let n=0;n<a;n++){let r=e.box[0]+n*Ju,i=e.box[1]+t*Ju;o.push({x:r+Ju/2,z:i+Ju/2,box:[r,i,r+Ju,i+Ju],raw:[],roads:[],trees:[],bl:null,full:null,mesh:null,index:new Uint32Array,tr:[],far:null,farIx:new Uint32Array,farR:[],want:!1,d:0})}let s=(t,n)=>o[Math.max(0,Math.min(a-1,Math.floor((n/10-e.box[1])/Ju)))*a+Math.max(0,Math.min(a-1,Math.floor((t/10-e.box[0])/Ju)))];for(let[e,n,r,a,o,c,l,u]of t.b){let t=i(l),d=0,f=0;for(let e=0;e<t.length;e+=2)d+=t[e],f+=t[e+1];let p=s(d/t.length*2,f/t.length*2);this.ids.set(e,[p,p.raw.length]),p.raw.push([e,n,r,a,o,c,t,(u||[]).map(i)])}for(let[e,n,r,a,o]of t.r){let t=i(o),c=(t.length>>2)*2;s(t[c],t[c+1]).roads.push([e,n,r,a,t])}for(let e=0;e<t.t.length;e+=4){let i=t.t[e]+n,a=t.t[e+1]+r;s(i,a).trees.push(i,a,t.t[e+2],t.t[e+3])}e.cs=o,e.d=t,this.chunks.push(...o),this.ontile(t)}stream(e,t,n,r,i=5){this.eye.x=e,this.eye.z=t;let a=n<(this.small?1500:3e3),o=Math.hypot(r/2,n/1.19)+60,s=!1;if(this.reach=n>9e3?200:Math.min(o+300,this.small?2300:5200),this.frame++%6==0){this.pump();for(let n of this.chunks)n.d=this.dist(n.box,e,t),n.want=a&&n.d<o;this.chunks.sort((e,t)=>e.d-t.d)}let c=performance.now(),l=()=>performance.now()-c<i;for(let e of this.chunks){if(!l())break;e.want&&!e.full&&(this.build(e),s=!0)}for(let e of this.chunks){if(!l())break;e.far||(this.block(e),s=!0)}s&&this.masked();let u=0,d=this.small?26:130;for(let e of this.chunks)if(e.full&&(e.full.visible!==e.want&&(e.full.visible=e.want,s=!0),++u>d&&!e.want&&(this.drop(e),s=!0)),e.far){let t=!(e.full&&e.want);e.far.visible!==t&&(e.far.visible=t,s=!0)}return s}settle(e,t,n,r){this.frame=0,this.stream(e,t,n,r,1e5)}drop(e){let t=new Set([this.hutG,this.tankG,this.lampG,...this.treeProto]);if(e.full.traverse(e=>{let n=e;n.isMesh&&(n.isInstancedMesh&&n.dispose(),t.has(n.geometry)||n.geometry.dispose())}),this.scene.remove(e.full),e.full=e.mesh=null,e.tr=[],e.bl)for(let t of e.bl)t.deco=[],t.extra=void 0,t.len=0}mask;cols=0;masked(){if(!this.mask)return;let e=this.mask.image.data,t=e.slice(),n=this.base.size/10/this.per;e.fill(0);for(let t of this.chunks)(t.far||t.full)&&(e[Math.floor(((t.box[1]+t.box[3])/2-this.b[1])/n)*this.cols+Math.floor(((t.box[0]+t.box[2])/2-this.b[0])/n)]=255);e.some((e,n)=>e!==t[n])&&(this.mask.needsUpdate=!0)}per=4;async overview(e){let t=await fetch(e);if(!t.ok)return;let n=await t.blob(),r=this.small?1536:3072,i=new Tt(await createImageBitmap(n,{imageOrientation:`none`,...this.small?{resizeWidth:r,resizeQuality:`high`}:{}}));i.flipY=!1,i.generateMipmaps=!0,i.minFilter=c,i.anisotropy=4,i.needsUpdate=!0;let a=this.b,o=this.base.size/10;this.cols=(Math.max(...this.tiles.map(e=>e.i))+1)*this.per;let s=(Math.max(...this.tiles.map(e=>e.j))+1)*this.per;this.mask=new Fr(new Uint8Array(this.cols*s),this.cols,s,D),this.mask.needsUpdate=!0;let l=new na({color:`#ffffff`}),u={over:{value:i},done:{value:this.mask},sz:{value:new Et((a[2]-a[0])/(this.cols*o/this.per),(a[3]-a[1])/(s*o/this.per),0,0)},uNight:Iu};l.onBeforeCompile=e=>{Object.assign(e.uniforms,u),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vO;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vO=uv;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vO;uniform sampler2D over,done;uniform vec4 sz;uniform float uNight;`).replace(`#include <color_fragment>`,`#include <color_fragment>
      if(texture2D(done,vO*sz.xy).r>.5)discard;vec3 o=texture2D(over,vO).rgb;float a=0.;vec3 c=vec3(0.);
      c=vec3(.60,.575,.54);a=o.r*.62;c=mix(c,vec3(.80,.785,.76),o.b*.8);a=max(a,o.b*.75);c=mix(c,vec3(.40,.395,.41),smoothstep(.1,.7,o.g));a=max(a,smoothstep(.02,.6,o.g)*.92);
      diffuseColor=vec4(c,a);`).replace(`#include <opaque_fragment>`,`outgoingLight+=uNight*vec3(1.,.72,.36)*(o.g*.035);
#include <opaque_fragment>`)},Cl(l),l.depthWrite=!1;let d=new Wi(a[2]-a[0],a[3]-a[1]).rotateX(-Math.PI/2),f=d.getAttribute(`uv`);for(let e=0;e<f.count;e++)f.setY(e,1-f.getY(e));let p=new Mr(d,l);p.position.set((a[0]+a[2])/2,.085,(a[1]+a[3])/2),p.renderOrder=-1,p.receiveShadow=!1,this.scene.add(p),this.masked()}ground(){let e=this.b,t=e[2]-e[0],n=e[3]-e[1],r=new Il,i=(e[0]+e[2])/2,a=(e[1]+e[3])/2,o=X(Nu);r.poly([[e[0],e[1]],[e[2],e[1]],[e[2],e[3]],[e[0],e[3]]],[],0,o),r.box(i,-7,a,t,6.95,n,0,X(`#efe9da`)),r.box(i,-22,a,t,15,n,0,X(`#ddd4c1`)),r.box(i,-30,a,t+24,8,n+24,0,X(`#8d8880`));let s=new Il;for(let[t,n,r]of[...this.base.areas].sort((e,t)=>Uu[e[0]][1]-Uu[t[0]][1])){let[i,a]=Uu[t],o=Nl(Tl(n),e);if(o.length<3)continue;let c=Math.abs(El(o));Wu.includes(t)&&(this.green+=c),s.poly(o,r.map(t=>Nl(Tl(t),e)).filter(e=>e.length>2),a,X(i))}Gu(s,this.base.air||[],e),this.land=t*n,[r,s].forEach((e,t)=>{if(!e.count)return;let n=new Mr(e.geo(),t?Sl(new na({vertexColors:!0,depthTest:!1,depthWrite:!1})):this.plain);n.renderOrder=t-3,n.receiveShadow=!0,this.scene.add(n)}),this.backdrop=new Mr(new Wi(15e4,15e4).rotateX(-Math.PI/2),Sl(new br({color:`#f2c9a4`}),.02)),this.backdrop.position.y=-31,this.scene.add(this.backdrop)}wake(e){return e.bl||(e.bl=e.raw.map(t=>{let[n,r,i,,a,o,s]=t,c=Tl(s);El(c)>0&&c.reverse();let l={raw:t,id:n,ring:c,c:Dl(c),area:Math.abs(El(c)),h:i/10,kind:r,name:o||``,heritage:!!a,chunk:e,start:0,len:0,far:[0,0],deco:[],gone:this.gone.has(n)};return this.cells(c,e=>{(this.grid.get(e)||this.grid.set(e,[]).get(e)).push(l)}),l}),e.farR.forEach((t,n)=>{e.bl[n].far=t})),e.bl}byId={get:e=>{let t=this.ids.get(e);return t&&this.wake(t[0])[t[1]]}};build(e){let t=new an,n=new Il,r=this.wake(e),i=[],a=[],o=[],s=[],c=r.filter(e=>qu[e.name]);for(let e of r){let{raw:t,id:r,ring:l,c:u,area:d,h:f,kind:p}=e,m=t[3]/10,h=Al(jl(r)),g=h(),_=qu[e.name]||qu[c.find(e=>Ol(e.ring,u[0],u[1]))?.name];e.start=n.i.length,e.deco=[];let v=e=>X(e[h()*e.length|0]),y=_?X(_.wall):v(Bu[p]);_||y.offsetHSL(0,(h()-.5)*.06,(h()-.5)*.05);let b=_?X(_.roof):v(Vu),x=t[7].map(Tl).map(e=>El(e)<0?e.reverse():e);for(let e of[l,...x]){let t=0;for(let r=0;r<e.length;r++){let i=e[r],a=e[(r+1)%e.length],o=a[0]-i[0],s=a[1]-i[1],c=Math.hypot(o,s);if(c<.05)continue;let l=-s/c,u=o/c,d=_?3:p,h=[n.v(i[0],m,i[1],l,0,u,y,t,0,d,g),n.v(a[0],m,a[1],l,0,u,y,t+c,0,d,g),n.v(i[0],f,i[1],l,0,u,y,t,f-m,d,g),n.v(a[0],f,a[1],l,0,u,y,t+c,f-m,d,g)];n.i.push(h[0],h[1],h[2],h[1],h[3],h[2]),t+=c}}let S=l.length<=6?Ml(l):null;if(S&&d/S.a>.86&&!_&&(p===0&&f<8.5&&d<320&&h()<.42||p===5))this.hip(n,S,f,v(Hu),p===5?.95:.55);else if(n.poly(l,x,f,b),!_&&p<3&&d>45&&h()<.7){let t=Ml(l),n=(h()-.5)*t.w*.4,r=(h()-.5)*t.d*.3,c=Math.cos(t.ang),u=Math.sin(t.ang),d=t.cx+n*c-r*u,p=t.cz+n*u+r*c;if(Ol(l,d,p)){let n=new J().makeRotationY(-t.ang);a.push(n.clone().setPosition(d,f,p)),s.push(e);let r=d+c*3.1,m=p+u*3.1;Ol(l,r,m)&&(i.push(new J().setPosition(r,f,m)),o.push(e))}}e.len=n.i.length-e.start}n.count&&(e.mesh=new Mr(n.geo(),this.facade),e.mesh.castShadow=e.mesh.receiveShadow=!0,e.mesh.userData.chunk=e,e.index=Uint32Array.from(n.i),t.add(e.mesh));let l=(e,n,r,i)=>{if(!r.length)return;let a=new Wr(e,n,r.length);r.forEach((e,t)=>{a.setMatrixAt(t,e),i[t].deco.push([a,t,e])}),a.castShadow=!0,a.computeBoundingSphere(),t.add(a)};l(this.hutG,this.hutM,a,s),l(this.tankG,this.tankM,i,o);for(let e of r){e.extra=void 0;let n=this.landmark(e);n&&(t.add(n),e.extra=n)}this.streets(e,t),this.plant(e,t);for(let e of r)e.gone&&this.hide(e,!0);e.full=t,this.scene.add(t)}block(e){let t=new Il,n=e.raw.length,r=X(`#a5a4a6`),i=X(`#c9c7c2`),a=[`#a3c879`,`#eebfd0`,`#a9c986`,`#b3cf86`].map(X);e.farR=[];for(let r=0;r<n;r++){let[n,i,a,,,o,s]=e.raw[r],c=t.i.length,l=a/10,u=Tl(s),d=qu[o],f=Al(jl(n));f();let p=l>16,m=p?l:l*.45,h=Bu[i],g=X(d?d.roof:i===4||i===5||i===0&&l<8.5&&f()<.3?i===4?`#f0c078`:Hu[f()*3|0]:h[f()*h.length|0]);if(p){El(u)>0&&u.reverse();let e=X(d?d.wall:h[0]);for(let n=0;n<u.length;n++){let r=u[n],i=u[(n+1)%u.length],a=i[0]-r[0],o=i[1]-r[1],s=Math.hypot(a,o);if(s<2)continue;let c=-o/s,l=a/s,d=[t.v(r[0],0,r[1],c,0,l,e,0,-1),t.v(i[0],0,i[1],c,0,l,e,0,-1),t.v(r[0],m,r[1],c,0,l,e,0,-1),t.v(i[0],m,i[1],c,0,l,e,0,-1)];t.i.push(d[0],d[1],d[2],d[1],d[3],d[2])}}t.poly(u,[],m,g),e.farR.push([c,t.i.length-c])}e.bl?.forEach((t,n)=>{t.far=e.farR[n]});for(let[n,a,,,o]of e.roads)if(n<7)for(let e of Pl(Tl(o),this.b))t.ribbon(e,a/10+(n<5?5:1.5),.2-n*.01,n<5?r:i);for(let n=0;n<e.trees.length;n+=this.small?12:8){let r=e.trees[n]/10,i=e.trees[n+1]/10;t.disc(r,i,6.5*e.trees[n+3]/100,3.4,a[e.trees[n+2]],5)}t.count||t.disc(e.x,e.z,.01,-5,r);let o=new Mr(t.geo(),this.plain);o.receiveShadow=!0,o.visible=!1,e.far=o,e.farIx=Uint32Array.from(t.i),this.scene.add(o);for(let[t,n]of e.raw.entries())this.gone.has(n[0])&&this.hideFar(e,t,!0)}hip(e,t,n,r,i){let a=t.w/2+.5,o=t.d/2+.5,s=t.d*.5*i+.6,c=Math.max(0,a-o),l=Math.cos(t.ang),u=Math.sin(t.ang),d=(e,n,r)=>new K(t.cx+e*l-r*u,n,t.cz+e*u+r*l),f=d(-a,n,-o),p=d(a,n,-o),m=d(a,n,o),h=d(-a,n,o),g=d(-c,n+s,0),_=d(c,n+s,0),v=(t,n,i)=>{let a=n.clone().sub(t).cross(i.clone().sub(t)).normalize();a.y<0&&([n,i]=[i,n],a.negate());for(let o of[t,n,i])e.i.push(e.v(o.x,o.y,o.z,a.x,a.y,a.z,r,0,-1))};v(f,p,_),v(f,_,g),v(h,m,_),v(h,_,g),v(f,h,g),v(p,m,_)}streets(e,t){let n=new Il,r=X(Pu),i=[Fu,Fu,Fu,Fu,`#7d7c80`,`#87868a`,`#959497`,`#cbc7bc`,`#ead9bd`,`#f0e6cc`].map(X),a=[];for(let t of[0,1])for(let[o,s,c,l,u]of e.roads)for(let e of Pl(Tl(u),this.b)){let u=s/10;if(t===0){o<7&&(n.ribbon(e,u+4.4,.09,r),n.disc(e[0][0],e[0][1],u/2+2.2,.088,r),n.disc(e.at(-1)[0],e.at(-1)[1],u/2+2.2,.088,r));continue}let d=.2-o*.01;if(n.ribbon(e,u,d,i[o],0,[o<5?c:0,+!!l]),o<9)for(let t of[e[0],e.at(-1)])n.disc(t[0],t[1],u/2,d+.002,i[o]);if(o>=2&&o<=4){let t=0,n=15;for(let r=1;r<e.length;r++){let i=e[r-1],o=e[r],s=Math.hypot(o[0]-i[0],o[1]-i[1]);for(;n<t+s;){let e=(n-t)/s;a.push(new J().setPosition(i[0]+(o[0]-i[0])*e,.5,i[1]+(o[1]-i[1])*e)),n+=34}t+=s}}}if(n.count){let e=new Mr(n.geo(),this.road);e.receiveShadow=!0,t.add(e)}if(a.length){let e=new Wr(this.lampG,this.lampMat,a.length);a.forEach((t,n)=>e.setMatrixAt(n,t)),e.computeBoundingSphere(),t.add(e)}}lampPaint(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,2,32,32,32);n.addColorStop(0,`rgba(255,196,110,.85)`),n.addColorStop(.4,`rgba(255,170,80,.32)`),n.addColorStop(1,`rgba(255,150,60,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),this.lampMat=Cl(new br({map:new Qr(e),depthWrite:!1}),`add`),this.lampMat.visible=!1}protoTrees(){let e=(e,t,n,r,i,a,o)=>e.add(new Ui(1,0),new J().makeRotationY(t+r).scale(new K(i,a,i)).setPosition(t,n,r),X(o)),t=(e,t,n)=>e.add(new ri(n*.7,n,t,4,1,!0),new J().makeTranslation(0,t/2,0),X(`#8a7a6c`)),n=[0,1,2,3].map(()=>new Il),r=(t,n,r,i,a)=>{e(t,0,n,0,r,i,a[0]);for(let o=0;o<4;o++){let s=o*1.7+.4,c=r*.62;e(t,Math.cos(s)*c,n+i*(o%2?.45:-.1),Math.sin(s)*c,r*.56,i*.66,a[1+o%(a.length-1)])}};t(n[0],5,.5),r(n[0],7,5,3.2,[`#8db863`,`#a6cb79`,`#7faa58`,`#b7d68d`]),t(n[1],4.5,.35),r(n[1],6.6,3.2,2.8,[`#eeb4c9`,`#f7cfdc`,`#e6a3bb`]),t(n[2],9,.3);for(let e=0;e<6;e++){let t=e/6*6.283;n[2].add(new ii(.7,4.6,3),new J().makeRotationY(-t).multiply(new J().makeTranslation(1.9,8.8,0)).multiply(new J().makeRotationZ(-1.95)),X(`#93b96c`))}t(n[3],4.4,.4),r(n[3],6,4.2,2.6,[`#9cc270`,`#eda07f`,`#b3d187`,`#f1b293`]),this.treeProto=n.map(e=>e.geo())}plant(e,t){let n=[[],[],[],[]];e.tr=[];for(let t=0;t<e.trees.length;t+=4){let r=e.trees[t]/10,i=e.trees[t+1]/10,a=e.trees[t+3]/100,o={x:r,z:i,m:new J().makeRotationY(r+i).scale(new K(a,a,a)).setPosition(r,0,i),i:0};n[e.trees[t+2]].push(o),e.tr.push(o)}n.forEach((e,n)=>{if(!e.length)return;let r=new Wr(this.treeProto[n],this.plain,e.length);e.forEach((e,t)=>{e.mesh=r,e.i=t,r.setMatrixAt(t,this.clears.some(t=>this.hits(t,e))?Yu:e.m)}),r.castShadow=!0,r.computeBoundingSphere(),t.add(r)})}at(e,t){for(let n=1;n<e.length;n++){let r=e[n-1],i=e[n],a=Math.hypot(i[0]-r[0],i[1]-r[1]);if(t<=a||n===e.length-1){let e=Math.min(1,t/a);return[r[0]+(i[0]-r[0])*e,r[1]+(i[1]-r[1])*e,Math.atan2(i[1]-r[1],i[0]-r[0])]}t-=a}return[e[0][0],e[0][1],0]}landmark(e){if(e.kind<4&&!qu[e.name]||e.kind>6)return null;let t=(e,t,n,r,i,a,o=`#e2d3b3`)=>{e.add(new ri(i*1.02,i*1.1,i*.8,14),new J().makeTranslation(t,n+i*.4,r),X(o)),e.add(new Gi(i,14,7,0,6.2832,0,1.5708),new J().makeTranslation(t,n+i*.8,r),X(a)),e.add(new ii(i*.16,i*.6,5),new J().makeTranslation(t,n+i*2,r),X(`#e8b93c`))};{let n=new Il,r=Ml(e.ring),i=Math.cos(r.ang),a=Math.sin(r.ang),o=(e,t)=>[r.cx+e*i-t*a,r.cz+e*a+t*i],s=Math.min(r.w,r.d);if(e.name===`Vidhana Soudha`||e.name===`Vikasa Soudha`){let s=e.name===`Vidhana Soudha`,c=this.net.edges.filter(e=>/Ambedkar Veedhi/.test(e[8])).flatMap(e=>Tl(e[9])),l=1;if(c.length){let e=c.reduce((e,t)=>Math.hypot(t[0]-r.cx,t[1]-r.cz)<Math.hypot(e[0]-r.cx,e[1]-r.cz)?t:e);l=-(e[0]-r.cx)*a+(e[1]-r.cz)*i>0?1:-1}let u=r.d/2*l,[d,f]=o(0,u*.55);n.box(d,e.h,f,34,7,26,r.ang,X(`#e6d8ba`)),t(n,d,e.h+7,f,s?10:7,`#e9dcc0`);for(let i of[-1,1])for(let a of[-.86,.86]){let[s,c]=o(i*r.w*.46,a*r.d*.42);Ol(e.ring,s,c)&&t(n,s,e.h,c,4.6,`#e9dcc0`)}let[p,m]=o(0,+u+l*6);for(let e=0;e<12;e++){let[t,r]=o(-24+e*4.36,u+l*11);n.add(new ri(.8,.9,19,6),new J().makeTranslation(t,14,r),X(`#efe4cb`))}n.box(p,23,m,54,3,14,r.ang,X(`#e6d8ba`));for(let e=0;e<6;e++){let[t,i]=o(0,u+l*(14+e*3));n.box(t,0,i,58,4.5-e*.75,3.1,r.ang,X(e%2?`#d9c8a5`:`#e0d1b1`))}}else if(e.name===`Karnataka High Court`)for(let t of[-.42,0,.42]){let[i,a]=o(t*r.w,0);Ol(e.ring,i,a)&&(n.box(i,e.h,a,15,4,15,r.ang,X(`#f3e9dc`)),n.add(new ii(12,7,4),new J().makeRotationY(-r.ang+.7854).setPosition(i,e.h+7.5,a),X(`#c9735b`)))}else if(e.kind===4){let t=Math.min(9,Math.max(3.5,s*.5)),i=[`#f2b84b`,`#e2725b`,`#5fb0a5`,`#f3d9a0`,`#d95f7a`,`#7fb7d6`],a=e.h,o=Al(jl(e.id));for(let e=0;e<5;e++){let s=1-e*.16;n.box(r.cx,a,r.cz,t*s,t*.34,t*.72*s,r.ang,X(i[o()*6|0])),a+=t*.34}n.add(new ri(t*.12,t*.12,t*.34,6),new J().makeRotationY(-r.ang).multiply(new J().makeRotationZ(1.5708)).setPosition(r.cx,a+t*.08,r.cz),X(`#e8b93c`))}else if(e.kind===5&&s>7){let[t,i]=o(r.w*.42,0),a=Math.min(6,s*.36);n.box(t,0,i,a,e.h+a*1.9,a,r.ang,X(`#f8f3e8`)),n.add(new ii(a*.72,a*1.8,4),new J().makeRotationY(-r.ang+.7854).setPosition(t,e.h+a*2.8,i),X(`#dd9a78`))}else if(e.kind===6&&s>7){t(n,r.cx,e.h,r.cz,Math.min(6,s*.26),`#8fc4a5`,`#f4f5ec`);for(let t of[-1,1]){let[i,a]=o(t*r.w*.42,r.d*.4);n.add(new ri(.8,1,e.h+9,7),new J().makeTranslation(i,(e.h+9)/2,a),X(`#f7f6ee`)),n.add(new ii(1.3,3,7),new J().makeTranslation(i,e.h+10.5,a),X(`#8fc4a5`))}}if(!n.count)return null;let c=new Mr(n.geo(),this.facade);return c.castShadow=c.receiveShadow=!0,c}}stadiums(){let e=new Il;for(let[t,n,,r]of this.base.areas){if(t!==`stadium`)continue;let i=Tl(n);if(Math.abs(El(i))<7e3||!/Chinnaswamy|Football/.test(String(r)))continue;let a=Dl(i),o=Ml(i),s=Math.cos(o.ang),c=Math.sin(o.ang);if(a[0]<this.b[0]+80||a[0]>this.b[2]-80||a[1]<this.b[1]+80||a[1]>this.b[3]-80)continue;let l=(e,t)=>{let n=Math.cos(e)*o.w/2*t,r=Math.sin(e)*o.d/2*t;return[o.cx+n*s-r*c,o.cz+n*c+r*s]},u=[`#f2c230`,`#d3372f`,`#f7efe0`,`#3f86b5`].map(X),d=(t,n,r,i,a,o,s,c,l)=>{let u=new cr;u.setAttribute(`position`,new Xn([t[0],n,t[1],a[0],o,a[1],r[0],i,r[1],r[0],i,r[1],a[0],o,a[1],s[0],c,s[1]],3)),e.add(u,new J,l)};for(let e=0;e<48;e++){let t=e/48*6.2832,n=(e+1)/48*6.2832;d(l(t,.66),2,l(n,.66),2,l(t,.95),15,l(n,.95),15,u[(e/3|0)%4]),d(l(n,.97),0,l(t,.97),0,l(n,.95),15,l(t,.95),15,X(`#e8dcc7`))}e.poly(Array.from({length:40},(e,t)=>l(t/40*6.2832,.66)),[],.35,X(`#b9d98a`)),e.box(o.cx,.3,o.cz,22,.15,3.4,o.ang,X(`#dcc58d`));for(let t of[.75,2.4,3.9,5.5]){let[n,r]=l(t,1.02);e.box(n,0,r,1.2,42,1.2,o.ang,X(`#d9d9d6`)),e.box(n,40,r,9,5,1.4,o.ang+t,X(`#fff7dc`))}}if(e.count){let t=new Mr(e.geo(),Sl(new na({vertexColors:!0,side:2})));t.castShadow=t.receiveShadow=!0,this.scene.add(t)}}hideFar(e,t,n){let r=e.far?.geometry.index,i=e.farR[t];if(r&&i){for(let t=i[0];t<i[0]+i[1];t++)r.setX(t,n?0:e.farIx[t]);r.needsUpdate=!0}}hide(e,t){let n=e.chunk;if(n.mesh){let r=n.mesh.geometry.index;for(let i=e.start;i<e.start+e.len;i++)r.setX(i,t?0:n.index[i]);r.needsUpdate=!0}for(let[n,r,i]of e.deco)n.setMatrixAt(r,t?Yu:i),n.instanceMatrix.needsUpdate=!0;e.extra&&(e.extra.visible=!t)}setGone(e){for(let t of new Set([...this.gone,...e])){let n=e.has(t),r=this.ids.get(t);if(!r||n===this.gone.has(t))continue;let i=this.wake(r[0])[r[1]];i.gone=n,this.hide(i,n),this.hideFar(r[0],r[1],n)}this.gone=new Set(e)}pick(e){let t=e.intersectObjects(this.chunks.filter(e=>e.mesh&&e.full.visible).map(e=>e.mesh),!1)[0];if(!t)return null;let n=t.object.userData.chunk.bl,r=t.faceIndex*3,i=0,a=n.length-1;for(;i<a;){let e=i+a+1>>1;n[e].start<=r?i=e:a=e-1}return n[i]}within(e,t,n,r){return this.chunks.filter(i=>i.box[2]>e-200&&i.box[0]<n+200&&i.box[3]>t-200&&i.box[1]<r+200).flatMap(e=>this.wake(e)).filter(i=>i.c[0]>e&&i.c[0]<n&&i.c[1]>t&&i.c[1]<r)}near(e,t,n){for(let r of this.chunks)!r.bl&&this.dist(r.box,e,t)<n+120&&this.wake(r);let r=new Set;for(let i=Math.floor((e-n)/Xu);i<=Math.floor((e+n)/Xu);i++)for(let e=Math.floor((t-n)/Xu);e<=Math.floor((t+n)/Xu);e++)for(let t of this.grid.get(i+`,`+e)||[])t.gone||r.add(t);return[...r]}host(e){return this.near(e.c[0],e.c[1],1).find(t=>t!==e&&!!t.name&&t.area>e.area&&(!e.name||e.name===t.name)&&Ol(t.ring,e.c[0],e.c[1]))}touching(e,t,n=0){let r=new Set;for(let i=1;i<e.length;i++){let a=e[i-1],o=e[i],s=Math.hypot(o[0]-a[0],o[1]-a[1]);for(let e=0;e<=s;e+=6){let i=a[0]+(o[0]-a[0])*e/(s||1),c=a[1]+(o[1]-a[1])*e/(s||1);for(let e of this.near(i,c,t+5))!r.has(e)&&(e.h>n||e.kind>3&&e.kind<7)&&(Ol(e.ring,i,c)||e.ring.some((n,r)=>kl(i,c,n,e.ring[(r+1)%e.ring.length])<t))&&r.add(e)}}return[...r]}hits(e,t){return t.x>e.box[0]&&t.x<e.box[2]&&t.z>e.box[1]&&t.z<e.box[3]&&e.test(t.x,t.z)}clearTrees(e,t){let n={test:e,box:t};this.clears.push(n);for(let e of this.chunks)if(!(!e.tr.length||e.box[0]>t[2]||e.box[2]<t[0]||e.box[1]>t[3]||e.box[3]<t[1]))for(let t of e.tr)this.hits(n,t)&&(t.mesh.setMatrixAt(t.i,Yu),t.mesh.instanceMatrix.needsUpdate=!0)}restoreTrees(){for(let e of this.clears)for(let t of this.chunks)if(!(!t.tr.length||t.box[0]>e.box[2]||t.box[2]<e.box[0]||t.box[1]>e.box[3]||t.box[3]<e.box[1]))for(let n of t.tr)this.hits(e,n)&&(n.mesh.setMatrixAt(n.i,n.m),n.mesh.instanceMatrix.needsUpdate=!0);this.clears=[]}},ed=e=>{let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return new Uint16Array(n.buffer)},td=class{net;cal;seed;ref=[];cur=[];arcs;arcs0;mods=zl();weekend=!1;hour=9;pending=0;dirty=!1;job=0;ws=[];wait=new Map;id=0;going=new Set;plan=null;stale=new Set;onchange=()=>{};m0;lost=0;before=[];R0;v;v0;live=null;lr=null;ls=null;constructor(e,t){this.net=e,this.cal=t,this.seed=ed(t.seed);let n=ed(t.ref);this.m0=e.edges.length*2;let r=(e.main??e.edges.length)*2;this.arcs0=ql(e,this.mods,t.speedFactor);let i=this.R0=Xl(e,this.arcs0);if(t.runs!==i.m)throw Error(`traffic does not fit this map`);for(let a=0;a<16;a++)this.cur.push(this.ref[a]=eu(e,a,t.trips,Zl(i,n.subarray(a*i.m,a*i.m+i.m),r)));this.before=this.ref,this.arcs=this.arcs0;let a={nodes:e.nodes,zones:e.zones,main:e.main,edges:e.edges.map(e=>[e[0],e[1],e[2],e[3],e[4],e[5],e[6],e[7],``,[]])};this.v=new Float32Array(this.m0),this.v0=new Float32Array(this.m0);for(let e=0;e<Math.max(2,Math.min(globalThis.innerWidth<600||globalThis.innerHeight<600?3:6,(navigator.hardwareConcurrency||4)-3));e++){let e=new Worker(new URL(new URL(`worker-O0L-9VsR.js`,import.meta.url).href,``+import.meta.url),{type:`module`});e.postMessage({net:a,sf:t.speedFactor}),e.onmessage=e=>{let t=this.wait.get(e.data.id);this.wait.delete(e.data.id),t?.(e.data)},this.ws.push(e)}this.sample()}slots(){let e=Bl.findIndex(e=>e>this.hour);e<0&&(e=0);let t=(e+7)%8,n=Bl[t],r=(Bl[e]-n+24)%24,i=(this.hour-n+24)%24/r,a=this.weekend?8:0;return[t+a,e+a,i]}sample(){let[e,t,n]=this.slots(),r=(r,i)=>{let a=new Float32Array(i),o=r[e],s=r[t];for(let e=0;e<i;e++)a[e]=(o[e]||0)*(1-n)+(s[e]||0)*n;return a};this.v=r(this.cur,this.arcs.m),this.v0=r(this.before,this.arcs.m);for(let e=0;e<this.arcs.m;e++)this.arcs.on[e]||(this.v[e]=0)}setHour(e){this.hour=(e%24+24)%24,this.sample(),this.stale.size&&(this.pending=this.todo().length,this.work())}fit(e,t){let n=this.before[t].slice(),r=this.m0+(this.mods.front??0)*2;return n.set(e.subarray(0,r)),n}start(){return this.ref.map((e,t)=>tu(this.arcs,this.mods,this.net.edges.length,e,Ql(this.cal.trips,t)))}swap(e){let t=this.before,n=this.cur;this.mods=e,this.arcs=ql(this.net,e,this.cal.speedFactor),this.before=this.start(),this.cur=n.map((e,n)=>e===t[n]?this.before[n]:this.fit(e,n)),this.setLive(this.live),this.sample()}update(e,t){this.mods=e,this.job++;for(let e of this.wait.values())e(null);if(this.wait.clear(),this.going.clear(),this.arcs=ql(this.net,e,this.cal.speedFactor),this.dirty=!!(e.closed.length||e.front||Object.keys(e.dir).length||Object.keys(e.lanes).length||e.bans.length||Object.keys(t).length),this.lost=0,this.before=this.start(),this.setLive(this.live),this.stale.clear(),this.cur=this.before.slice(),this.dirty)for(let e=0;e<16;e++)this.stale.add(e);if(this.pending=this.todo().length,this.sample(),this.onchange(),!this.dirty)return;let n=0,r=0,i=this.net.zones.map((e,i)=>{let a=t[i];n+=e[2]+e[3];let o=Math.max(0,e[2]+(a?.[0]??0)),s=Math.max(0,e[3]+(a?.[1]??0));return r+=o+s,[e[0],e[1],o,s,e[4]]}),a=this.arcs;this.plan={A:a,R:Xl({...this.net,zones:i},a),grow:r/n};for(let t of this.ws)t.postMessage({job:this.job,mods:e,zones:i});this.work()}todo(){let[e,t]=this.slots(),n=this.weekend?8:0;return[...this.stale].filter(e=>e>=n&&e<n+8).sort((n,r)=>(n===e||n===t?0:1)-(r===e||r===t?0:1))}work(){for(let e of this.todo()){if(this.going.size>1)return;this.going.has(e)||(this.going.add(e),this.solve(e))}}async solve(e){let t=this.job,{A:n,R:r,grow:i}=this.plan,a=tu(n,this.mods,this.net.edges.length,this.ref[e],Ql(this.cal.trips,e)),o=nu(r,n,this.warm(e,n)),s=this.cal.trips[e]*i,c=this.net.zones.length,l=this.ws.length;for(let i=0;i<24;i++){let u=await Promise.all(this.ws.map((n,r)=>new Promise(i=>{let a=++this.id;this.wait.set(a,i),n.postMessage({id:a,job:t,k:e,v:o,trips:s,from:Math.floor(c*r/l),to:Math.floor(c*(r+1)/l)})})));if(t!==this.job)return;let d=new Float64Array(r.m),f=0;for(let e of u){f+=e.lost;for(let t=0;t<d.length;t++)d[t]+=e.y[t]}ru(o,d,i,4);let p=i===23;(p||i%6==3&&this.slots().includes(e))&&(this.cur[e]=this.fit(iu(n,r,o,a,s,f).v,e),this.lost=f/s,p&&(this.stale.delete(e),this.going.delete(e),this.pending=this.todo().length),this.sample(),this.onchange())}this.work()}warm(e,t){let n=(this.net.main??this.net.edges.length)*2,r=this.R0;return tu(t,this.mods,this.net.edges.length,eu(this.net,e,this.cal.trips,Zl(r,this.seed.subarray(e*r.m,e*r.m+r.m),n)),Ql(this.cal.trips,e))}ready(){let[e,t]=this.slots();return!this.stale.has(e)&&!this.stale.has(t)}refDay(e){return this.before[e]}dayReady(){let e=this.weekend?8:0;for(let t=e;t<e+8;t++)if(this.stale.has(t))return!1;return!0}model(e,t){let n=t?this.v:this.v0,r=t||e>=this.m0?this.arcs:this.arcs0;return r.t0[e]/Yl(r,e,n[e])}setLive(e){this.live=e;let t=this.net.edges.length;this.lr=e&&tu(this.arcs,this.mods,t,e.r),this.ls=e&&tu(this.arcs,this.mods,t,e.s)}seen(e){return!!this.lr&&this.lr[e]>0}ratio(e,t=!0){let n=this.model(e,t),r=this.lr?this.lr[e]:0;return r>0?!t||!this.dirty?r:Math.max(.04,Math.min(1,r*n/this.model(e,!1))):n}free(e,t=!0){let n=this.ls?this.ls[e]:0,r=t||e>=this.m0?this.arcs:this.arcs0;return n>0&&!this.live.shut[e]?n/this.lr[e]:r.len[e]/1e3/(r.t0[e]/60)}core(e,t){let n=t||(e?this.v:this.v0),r=e?this.arcs:this.arcs0,i=0,a=0,o=0;for(let s=0;s<r.mE;s++){if(!(n[s]>0)||!r.on[s])continue;let c=s>>1;if(c>=this.net.edges.length&&r===this.arcs&&this.mods.added[c-this.net.edges.length]?.out!==void 0||c<this.net.edges.length&&(!this.net.edges[c][6]||c>=(this.net.main??1e9)))continue;let l=r.len[s]/1e3,u=t||this.live?.bus?r.t0[s]/60:l/this.free(s,e);i+=n[s]*l,a+=n[s]*(t?Yl(r,s,n[s])/60:u/this.ratio(s,e)),o+=n[s]*u}return{speed:i/a,lost:a-o}}day(){let e=this.weekend?8:0,t=0,n=0;for(let r=0;r<8;r++){let i=(Bl[(r+1)%8]-Bl[(r+7)%8]+24)%24/2;t+=this.core(!0,this.cur[r+e]).lost*i,n+=this.core(!1,this.ref[r+e]).lost*i}return{now:t,was:n}}},nd=2600,rd=2.2,id=class{w;f;list=[];lanes=new Map;paths=[];meshes=[];beams;cdf=new Float32Array;arcsIn=[];target=0;out=new Map;vis=!0;LEN=[4.6,3.2,11,2.4];constructor(e,t){this.w=e,this.f=t;let n=e=>{let t=new Il;return e(t),t.poly([[-2.6,-1.2],[2.6,-1.2],[2.6,1.2],[-2.6,1.2]],[],.03,X(Fu)),t.geo()},r=X(`#23242a`),i=X(`#ffffff`),a=X(`#a9c6d4`),o=[n(e=>{e.box(0,.35,0,4.4,.9,1.9,0,i),e.box(-.2,1.2,0,2.5,.75,1.65,0,a),e.box(-.2,1.9,0,2.2,.12,1.6,0,i)}),n(e=>{e.box(-.1,.35,0,2.8,.8,1.5,0,X(`#2f7d4a`)),e.box(1.1,.9,0,.6,.7,1.2,0,a),e.box(-.3,1.1,0,2.2,.9,1.55,0,X(`#f7c51e`)),e.box(-.2,1.95,0,2.5,.15,1.6,0,X(`#f2b90f`))}),n(e=>{e.box(0,.45,0,11,2.6,2.5,0,i),e.box(0,1.6,0,11.05,.9,2.55,0,X(`#3a4a58`)),e.box(0,3.05,0,9.5,.25,2,0,X(`#e9eef0`))}),n(e=>{e.box(0,.3,0,1.9,.6,.45,0,r),e.box(-.15,.85,0,.55,.9,.6,0,i),e.box(-.12,1.75,0,.42,.42,.42,0,r)})],s=Sl(new na({vertexColors:!0}));o.forEach((t,n)=>{let r=new Wr(t,s,nd);r.frustumCulled=!1,r.count=0;for(let e=0;e<nd;e++)r.setColorAt(e,i);r.castShadow=n===2,e.scene.add(r),this.meshes.push(r)});let c=new cr;c.setAttribute(`position`,new Xn([2,.32,-.6,2,.32,.6,11,.32,2.6,11,.32,-2.6],3)),c.setAttribute(`color`,new Xn([1,.9,.6,1,.9,.6,0,0,0,0,0,0],3)),c.setIndex([0,1,2,0,2,3]),this.beams=new Wr(c,Cl(new br({vertexColors:!0,depthWrite:!1,side:2}),`add`),nd),this.beams.frustumCulled=!1,e.scene.add(this.beams)}static path(e,t,n,r,i=()=>.22,a){let o=new Float32Array(e.length);for(let t=1;t<e.length;t++)o[t]=o[t-1]+Math.hypot(e[t][0]-e[t-1][0],e[t][1]-e[t-1][1]);return{l:e,cum:o,len:Fl(e),y:i,w:t,lanes:n,ow:r,hide:a}}setPaths(e,t=e=>e*2<this.f.m0?e:-1){this.paths=e,this.out.clear(),this.arcs=[];let n=this.f.arcs;for(let t=0;t<n.m;t++)n.on[t]&&e[t>>1]&&(this.arcs.push(t),(this.out.get(n.nfrom[t])||this.out.set(n.nfrom[t],[]).get(n.nfrom[t])).push(t));this.list=this.list.filter(r=>{let i=t(r.arc>>1);return r.arc=i*2+(r.arc&1),i>=0&&e[i]&&n.on[r.arc]});for(let e of this.list)e.lane=Math.min(e.lane,this.nl(e.arc)-1);this.focus(...this.eye)}arcs=[];eye=[0,0,1500];focus(e,t,n){this.eye=[e,t,n];let r=(n,r)=>{let i=this.paths[n>>1].l,a=i[i.length>>1];return Math.abs(a[0]-e)<r&&Math.abs(a[1]-t)<r};this.arcsIn=this.arcs.filter(e=>r(e,n)),this.list=this.list.filter(e=>r(e.arc,n*1.25)),this.relane(),this.refresh()}relane(){this.lanes.clear();for(let e of this.list){let t=e.arc*8+e.lane;(this.lanes.get(t)||this.lanes.set(t,[]).get(t)).push(e)}for(let e of this.lanes.values())e.sort((e,t)=>t.s-e.s)}refresh(){let e=this.f.arcs,t=this.f.v,n=0;this.cdf=new Float32Array(this.arcsIn.length),this.arcsIn.forEach((r,i)=>{let a=e.t0[r]/60/Math.max(.12,this.f.ratio(r));n+=t[r]*a,this.cdf[i]=n}),this.target=Math.min(nd,Math.round(n*.55))}nl(e){let t=this.paths[e>>1];return Math.max(1,Math.min(4,Math.round(t.ow?t.lanes:t.lanes/2)))}spawn(){let e=Math.random()*this.cdf[this.cdf.length-1],t=0,n=this.cdf.length-1;for(;t<n;){let r=t+n>>1;this.cdf[r]<e?t=r+1:n=r}let r=this.arcsIn[t],i=this.paths[r>>1];if(!i)return;let a=Math.random(),o=a<.38?3:a<.76?0:a<.95?1:2,s=Math.random()*this.nl(r)|0,c=Math.random()*i.len,l=r*8+s,u=this.lanes.get(l)||this.lanes.set(l,[]).get(l);if(u.some(e=>Math.abs(e.s-c)<9))return;let d={arc:r,lane:s,s:c,type:o,age:0,tint:Math.random(),wait:0,v:0};u.push(d),u.sort((e,t)=>t.s-e.s),this.list.push(d)}kill(e){e.type=-1;let t=this.lanes.get(e.arc*8+e.lane);t&&t.splice(t.indexOf(e),1)}step(e,t){e=Math.min(e,.1);for(let e=0;e<40&&this.list.length<this.target;e++)this.spawn();let n=this.f.arcs,r=this.f.v,i=this.list.length-this.target;for(let t of[...this.lanes.values()])for(let a=0;a<t.length;a++){let o=t[a],s=this.paths[o.arc>>1];o.age+=e;let c=n.len[o.arc]/(n.t0[o.arc]*60)*Math.max(.1,this.f.ratio(o.arc))*rd*(o.type===3?1.12:o.type===2?.85:1),l=a?t[a-1].s-(this.LEN[t[a-1].type]+this.LEN[o.type])/2-1.2:1e9,u=o.s+c*e,d=o.s;if(o.s=Math.max(o.s,Math.min(u,l)),o.v=o.s-d,o.s>=s.len){if(i>0){i--,this.kill(o),a--;continue}let c=(this.out.get(n.nto[o.arc])||[]).filter(e=>e!==(o.arc^1)&&!(n.banned.size&&n.banned.has(o.arc+`>`+e))),l=0;for(let e of c)l+=r[e]+1;let u=Math.random()*l,d=-1;for(let e of c)if(u-=r[e]+1,u<=0){d=e;break}if(d<0){this.kill(o),a--;continue}let f=Math.min(o.lane,this.nl(d)-1),p=d*8+f,m=this.lanes.get(p)||this.lanes.set(p,[]).get(p),h=m[m.length-1];if(h&&h.s<this.LEN[h.type]/2+this.LEN[o.type]/2+1){o.s=s.len-.01,o.wait+=e,o.wait>4&&(this.kill(o),a--);continue}t.splice(a,1),a--,o.arc=d,o.lane=f,o.s=0,o.wait=0,m.push(o)}}this.list=this.list.filter(e=>e.type>=0),this.draw(t)}draw(e){let t=[0,0,0,0],n=new J,r=new fn,i=this.w.b,a=0,o=[`#f4f2ec`,`#d8d9da`,`#3e444d`,`#c23b32`,`#2f5f93`,`#8d9196`,`#e8e2d2`],s=[`#3f7fbf`,`#3f7fbf`,`#c8473c`,`#4f9a68`],c=[`#d8483b`,`#3c6ea5`,`#ecb53a`,`#e8e8e4`,`#4d8a5f`],l=Iu.value>.25;if(this.vis)for(let e of this.list){let u=this.paths[e.arc>>1],d=e.arc&1,f=d?u.len-e.s:e.s;if(u.hide&&f>u.hide[0]&&f<u.hide[1])continue;let p=1;for(;p<u.cum.length-1&&u.cum[p]<f;)p++;let m=u.l[p-1],h=u.l[p],g=u.cum[p]-u.cum[p-1]||1,_=(f-u.cum[p-1])/g,v=(h[0]-m[0])/g,y=(h[1]-m[1])/g,b=m[0]+(h[0]-m[0])*_,x=m[1]+(h[1]-m[1])*_;d&&(v=-v,y=-y);let S=this.nl(e.arc),C=u.w/2,w=u.ow?-C+(e.lane+.5)*u.w/S:-(e.lane+.5)*C/S,T=b-y*w,E=x+v*w;if(T<i[0]||T>i[2]||E<i[1]||E>i[3])continue;let D=Math.min(1,e.age*2.5)*1.15,O=u.y(f);n.set(v*D,0,-y*D,T,0,D,0,O,y*D,0,v*D,E,0,0,0,1);let k=this.meshes[e.type],A=t[e.type]++;if(k.setMatrixAt(A,n),e.type!==1){let t=e.type===0?o:e.type===2?s:c;k.setColorAt(A,r.set(t[e.tint*t.length|0]))}l&&this.beams.setMatrixAt(a++,n)}this.meshes.forEach((e,n)=>{e.count=t[n],e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)}),this.beams.count=a,this.beams.instanceMatrix.needsUpdate=!0}},ad=(e,t,n,r,i={})=>({name:e,tab:t,w:n,d:r,n:1,fh:0,h0:0,min:4,max:60,ns:[1,1],home:0,job:0,green:0,up:!0,fit:!1,flat:!1,rep:!1,c:0,paint:!0,...i}),od=(e={})=>({min:0,max:0,up:!1,rep:!0,paint:!1,...e}),sd={homes:ad(`Homes`,`Floors`,16,12,{n:3,fh:3.3,ns:[1,40],home:1,min:5}),office:ad(`Offices`,`Floors`,22,18,{n:5,fh:3.4,ns:[1,60],job:1,min:6,c:0}),shops:ad(`Shops`,`Floors`,20,12,{fh:4.2,ns:[1,4],job:1,min:5,c:1}),hall:ad(`Civic hall`,`Floors`,20,14,{fh:5.2,ns:[1,6],job:.4,min:6,c:4}),round:ad(`Round tower`,`Floors`,16,16,{n:6,fh:3.4,ns:[1,60],job:.8,min:6}),stilts:ad(`Open ground floor`,`Floors`,16,12,{fh:3.3,ns:[1,1],min:5}),base:ad(`Plinth`,`Floors`,24,18,{fh:.6,ns:[1,5],max:90,c:5}),deckroof:ad(`Terrace`,`Roofs`,16,12,{fh:1.1,fit:!0,min:5}),tile:ad(`Tiled roof`,`Roofs`,16,12,{fh:3.6,fit:!0,up:!1,c:2}),gable:ad(`Gable roof`,`Roofs`,16,12,{fh:4,fit:!0,up:!1,c:3}),dome:ad(`Dome`,`Roofs`,10,10,{fh:8,up:!1,c:1}),rgarden:ad(`Roof garden`,`Roofs`,16,12,{fh:.6,green:.7,fit:!0,min:5,c:6}),solar:ad(`Solar panels`,`Roofs`,12,8,{fh:1.4,up:!1,paint:!1}),pergola:ad(`Pergola`,`Roofs`,8,6,{fh:3,up:!1,min:3,c:9}),tank:ad(`Water tank`,`Roofs`,3,3,od({fh:3.4})),mantapa:ad(`Pillared hall`,`Temple`,16,14,{fh:6.4,job:.1,min:6,max:50,c:4}),gopuram:ad(`Gopuram`,`Temple`,12,8,{n:5,fh:2.8,h0:6.4,ns:[2,11],up:!1,min:5,max:26,c:11}),shikhara:ad(`Shikhara`,`Temple`,9,9,{n:6,fh:1.7,h0:3,ns:[3,14],up:!1,min:4,max:24,c:4}),kalasha:ad(`Kalasha`,`Temple`,1.6,1.6,od({fh:3})),flag:ad(`Flag post`,`Temple`,2.4,2.4,od({fh:14})),wall:ad(`Compound wall`,`Temple`,36,40,{fh:3,up:!1,min:10,max:120,c:1}),kalyani:ad(`Stepped tank`,`Temple`,22,18,{fh:1.1,up:!1,min:10,c:4}),steps:ad(`Steps`,`Details`,8,3,{n:1,fh:.6,ns:[1,5],up:!1,min:2,max:40,c:5}),porch:ad(`Porch`,`Details`,8,5,{fh:4,min:3,max:30}),row:ad(`Column row`,`Details`,16,2,{fh:5.2,min:2,max:60,c:0}),arch:ad(`Archway`,`Details`,10,3,{fh:8,min:3,max:24,up:!1,c:4}),canopy:ad(`Awning`,`Details`,10,3,{fh:3.4,min:2,max:40,up:!1,c:2}),sign:ad(`Sign board`,`Details`,8,1,{fh:3,min:1,max:24,up:!1,c:11}),lawn:ad(`Lawn`,`Garden`,24,18,{fh:.1,green:1,flat:!0,max:120,paint:!1}),paving:ad(`Paving`,`Garden`,20,16,{fh:.1,flat:!0,max:120,min:2,c:5}),deck:ad(`Timber deck`,`Garden`,12,8,{fh:.5,max:60,min:2,c:9}),pond:ad(`Pond`,`Garden`,16,12,{fh:.3,green:1,up:!1,max:90,paint:!1}),bed:ad(`Flower bed`,`Garden`,8,3,{fh:.9,green:.8,up:!1,min:1,max:60,paint:!1}),hedge:ad(`Hedge`,`Garden`,12,1,{fh:1.4,green:.8,up:!1,min:1,max:80,paint:!1}),rain:ad(`Rain tree`,`Garden`,6,6,od({fh:11,green:60})),palm:ad(`Palm`,`Garden`,3,3,od({fh:11,green:20})),bloom:ad(`Tabebuia`,`Garden`,4,4,od({fh:9,green:40})),bench:ad(`Bench`,`Garden`,2.4,1,od({fh:1})),lamp:ad(`Lamp`,`Garden`,1,1,od({fh:4.4})),fountain:ad(`Fountain`,`Garden`,8,8,{fh:2.6,up:!1,min:4,max:20,c:5})},cd=[`#fdfcf8`,`#f6e7c8`,`#e6a888`,`#cf8068`,`#e9d2a4`,`#cbc9c6`,`#77757c`,`#c5d6b4`,`#b9d5e2`,`#dfa862`,`#efc4c8`,`#f0c46a`],ld=[`White`,`Cream`,`Terracotta`,`Brick`,`Sandstone`,`Granite`,`Charcoal`,`Sage`,`Sky`,`Timber`,`Rose`,`Ochre`],ud=5.5,dd=e=>{let t=sd[e.k];return t.h0+t.fh*e.n},Z=(e,t=0,n=0,r={})=>{let i=sd[e];return{k:e,x:t,z:n,w:i.w,d:i.d,n:i.n,c:i.c,a:0,...r}},fd=(e,t,n)=>sd[e.k].up&&Math.abs(t-e.x)<=e.w/2&&Math.abs(n-e.z)<=e.d/2;function pd(e){let t=[],n=[];return e.forEach((r,i)=>{let a=0,o=-1;for(let n=0;n<i;n++)if(fd(e[n],r.x,r.z)){let r=t[n]+dd(e[n]);r>a&&(a=r,o=n)}t.push(a),n.push(o)}),{y:t,on:n}}var md=(e,t,n)=>{let{y:r}=pd(e),i=0,a=-1;return e.forEach((e,o)=>{if(fd(e,t,n)){let t=r[o]+dd(e);t>i&&(i=t,a=o)}}),{y:i,on:a}};function hd(e,t){let{on:n}=pd(e),r=new Set([t]);for(let i=t+1;i<e.length;i++)r.has(n[i])&&r.add(i);return[...r].sort((e,t)=>e-t)}var gd=e=>{let{y:t}=pd(e);return[...new Set([0,...e.filter(e=>sd[e.k].up).map(n=>+(t[e.indexOf(n)]+dd(n)).toFixed(3))])].sort((e,t)=>t-e)};function _d(e){let{y:t}=pd(e),n=0,r=0,i=0,a=0,o=0;return e.forEach((e,s)=>{let c=sd[e.k],l=e.w*e.d*c.fh*e.n/1e3;n+=l*c.home,r+=l*c.job,i+=c.green*(c.min?e.w*e.d:1),a=Math.max(a,t[s]+dd(e)),(c.home||c.job)&&(o+=e.w*e.d*e.n)}),{home:n,job:r,green:i,top:a,area:o}}var vd=(e,t,n)=>{let r=Math.cos(e),i=Math.sin(e);return[t*r-n*i,t*i+n*r]},yd=(e,t,n,r)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,a])=>{let o=vd(r,e.x+i*e.w/2,e.z+a*e.d/2);return[t+o[0],n+o[1]]});function bd(e){if(!Array.isArray(e)||!e.length||e.length>80)return null;let t=[],n=(e,t,n)=>Math.max(t,Math.min(n,e));for(let r of e){let e=r&&Object.hasOwn(sd,r.k)?sd[r.k]:null;if(!e||![r.x,r.z,r.w,r.d,r.n,r.c,r.a].every(Number.isFinite)||Math.abs(r.x)>200||Math.abs(r.z)>200)return null;t.push({k:r.k,x:r.x,z:r.z,w:e.min?n(r.w,e.min,e.max):e.w,d:e.min?n(r.d,Math.min(e.min,e.d),e.max):e.d,n:Math.round(n(r.n,...e.ns)),c:Math.abs(Math.round(r.c))%cd.length,a:(Math.round(r.a)%4+4)%4})}return t}var xd=(e,...t)=>({name:e,parts:t}),Sd=[xd(`Temple complex`,Z(`paving`,0,0,{w:40,d:54,c:4}),Z(`wall`,0,0,{w:40,d:54}),Z(`gopuram`,0,25,{w:13,d:8,n:5}),Z(`mantapa`,0,1,{w:18,d:18}),Z(`hall`,0,-14,{w:11,d:11,c:4}),Z(`shikhara`,0,-14,{w:10,d:10,n:7}),Z(`flag`,0,14),Z(`rain`,-14,18),Z(`rain`,14,18),Z(`palm`,-15,-20),Z(`palm`,15,-20)),xd(`Garden bungalow`,Z(`lawn`,0,0,{w:32,d:28}),Z(`base`,0,-2,{w:18,d:14,n:1}),Z(`homes`,0,-3,{w:15,d:10,n:1,c:1}),Z(`tile`,0,-3,{w:15,d:10}),Z(`porch`,0,4,{w:7,d:4,c:0}),Z(`hedge`,0,13.5,{w:24}),Z(`rain`,-12,8),Z(`bloom`,12,8),Z(`bed`,9,2,{w:1,d:8})),xd(`Terrace apartments`,Z(`paving`,0,0,{w:36,d:26}),Z(`stilts`,0,-2,{w:30,d:15}),Z(`homes`,-7.5,-2,{w:15,d:15,n:6}),Z(`homes`,7.5,-2,{w:15,d:15,n:9,c:1}),Z(`rgarden`,-7.5,-2,{w:15,d:15}),Z(`pergola`,-9,-4,{w:7,d:6}),Z(`deckroof`,7.5,-2,{w:15,d:15}),Z(`tank`,10.5,-5),Z(`bloom`,-14,10),Z(`bloom`,14,10),Z(`bed`,0,10,{w:14,d:2})),xd(`Office campus`,Z(`paving`,0,0,{w:54,d:40}),Z(`shops`,0,-3,{w:46,d:28,n:2,c:0}),Z(`rgarden`,0,-3,{w:46,d:28}),Z(`office`,-11,-6,{w:20,d:18,n:12,c:6}),Z(`solar`,-11,-6,{w:14,d:10}),Z(`deck`,12,-3,{w:16,d:12}),Z(`pergola`,14,-5,{w:9,d:6}),Z(`rain`,12,7),Z(`bloom`,4,6),Z(`canopy`,0,12.5,{w:14,d:4,c:9}),Z(`rain`,-22,16),Z(`rain`,22,16)),xd(`Public library`,Z(`lawn`,0,0,{w:44,d:36}),Z(`base`,0,-3,{w:32,d:22,n:2}),Z(`hall`,0,-5,{w:28,d:15,n:2,c:2}),Z(`deckroof`,0,-5,{w:28,d:15,c:4}),Z(`dome`,0,-5,{w:11,d:11,c:1}),Z(`row`,0,5,{w:26,d:2,c:0}),Z(`steps`,0,10,{w:14,d:4,n:2}),Z(`rain`,-17,12),Z(`rain`,17,12),Z(`palm`,-9,13),Z(`palm`,9,13))],Cd=`shadermonk/namma-bengaluru-sandbox`,wd=`https://shadermonk.github.io/namma-bengaluru-sandbox/`,Td=`city`,Ed=e=>/(^|\.)github\.io$|^localhost$/.test(e.hostname)?e.origin+e.pathname:wd,Dd=4e6;async function Od(e){let t=new Blob([JSON.stringify(e)]).stream().pipeThrough(new CompressionStream(`deflate-raw`)),n=new Uint8Array(await new Response(t).arrayBuffer()),r=``;for(let e of n)r+=String.fromCharCode(e);return`BLR1.`+btoa(r).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)}async function kd(e){try{if(e=e.replace(/\s+/g,``),!e.startsWith(`BLR1.`))return null;let t=Uint8Array.from(atob(e.slice(5).replace(/-/g,`+`).replace(/_/g,`/`)),e=>e.charCodeAt(0)),n=new Blob([t]).stream().pipeThrough(new DecompressionStream(`deflate-raw`)).getReader(),r=new TextDecoder,i=0,a=``;for(;;){let{done:e,value:t}=await n.read();if(e)break;if(i+=t.length,i>Dd)return n.cancel().catch(()=>{}),null;a+=r.decode(t,{stream:!0})}return JSON.parse(a+r.decode())}catch{return null}}function Ad(e){e=e.trim();let t=/#city=(\d{1,9})\b/.exec(e)||/\/issues\/(\d{1,9})\b/.exec(e);if(t)return{n:+t[1]};let n=/BLR1\.[\w+/=\s-]+/.exec(e);return n?{code:n[0]}:null}var jd=(e,t)=>`${e}#city=${t}`,Md=(e,t)=>`${e}#code=${t}`;function Nd(e){let t=new URLSearchParams({template:`city.yml`,title:e.title});e.note&&t.set(`about`,e.note),e.from&&t.set(`based`,`#${e.from.n}`);let n=()=>`https://github.com/${Cd}/issues/new?${t}`;return t.set(`code`,e.code),n().length<7500?{url:n(),paste:!1}:(t.delete(`code`),{url:n(),paste:!0})}var Pd=6e4;function Fd(e){if(!e||e.pull_request||e.state!==`open`||typeof e.body!=`string`||!Number.isInteger(e.number))return null;let t=e.body.replace(/\r/g,``),n=e=>{let n=RegExp(`(?:^|\\n)### ${e}\\s*\\n([\\s\\S]*?)(?=\\n### |$)`).exec(t),r=n?n[1].trim():``;return r===`_No response_`?``:r},r=/BLR1\.[\w+/=-]+/.exec(n(`City code`));if(!r)return null;let i=/#(\d{1,9})\b/.exec(n(`Remix of`));return{n:e.number,title:String(e.title||`Untitled city`).slice(0,80),by:String(e.user?.login||`unknown`).slice(0,40),note:n(`About this city`).slice(0,400),code:r[0],from:i?+i[1]:0,likes:Number(e.reactions?.[`+1`])||0,at:Date.parse(e.created_at)||0,url:`https://github.com/${Cd}/issues/${e.number}`}}var Id=class extends Error{};async function Ld(e){let t;try{t=await fetch(`https://api.github.com/repos/${Cd}/${e}`,{headers:{Accept:`application/vnd.github+json`}})}catch{throw new Id(`offline`)}if(t.status===403||t.status===429)throw new Id(`busy`);if(t.status===404||t.status===410)throw new Id(`gone`);if(!t.ok)throw new Id(`offline`);return t}async function Rd(e,t=1){let n=await Ld(`issues?labels=${Td}&state=open&per_page=24&page=${t}&direction=desc&sort=${e===`new`?`created`:`reactions-%2B1`}`),r=await n.json();return{cities:(Array.isArray(r)?r:[]).map(Fd).filter(e=>!!e),more:/rel="next"/.test(n.headers.get(`link`)||``)}}async function zd(e){let t=await(await Ld(`issues/${e}`)).json(),n=Fd(t);if(!n||!(t.labels||[]).some(e=>e?.name===`city`))throw new Id(`gone`);return n}var Bd=e=>e instanceof Id&&e.message===`busy`?`GitHub is limiting requests from your network. Try again in an hour.`:e instanceof Id&&e.message===`gone`?`That city is no longer published.`:`Could not reach GitHub. Check your connection.`;function Vd(e){let t=0,n=0,r=0,i=0;for(let a of e.flatMap(e=>e.op.t===`multi`?e.op.ops:[e.op]))a.t===`rm`?t++:a.t===`road`||a.t===`road2`?(n++,t+=a.rm.length):a.t===`place`||a.t===`design`?r++:a.t===`rmp`?r--:(a.t===`dir`||a.t===`close`||a.t===`walk`||a.t===`rip`||a.t===`lanes`||a.t===`turns`)&&i++;let a=(e,t,n)=>e>0?[`${e} ${e===1?t:n}`]:[];return[...a(r,`thing built`,`things built`),...a(n,`new road`,`new roads`),...a(i,`street change`,`street changes`),...a(t,`building removed`,`buildings removed`)].join(`, `)||`No changes yet`}var Hd={tree:{name:`Rain tree`,w:6,d:6,home:0,job:0,green:60},park:{name:`Pocket park`,w:36,d:28,home:0,job:0,green:1e3},lake:{name:`Pond`,w:44,d:32,home:0,job:0,green:1400},house:{name:`Bungalow`,w:13,d:11,home:1,job:0,green:0},flats:{name:`Apartments`,w:26,d:16,home:11,job:0,green:0},shops:{name:`Shop row`,w:32,d:11,home:0,job:3,green:0},office:{name:`Office tower`,w:28,d:28,home:0,job:42,green:0},temple:{name:`Temple`,w:24,d:18,home:0,job:.5,green:0}},Ud=e=>e.parts?{name:e.name||`Your building`,..._d(e.parts)}:{...Hd[e.k],top:0,area:0},Wd=e=>{if(!e.parts)return[{ring:ef(e.k,e.x,e.z,e.r),low:!0,flat:!1}];let{y:t}=pd(e.parts);return e.parts.map((n,r)=>({ring:yd(n,e.x,e.z,e.r),low:t[r]<ud,flat:sd[n.k].flat}))},Gd=3e4,Kd=`namma-sandbox-v1`,qd=()=>{try{return JSON.parse(localStorage.getItem(Kd)||`null`)}catch{return null}},Jd=()=>{try{localStorage.removeItem(Kd)}catch{}},Yd=`osm-2026-12-22`,Xd=[-5153,-3929,5696,5699];function Zd(e){let t=[],n=[],r=!1,i=e=>e.forEach((n,r)=>{if(t.push(n),!r)return;let i=e[r-1],a=Math.min(80,Math.floor(Math.hypot(n[0]-i[0],n[1]-i[1])/400));for(let e=1;e<=a;e++)t.push([i[0]+(n[0]-i[0])*e/(a+1),i[1]+(n[1]-i[1])*e/(a+1)])});for(let a of e.flatMap(e=>e.op.t===`multi`?e.op.ops:[e.op]))a.t===`rm`?a.x!==void 0&&a.z!==void 0?t.push([a.x,a.z]):r=!0:a.t===`road`||a.t===`road2`||a.t===`bend`?i(a.p):`e`in a?a.e>=1e6&&n.push(a.e):`x`in a&&t.push([a.x,a.z]);return{pts:t,streets:n,loose:r}}function Qd(e,t,n){if(!e||typeof e!=`object`||!Array.isArray(e.steps)||e.map===$d.map||!Object.hasOwn(n,e.map||Yd))return e;let{n:r,e:i,same:a=[],len:o={}}=n[e.map||Yd],s=new Map(i.map(e=>[e[0],Array.from({length:(e.length-1)/3},(t,n)=>e.slice(1+n*3,4+n*3))])),c=t.edges.length,l=e=>e>=r&&e<1e6,u=e=>{let t=s.get(e);if(t)return t;let n=0,r=a.length/3-1;for(;n<=r;){let t=n+r>>1,i=e-a[t*3];if(i<0)r=t-1;else if(i>=a[t*3+2])n=t+1;else return[[a[t*3+1]+i,0,1]]}return[]},d=(e,n,r,i)=>{let a=e.filter(e=>{if(e[0]>=1e6)return!1;let a=Tl(t.edges[e[0]][9]),o=pu(a,n,r),s=Fl(a),c=e[2]<0?s-o.s:o.s,l=Math.min(3,s/2);return o.d<5&&(i?c>=l:s-c>=l)}),o=e.filter(e=>e[0]>=Rl),s=a.length?a:o.length?o:e;return s[i?s.length-1:0]},f=e=>{if(!e||typeof e!=`object`)return[e];if(e.t===`multi`&&Array.isArray(e.ops))return[{...e,ops:e.ops.flatMap(f)}];if(e.t===`turns`&&Array.isArray(e.ban)){let t=(t,n)=>{let i=t>>1,a=(t&1)==1;if(l(i))return(i-r+c)*2+(t&1);let o=u(i);if(!o.length)return-1;let s=d(o,e.x,e.z,n===a);return s[0]*2+(s[2]<0?1-(t&1):t&1)};return[{...e,ban:e.ban.map(e=>[t(e?.[0],!1),t(e?.[1],!0)]).filter(e=>e[0]>=0&&e[1]>=0)}]}if(![`dir`,`close`,`walk`,`rip`,`lanes`].includes(e.t)||!Number.isFinite(e.e))return[e];if(l(e.e))return[{...e,e:e.e-r+c}];let n=u(e.e);return n.filter(t=>!Array.isArray(e.r)||t[1]>=e.r[0]&&t[1]<=e.r[1]||n.length===1).map(r=>{let{r:i,...a}=e;if(Array.isArray(i)&&n.length===1){let e=r[0]<1e6?t.edges[r[0]][5]:o[r[0]]??i[1];a.r=r[2]>0?i:[e-i[1],e-i[0]]}return{...a,e:r[0],...e.t===`dir`?{d:e.d*r[2]||0}:{}}})};return{...e,map:$d.map,steps:e.steps.map(e=>{let t=f(e?.op);return{...e,op:t.length===1?t[0]:{t:`multi`,ops:t}}})}}var $d=class e{static map=`osm-2026-12-22-outer`;steps=[];redoS=[];name=`My Bengaluru`;from=null;visit=null;own=null;kept=`[]`;mark(){return JSON.stringify(this.steps)}published(e){Jd(),this.own?this.own.kept=e:this.kept=e}get unpublished(){let e=this.own;return e?JSON.stringify(e.steps)!==e.kept:this.mark()!==this.kept}do(e,t){this.steps.push({op:e,label:t}),this.redoS=[]}undo(){let e=this.steps.pop();return e&&this.redoS.push(e),e}redo(){let e=this.redoS.pop();return e&&this.steps.push(e),e}derive(e,t){let n=[],r=new Set,i=[],a=[],o=[],s=[],c={},l=(t,n)=>{let r=0,i=1e18;return e.zones.forEach((e,a)=>{let o=(e[0]/10-t)**2+(e[1]/10-n)**2;o<i&&(i=o,r=a)}),r},u=(e,t,n,r)=>{if(!n&&!r)return;let i=l(e,t),a=c[i]||=[0,0];a[0]+=n,a[1]+=r},d=i=>{let a=t.get(i);if(!a){n.push(i);return}if(r.has(i))return;r.add(i);let o=a.area*a.h/1e3,s=e.zones[l(a.c[0],a.c[1])],c=s[2]/(s[2]+s[3]||1);u(a.c[0],a.c[1],-o*c,-o*(1-c))};for(let e of this.steps.flatMap(e=>e.op.t===`multi`?e.op.ops:[e.op]))switch(e.t){case`rm`:d(e.id);break;case`dir`:case`close`:case`walk`:case`rip`:case`lanes`:a.push(e);break;case`turns`:o.push(e);break;case`road`:e.rm.forEach(d),i.push({kind:e.fly?`fly`:`avenue`,p:e.p});break;case`road2`:e.rm.forEach(d),i.push({kind:e.kind,p:e.p});break;case`bend`:e.rm.forEach(d),i[e.n]&&(i[e.n]={kind:i[e.n].kind,p:e.p});break;case`place`:{let t=Hd[e.k];s.push({k:e.k,x:e.x,z:e.z,r:e.r,n:s.length,dead:!1}),u(e.x,e.z,t.home,t.job);break}case`design`:{let t={k:`custom`,x:e.x,z:e.z,r:e.r,name:e.name,parts:e.parts,n:s.length,dead:!1},n=Ud(t);s.push(t),u(t.x,t.z,n.home,n.job);break}case`redesign`:{let t=s[e.n];if(!t||t.dead)break;let n=Ud(t);t.k=`custom`,t.name=e.name,t.parts=e.parts;let r=Ud(t);u(t.x,t.z,r.home-n.home,r.job-n.job);break}case`rmp`:{let t=s[e.n];if(t&&!t.dead){t.dead=!0;let e=Ud(t);u(t.x,t.z,-e.home,-e.job)}}}for(let[e,t]of Object.entries(c))Math.abs(t[0])+Math.abs(t[1])<.05&&delete c[+e];return{gone:r,roads:i,edgeOps:a,turns:o,placed:s,zones:c,missing:n}}data(){return{v:1,map:e.map,steps:this.steps,name:this.name,from:this.from}}fresh(){this.steps=[],this.redoS=[],this.name=`My Bengaluru`,this.from=null,this.kept=`[]`}see(e,t){let{steps:n,redoS:r,name:i,from:a,kept:o}=this;return this.load(t)?(this.own||={steps:n,redoS:r,name:i,from:a,kept:o},this.visit=e,this.kept=this.mark(),!0):!1}leave(){let e=this.own;this.visit=this.own=null,e?Object.assign(this,e):this.fresh()}remix(){let e=this.visit;e&&(e.n&&(this.from={...e}),this.name=`${e.title} remix`.slice(0,60),this.visit=this.own=null)}static net=null;static was=null;static async ready(t){if(t&&typeof t==`object`&&t.map!==e.map&&!e.was){let t=await fetch(`./map/old.json`);t.ok&&(e.was=await t.json())}return t}load(t){if(e.net&&e.was)t=Qd(t,e.net,e.was);else if(t&&t.map!==e.map&&e.net)return!1;if(!t||t.v!==1||!Array.isArray(t.steps)||t.steps.length>5e3)return!1;let n=Number.isFinite,r=e=>n(e)&&Math.abs(e)<Gd,i=e=>Array.isArray(e)&&e.length>1&&e.length<400&&e.every(e=>r(e?.[0])&&r(e?.[1])),a=e=>e===void 0||Array.isArray(e)&&n(e[0])&&n(e[1]),o=e=>Array.isArray(e)&&e.every(e=>typeof e==`string`),s=e=>{switch(e?.t){case`rm`:return typeof e.id==`string`&&(e.x===void 0&&e.z===void 0||r(e.x)&&r(e.z));case`dir`:return n(e.e)&&[-1,0,1].includes(e.d)&&a(e.r);case`close`:case`walk`:case`rip`:return n(e.e)&&a(e.r);case`lanes`:return n(e.e)&&e.l>=1&&e.l<=8&&a(e.r);case`turns`:return r(e.x)&&r(e.z)&&Array.isArray(e.ban)&&e.ban.every(e=>n(e?.[0])&&n(e?.[1]));case`road`:return i(e.p)&&o(e.rm);case`road2`:return Object.hasOwn(au,e.kind)&&i(e.p)&&o(e.rm);case`bend`:return n(e.n)&&i(e.p)&&o(e.rm);case`place`:return Object.hasOwn(Hd,e.k)&&r(e.x)&&r(e.z)&&n(e.r);case`design`:case`redesign`:{let t=bd(e.parts);return!t||typeof e.name!=`string`||e.name.length>60||!(e.t===`design`?r(e.x)&&r(e.z)&&n(e.r):n(e.n))?!1:(e.parts=t,!0)}case`rmp`:return n(e.n);case`multi`:return Array.isArray(e.ops)&&e.ops.every(e=>e?.t!==`multi`&&s(e));default:return!1}};if(!t.steps.every(e=>e&&typeof e.label==`string`&&s(e.op)))return!1;this.steps=t.steps.map(e=>({op:e.op,label:e.label})),this.redoS=[],this.name=typeof t.name==`string`&&t.name.trim()?t.name.slice(0,60):`My Bengaluru`;let c=t.from;return this.from=c&&Number.isInteger(c.n)&&c.n>0&&typeof c.title==`string`&&typeof c.by==`string`?{n:c.n,title:c.title.slice(0,80),by:c.by.slice(0,40)}:null,!0}code(){return Od(this.data())}async fromCode(t){return this.load(await e.ready(await kd(t)))}},ef=(e,t,n,r)=>{let i=Hd[e],a=Math.cos(r),o=Math.sin(r);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,r])=>[t+e*i.w/2*a-r*i.d/2*o,n+e*i.w/2*o+r*i.d/2*a])},tf=()=>new J,nf=`#efe6d2`,rf=`#e8b93c`,af=`#6f6e73`,of=`#dfa862`,sf=[`#9cc270`,`#b3d187`,`#8db863`,`#a6cb79`],cf=(e,t,n,r,i,a,o,s)=>e.box(t,n,r,i,a,o,0,typeof s==`string`?X(s):s),lf=(e,t,n,r,i,a,o,s,c)=>e.add(new ri(i,a,o,s),tf().makeTranslation(t,n+o/2,r),X(c)),uf=(e,t,n,r,i,a,o,s,c,l=.4)=>{let u=X(s);for(let[s,d,f,p,m,h]of[[-i,-o,i,-o,0,-1],[i,-o,i,o,1,0],[i,o,-i,o,0,1],[-i,o,-i,-o,-1,0]]){let i=Math.hypot(f-s,p-d)/2,o=[[s,d,0,0],[f,p,i,0],[s,d,0,a],[f,p,i,a]].map(([i,a,o,s])=>e.v(t+i/2,n+s,r+a/2,m,0,h,u,o,s,c,l));e.i.push(o[0],o[2],o[1],o[1],o[2],o[3])}e.poly([[t-i/2,r-o/2],[t+i/2,r-o/2],[t+i/2,r+o/2],[t-i/2,r+o/2]],[],n+a,X(s).multiplyScalar(.93))},df=(e,t,n,r,i,a=1)=>{let o=(t,o,s,c,l,u)=>e.add(new Ui(1,0),tf().makeRotationY(t+s).scale(new K(c*a,l*a,c*a)).setPosition(n+t*a,r+o*a,i+s*a),X(u)),s=(e,t,r,i)=>{o(0,e,0,t,r,i[0]);for(let a=0;a<4;a++){let s=a*1.7+.4+n;o(Math.cos(s)*t*.62,e+r*(a%2?.45:-.1),Math.sin(s)*t*.62,t*.56,r*.66,i[1+a%(i.length-1)])}};if(t===`palm`){lf(e,n,r,i,.2*a,.32*a,9*a,5,`#8a7a6c`);for(let t=0;t<7;t++)e.add(new ii(.7*a,4.6*a,3),tf().makeRotationY(-t/7*6.283).multiply(tf().makeTranslation(1.9*a,0,0)).multiply(tf().makeRotationZ(-1.95)).premultiply(tf().makeTranslation(n,r+8.8*a,i)),X(`#93b96c`))}else lf(e,n,r,i,.3*a,.45*a,5*a,5,`#8a7a6c`),t===`bloom`?s(6.4,2.9,2.6,[`#eeb4c9`,`#f7cfdc`,`#e6a3bb`]):s(7.2,4.6,3.1,sf)},ff=(e,t)=>{let n=Math.max(1,Math.round(e/t));return Array.from({length:n+1},(t,r)=>-e/2+r*e/n)},pf=(e,t,...n)=>{let r=n.map(e=>new K(...e));for(let n=2;n<r.length;n++){let i=r[0],a=r[n-1],o=r[n],s=a.clone().sub(i).cross(o.clone().sub(i)).normalize();s.y<0&&([a,o]=[o,a],s.negate());for(let n of[i,a,o])e.i.push(e.v(n.x,n.y,n.z,s.x,s.y,s.z,t,0,-1))}},mf=(e,t,n,r,i)=>{lf(e,t,n,r,.5*i,.3*i,.5*i,8,rf),e.add(new Gi(.62*i,8,6),tf().makeTranslation(t,n+.95*i,r),X(rf)),e.add(new ii(.26*i,1.2*i,6),tf().makeTranslation(t,n+2*i,r),X(rf))},hf=e=>[0,4,5].includes(e)?[cd[e],`#f3e4c2`]:[cd[e],`#e2847a`,`#8cc4ba`,`#f6dfa8`,`#94c0dc`,`#e9a0b4`];function gf(e,t,n,r,i,a){let o=sd[t],s=o.h0+o.fh*i,c=cd[a],l=n/2,u=r/2,d=(t,n,r,i,a,o,s)=>cf(e,t,n,r,i,a,o,s);switch(t){case`homes`:{uf(e,0,0,0,n,s,r,c,1,.3);let t=ff(n,5.5);for(let e=0;e<i;e++){let n=e*3.3;if(e)for(let e=1;e<t.length;e++){let r=(t[e]+t[e-1])/2,i=(t[e]-t[e-1])*.62;for(let e of[-1,1])d(r,n-.1,e*(u+.6),i,.2,1.2,`#f1eee6`),d(r,n+.1,e*(u+1.12),i,.95,.1,a===6?`#fdfcf8`:`#a5a3a6`)}}d(0,s,0,n+.3,.35,r+.3,`#efece4`);break}case`office`:uf(e,0,0,0,n,s,r,`#eef3f4`,2,.8);for(let e of ff(n,5))for(let t of[-1,1])d(e,0,t*(u+.1),1,s,.7,c);for(let e of ff(r,5))for(let t of[-1,1])d(t*(l+.1),0,e,.7,s,1,c);d(0,s-.1,0,n+.9,.9,r+.9,c);break;case`shops`:{uf(e,0,0,0,n-.4,s-.2,r-.4,`#f4f2ec`,2,.5);for(let e of ff(n,5))for(let t of[-1,1])d(e,0,t*(u-.3),.6,s,.6,c);let t=[`#e2847a`,`#f0c46a`,`#9cc9a4`,`#94c0dc`],a=ff(n,5);for(let e=0;e<i;e++)d(0,(e+1)*4.2-.7,0,n,.7,r,c);for(let n=1;n<a.length;n++)for(let r of[-1,1])e.add(new ni((a[n]-a[n-1])*.86,.12,2),tf().makeRotationX(r*.35).setPosition((a[n]+a[n-1])/2,2.9,r*(u+.8)),X(t[n%4]));break}case`hall`:uf(e,0,0,0,n,s-.2,r,c,3,.6);for(let e of ff(n,4.6))for(let t of[-1,1])d(e,0,t*u,.9,s,.5,`#f8f1e2`);for(let e of ff(r,4.6))for(let t of[-1,1])d(t*l,0,e,.5,s,.9,`#f8f1e2`);for(let e=1;e<=i;e++)d(0,e*5.2-.5,0,n+1,.5,r+1,`#f8f1e2`);d(0,0,u+.1,2.6,3.6,.3,af);break;case`round`:{let t=Math.PI*2/20,n=X(`#eef3f4`),r=e=>[Math.cos(e*t)*l,Math.sin(e*t)*u],i=0;for(let a=0;a<20;a++){let o=r(a+1),l=r(a),u=Math.hypot(o[0]-l[0],o[1]-l[1]),d=Math.cos((a+.5)*t),f=Math.sin((a+.5)*t),p=[e.v(o[0],0,o[1],d,0,f,n,i,0,2,.7),e.v(l[0],0,l[1],d,0,f,n,i+u,0,2,.7),e.v(o[0],s,o[1],d,0,f,n,i,s,2,.7),e.v(l[0],s,l[1],d,0,f,n,i+u,s,2,.7)];e.i.push(p[0],p[2],p[1],p[1],p[2],p[3]),i+=u,a%2==0&&e.add(new ni(.8,s,.8),tf().makeRotationY(-a*t).setPosition(l[0],s/2,l[1]),X(c))}e.add(new ri(1,1,.8,20),tf().makeScale(l+.5,1,u+.5).setPosition(0,s,0),X(c));break}case`stilts`:for(let e of ff(n-1,5))for(let t of ff(r-1,5))d(e,0,t,.8,s-.5,.8,`#e4e1dc`);d(0,s-.5,0,n,.5,r,c),d(0,0,-u*.3,Math.min(5,n*.4),s-.5,Math.min(4,r*.4),c);break;case`base`:for(let e=0;e<i;e++)d(0,e*.6,0,n-e*.5,.6,r-e*.5,c);break;case`deckroof`:d(0,0,0,n,.25,r,`#f1eee6`);for(let e of[-1,1])d(0,0,e*(u-.15),n,1.1,.3,c),d(e*(l-.15),0,0,.3,1.1,r,c);d(l*.45,.25,-u*.4,Math.min(4,n*.3),2.5,Math.min(3.4,r*.35),`#f8f7f3`);break;case`tile`:{let t=.7,i=l+t,a=u+t,o=X(c),f=n>=r,p=Math.max(0,f?i-a:a-i),m=f?[[-p,s,0],[p,s,0]]:[[0,s,-p],[0,s,p]],h=[[-i,0,-a],[i,0,-a],[i,0,a],[-i,0,a]];f?(pf(e,o,h[0],h[1],m[1],m[0]),pf(e,o,h[2],h[3],m[0],m[1]),pf(e,o,h[1],h[2],m[1]),pf(e,o,h[3],h[0],m[0])):(pf(e,o,h[1],h[2],m[1],m[0]),pf(e,o,h[3],h[0],m[0],m[1]),pf(e,o,h[0],h[1],m[0]),pf(e,o,h[2],h[3],m[1])),d(0,-.15,0,n+t*2,.2,r+t*2,`#f1e6d6`);break}case`gable`:{let t=.6,n=u+t,r=X(c);for(let i of[-1,1])pf(e,r,[-l-t,0,i*n],[l+t,0,i*n],[l+t,s,0],[-l-t,s,0]);for(let t of[-1,1]){let n=[e.v(t*l,0,-u,t,0,0,X(`#fbf6ec`),0,-1),e.v(t*l,0,u,t,0,0,X(`#fbf6ec`),0,-1),e.v(t*l,s*.93,0,t,0,0,X(`#fbf6ec`),0,-1)];t>0?e.i.push(n[0],n[2],n[1]):e.i.push(n[0],n[1],n[2])}break}case`dome`:{let t=(t,n,r,i,a)=>e.add(a,tf().makeScale(l*t,r,u*t).setPosition(0,n,0),X(i));t(1,1.2,1,`#f8f1e2`,new ri(1,1.04,2.4,18)),t(.94,2.4,4.4,c,new Gi(1,18,8,0,Math.PI*2,0,Math.PI/2)),mf(e,0,6.6,0,.5);break}case`rgarden`:{d(0,0,0,n,.3,r,c),e.poly([[-l+.6,-u+.6],[l-.6,-u+.6],[l-.6,u-.6],[-l+.6,u-.6]],[],.42,X(`#c9e0a0`));for(let e of[-1,1])d(0,0,e*(u-.2),n,.9,.4,c),d(e*(l-.2),0,0,.4,.9,r,c);let t=0;for(let r of ff(n-3,5))for(let n of[-1,1])e.add(new Ui(1.1,0),tf().makeRotationY(t).setPosition(r,1,n*(u-1.5)),X(sf[t++%4]));break}case`solar`:for(let t of ff(r-2,2.6))e.add(new ni(n,.12,1.9),tf().makeRotationX(.35).setPosition(0,.8,t),X(`#7d9ab8`));for(let e of ff(n-1,4))d(e,0,0,.2,.5,r,`#a5a3a6`);break;case`pergola`:for(let e of[-l+.3,l-.3])for(let t of ff(r-.6,4))d(e,0,t,.35,2.7,.35,c);for(let e of[-u+.3,u-.3])d(0,2.7,e,n,.3,.3,c);for(let e of ff(n-.4,1.1))d(e,2.95,0,.22,.25,r,c);break;case`tank`:for(let e of[-1,1])for(let t of[-1,1])d(e,0,t,.2,1.3,.2,`#a5a3a6`);d(0,1.2,0,2.6,.15,2.6,`#a5a3a6`),lf(e,0,1.3,0,1.05,1.15,1.9,10,`#5a5b60`);break;case`mantapa`:{let t=X(c).lerp(X(`#ffffff`),.35);d(0,0,0,n,1,r,c),d(0,0,u+.7,Math.min(5,n*.4),.5,1.4,c);let i=ff(n-1.6,3.6),a=ff(r-1.6,3.6);for(let e of i)for(let t of a)d(e,1,t,.7,3.7,.7,nf),d(e,4.3,t,1.2,.4,1.2,nf);cf(e,0,4.7,0,n+1.6,.4,r+1.6,t),d(0,5.1,0,n-.6,1.3,r-.6,c);for(let t of ff(n-2,4))for(let n of[-1,1])e.add(new Gi(.75,8,4,0,6.2832,0,1.5708),tf().makeTranslation(t,6.4,n*(u-1)),X(nf));break}case`gopuram`:{let t=hf(a),o=s-2.2;d(0,0,0,n,4.6,r,nf);for(let e of[-1,1]){d(0,0,e*u,n*.3,3.6,.3,af);for(let t of[-.36,.36])d(t*n,.4,e*u,n*.07,3.8,.5,`#f8f1e2`)}d(0,4.6,0,n+.7,.5,r+.7,`#f8f1e2`);let c=i,l=(o-5.1)/c,f=5.1;for(let e=0;e<c;e++){let i=1-(e+.4)/c*.46,a=n*.93*i,o=r*.9*i,s=t[e%t.length];d(0,f,0,a,l*.74,o,s),d(0,f+l*.74,0,a+.5,l*.26,o+.5,t[(e+2)%t.length]);let u=Math.max(3,Math.round(a/2.1)|1);for(let n=0;n<u;n++){let r=(n-(u-1)/2)*a/u;for(let i of[-1,1])d(r,f,i*(o/2+.12),a/u*.52,l*.6,.4,n===(u-1)/2?af:t[(e+n+1)%t.length])}f+=l}let p=n*.5,m=r*.24;e.add(new ri(m,m,p,12,1,!1,0,Math.PI),tf().makeRotationZ(Math.PI/2).setPosition(0,f,0),X(t[1%t.length]));for(let t of ff(p*.8,1.5))mf(e,t,f+m-.1,0,.5);break}case`shikhara`:{let t=hf(a),s=0,c=o.fh;for(let e=0;e<i;e++){let a=1-(e/i)**1.6*.66;d(0,s,0,n*a,c*.8,r*a,t[e%t.length]),d(0,s+c*.8,0,n*a+.4,c*.2,r*a+.4,`#f8f1e2`);for(let e of[-1,1])d(0,s,e*r*a/2,n*a*.34,c*.8,.6,nf),d(e*n*a/2,s,0,.6,c*.8,r*a*.34,nf);s+=c}let l=Math.min(n,r)*.19;lf(e,0,s,0,l*1.25,l*1.25,.7,14,nf),mf(e,0,s+.7,0,Math.min(1,l*.75));break}case`kalasha`:mf(e,0,0,0,1.1);break;case`flag`:d(0,0,0,2.4,.9,2.4,nf),lf(e,0,.9,0,.22,.34,11.6,8,rf);for(let e=0;e<3;e++)d(.7,10.3+e*.75,0,1.7-e*.3,.16,.5,rf);break;case`wall`:{let e=Math.min(14,n*.36),t=(n-e)/2,i=(e,t,n,r)=>{let i=Math.max(1,Math.round(n/2));for(let o=0;o<i;o++){let s=(o+.5)/i*n-n/2;d(r?e+s:e,0,r?t:t+s,r?n/i:.5,2.5,r?.5:n/i,o%2?`#fdfaf2`:a===1?`#e39a86`:c)}d(e,2.5,t,r?n:.8,.4,r?.8:n,`#f8f1e2`)};i(0,-u+.25,n,!0),i(-l+.25,0,r-1,!1),i(l-.25,0,r-1,!1),i(-l+t/2,u-.25,t,!0),i(l-t/2,u-.25,t,!0);for(let t of[-1,1])d(t*e/2,0,u-.25,1,3.4,1,`#f8f1e2`);break}case`kalyani`:{let t=X(c);for(let i=0;i<4;i++){let a=i*1.1,o=1.1-i*.24;for(let s of[-1,1])cf(e,0,0,s*(u-a-.55),n-a*2,o,1.1,t.clone().multiplyScalar(1-i*.07)),cf(e,s*(l-a-.55),0,0,1.1,o,r-a*2-2.2,t.clone().multiplyScalar(1-i*.07))}let i=l-4.4,a=u-4.4;e.poly([[-i,-a],[i,-a],[i,a],[-i,a]],[],.16,X(`#a5d0e4`)),Math.min(i,a)>3&&(d(0,.1,0,2.6,1.2,2.6,nf),d(0,1.3,0,1.8,2,1.8,c),mf(e,0,3.3,0,.6));break}case`steps`:{let e=Math.max(2,i*3);for(let t=0;t<e;t++)d(0,0,u-(t+.5)*r/e,n,s*(t+1)/e,r/e,X(c).multiplyScalar(t%2?.95:1));break}case`porch`:for(let e of ff(n-.8,4))d(e,0,u-.5,.5,3.5,.5,`#f8f1e2`);d(0,3.5,0,n,.5,r,c);break;case`row`:for(let t of ff(n-1.2,3.2))d(t,0,0,1.2,.4,Math.min(1.4,r),c),lf(e,t,.4,0,.42,.5,4,8,c),d(t,4.2,0,1.1,.3,Math.min(1.3,r),c);d(0,4.5,0,n,.7,r,c);break;case`arch`:{let e=n*.2;for(let t of[-1,1])d(t*(l-e/2),0,0,e,5,r,c);let t=l-e;for(let e=0;e<10;e++){let n=(e+.5)/10*Math.PI,i=Math.cos(n)*t,a=5+Math.sin(n)*Math.min(t,2.2);d(i,a,0,t*2/10*1.35,7.2-a,r,c)}d(0,7.2,0,n+.8,.8,r+.6,`#f8f1e2`);break}case`canopy`:{let t=Math.max(2,Math.round(n/1.2));for(let i=0;i<t;i++)e.add(new ni(n/t,.14,r*1.05),tf().makeRotationX(.24).setPosition((i+.5)/t*n-l,3,0),X(i%2?`#fdfcf8`:c));for(let e of[-l+.2,l-.2])d(e,0,u-.2,.16,2.7,.16,`#a5a3a6`);break}case`sign`:for(let e of[-l*.7,l*.7])d(e,0,0,.2,1,.2,af);d(0,1,0,n,2,.35,c);for(let e of[-1,1])for(let t=0;t<4;t++)d((t-1.5)*n*.19,1.6,e*.2,n*.13,.8,.1,t%2?af:`#fdfcf8`);break;case`lawn`:e.poly([[-l,-u],[l,-u],[l,u],[-l,u]],[],.1,X(`#cfe2a6`));break;case`paving`:{e.poly([[-l,-u],[l,-u],[l,u],[-l,u]],[],.098,X(c).lerp(X(`#ffffff`),.35));let t=ff(n,4),i=ff(r,4);for(let n=1;n<t.length;n++)for(let r=1;r<i.length;r++)(n+r)%2&&e.poly([[t[n-1],i[r-1]],[t[n],i[r-1]],[t[n],i[r]],[t[n-1],i[r]]],[],.1,X(c).lerp(X(`#ffffff`),.5));break}case`deck`:{let e=Math.max(2,Math.round(+r));for(let t=0;t<e;t++)d(0,0,(t+.5)/e*r-u,n,.5,r/e,X(c).multiplyScalar(t%2?.93:1));break}case`pond`:{let t=e=>Array.from({length:26},(t,n)=>{let r=n/26*6.283,i=e*(.92+.08*Math.sin(r*3+1));return[Math.cos(r)*l*i,Math.sin(r)*u*i]});e.poly(t(1),[],.12,X(`#ead9b4`)),e.poly(t(.88),[],.16,X(`#a5d0e4`));break}case`bed`:{d(0,0,0,n,.4,r,`#c9a98c`);let t=0;for(let i of n>2?ff(n-1.2,1.5):[0])for(let n of r>2?ff(r-1.2,1.5):[0])e.add(new Ui(.62,0),tf().makeRotationY(t).setPosition(i,.7,n),X([`#eda07f`,`#b3d187`,`#eeb4c9`,`#f3d36f`,`#9cc270`][t++*7%5]));break}case`hedge`:d(0,0,0,n,1.4,r,`#9cc270`);break;case`rain`:case`palm`:case`bloom`:df(e,t,0,0,0,t===`rain`?1.15:1);break;case`bench`:d(0,.4,0,2.4,.14,.8,of),d(0,.5,-.4,2.4,.7,.12,of);for(let e of[-1,1])d(e*.9,0,0,.16,.4,.7,af);break;case`lamp`:lf(e,0,0,0,.1,.16,3.7,6,af),e.add(new Gi(.42,8,6),tf().makeTranslation(0,4,0),X(`#fff1c4`));break;case`fountain`:{let t=(t,n,r,i)=>e.add(new ri(1,1,r,18),tf().makeScale(l*t,1,u*t).setPosition(0,n+r/2,0),X(i));t(1,0,.8,c),t(.86,.3,.56,`#a5d0e4`),t(.16,.8,1,c),t(.42,1.6,.25,c),t(.36,1.7,.22,`#cfe6f0`),lf(e,0,1.8,0,.1,.3,.9,6,`#cfe6f0`);break}}}var _f=new Map,vf=e=>{let t=e.a%2,n=t?e.d:e.w,r=t?e.w:e.d,i=[e.k,n,r,e.n,e.c].join(),a=_f.get(i);return a||(_f.size>400&&_f.clear(),_f.set(i,a=new Il),gf(a,e.k,n,r,e.n,e.c)),a};function yf(e,t,n){let r=vf(t),i=e.count,[a,o]=[[1,0],[0,1],[-1,0],[0,-1]][t.a];for(let i=0;i<r.count;i++){let s=r.p[i*3],c=r.p[i*3+2],l=r.n[i*3],u=r.n[i*3+2];e.p.push(t.x+s*a+c*o,n+r.p[i*3+1],t.z-s*o+c*a),e.n.push(l*a+u*o,r.n[i*3+1],-l*o+u*a)}for(let t of r.c)e.c.push(t);for(let t of r.x)e.x.push(t);for(let t of r.i)e.i.push(t+i)}function bf(e){let t=new Il,{y:n}=pd(e);return e.forEach((e,r)=>yf(t,e,n[r]+r*.003)),t}function xf(e,t=new Il){let n=(e,n,r,i,a,o,s,c,l=.4)=>uf(t,e,r,n,i,a,o,s,c,l),r=Hd[e],i=e=>t.box(0,.05,0,r.w,.14,r.d,0,X(e)),a=(e,n,r,i=``)=>df(t,i===`#eeb4c9`?`bloom`:`rain`,e,0,n,r*.8);if(e===`tree`)a(0,0,1.4);else if(e===`park`)i(`#bfd898`),t.box(0,.1,0,r.w,.14,2.4,0,X(`#e9d7b2`)),t.box(0,.1,0,2.4,.14,r.d,0,X(`#e9d7b2`)),t.add(new ri(4,4.3,.9,14),new J().makeTranslation(0,.5,0),X(`#d8cbb8`)),t.add(new ri(3.4,3.4,1,14),new J().makeTranslation(0,.6,0),X(`#a5d0e4`)),[[-13,-9,1.3],[13,9,1.4],[-13,9,1],[13,-9,1.1],[-7,-10,.9],[7,10,.9]].forEach(([e,t,n],r)=>a(e,t,n,r%3==1?`#eeb4c9`:`#9cc270`));else if(e===`lake`){i(`#bfd898`);let e=e=>Array.from({length:22},(t,n)=>{let i=n/22*6.283,a=e*(1+.08*Math.sin(i*3));return[Math.cos(i)*r.w*.44*a,Math.sin(i)*r.d*.42*a]});t.poly(e(1),[],.22,X(`#e6cf9b`)),t.poly(e(.9),[],.26,X(`#a5d0e4`)),a(-19,-13,.9),a(19,13,1),a(18,-13,.8,`#eda07f`)}else if(e===`house`)i(`#d3e2ae`),n(0,0,.2,10,4.2,8,`#f1e3c8`,0),t.add(new ii(7.6,3.4,4),new J().makeRotationY(.7854).premultiply(new J().makeScale(1.05,1,.84)).setPosition(0,6.1,0),X(`#c65f3d`)),t.box(0,.2,4.9,5,2.8,1.8,0,X(`#e9b892`));else if(e===`flats`)i(`#cfc2b0`),n(-6,0,.2,12,26,13,`#f4e3cb`,1,.2),n(6.5,0,.2,12,32,13,`#fdf8ee`,1,.7),t.box(.2,.2,0,1.6,27.5,13.6,0,X(`#6f6e73`)),t.box(-6,26.2,-3,9,.3,4,0,X(`#e0a860`)),t.box(-7,26.2,3,7,.5,4,0,X(`#a6cb79`)),t.box(6,32,0,4,2.6,4,0,X(`#eee2cd`)),t.box(-6,26,2,3,2,3,0,X(`#2b2c30`));else if(e===`shops`)i(`#d8cbb8`),[`#e9b892`,`#d9e0c4`,`#f2dcd2`,`#c9dbd8`].forEach((e,r)=>{n(-12+r*8,-1,.2,7.8,6.6+r%2*3.2,8.4,e,0,r/4),t.box(-12+r*8,3,4,7.4,.3,2.4,0,X([`#d3372f`,`#f2c230`,`#2f7d4a`,`#3f86b5`][r]))});else if(e===`office`){i(`#cfc8c0`),n(0,0,.2,25,9,25,`#f1ebdf`,2,.3),n(0,0,9.2,19,62,19,`#dfe6e8`,2,.8),n(0,0,71,12,6,12,`#8b8a8d`,2,.5);for(let e of[-1,1])for(let n of[-1,1])t.box(e*9.4,9.2,n*9.4,2,62.6,2,0,X(`#6f6e73`));t.box(0,9.3,11,22,.3,2.6,0,X(`#e0a860`)),t.box(11,9.3,0,2.6,.3,22,0,X(`#bfd898`))}else if(e===`temple`){i(`#e6cf9b`),t.box(-4,.2,0,13,5,11,0,X(`#f3dfae`)),t.box(-4,5.2,0,14,.8,12,0,X(`#d95f7a`));let e=[`#f2b84b`,`#e2725b`,`#5fb0a5`,`#f3d9a0`,`#7fb7d6`,`#e2725b`],n=.2;e.forEach((e,r)=>{let i=1-r*.13;t.box(7,n,0,7*i,2.7,10*i,0,X(e)),n+=2.7}),t.add(new ri(.9,.9,4,8),new J().makeRotationX(1.5708).setPosition(7,n+.7,0),X(`#e8b93c`)),t.add(new Gi(2.6,8,6),new J().makeTranslation(-6,7,0),X(`#e8b93c`))}return t}var Sf=class e{w;f;g;cars;hide=-1;draft=null;group=new an;placedMeshes=[];overlay;outer;ranges=[];mode=`now`;state;T;N;arrows;dots;J=[];geoPiece=new Map;flat=Cl(new br({vertexColors:!0}),`solid`);outerR=[];constructor(e,t,n,r){this.w=e,this.f=t,this.g=n,this.cars=r,this.N=new gu(e.net),e.scene.add(this.group);let i=new Il,a=[70,60,46,30,20];e.net.edges.forEach((e,t)=>{if(e[6])return;let n=i.count;i.ribbon(this.N.lines[t],a[Math.min(4,e[2])],-29.5-e[2]*.1,X(`#fff`)),this.outerR[t]=[n,i.count]}),this.outer=new Mr(i.geo(),this.flat),this.outer.frustumCulled=!1,e.scene.add(this.outer),this.dots=new Wr(new ri(4.2,4.2,.5,16),Cl(new br({color:`#2b7de0`}),`solid`),6e3),this.dots.frustumCulled=!1,this.dots.visible=!1,e.scene.add(this.dots)}inside(e){let t=this.w.b;return e[0]>t[0]&&e[0]<t[2]&&e[1]>t[1]&&e[1]<t[3]}apply(){let e=this.state=this.g.derive(this.w.net,this.w.byId),t=this.w,n=Zd(this.g.steps);t.pins=t.tilesFor(n.pts,n.streets,n.loose?Xd:void 0);let r=this.T=Mu(this.N,e.roads,e.edgeOps,e.turns);t.setGone(e.gone),t.restoreTrees();for(let e of[...this.group.children])this.group.remove(e),e.userData.shared||e.geometry?.dispose();this.placedMeshes=[];let i=new Il,a=X(Fu),o=X(Pu),s=e=>!!e.kind,c=(e,t)=>Math.max(0,...(r.legs.get(e)||[]).filter(e=>e!==t).map(e=>r.E[e].w/2)),l=(e,n)=>{let r=e.map(e=>e[0]),i=e.map(e=>e[1]);t.clearTrees((t,r)=>e.some((i,a)=>a>0&&kl(t,r,e[a-1],i)<n),[Math.min(...r)-n,Math.min(...i)-n,Math.max(...r)+n,Math.max(...i)+n])};for(let e of r.ripped){if(s(e))continue;let n=c(e.a,e.i),r=c(e.b,e.i),a=Fl(e.line),o=n?n+.4:0,l=a-(r?r+.4:0);if(l-o<1)continue;let u=fu(e.line,o,l);for(let a of Pl(u,t.b))if(i.ribbon(a,e.w+4.8,.212,X(Nu)),n||i.disc(e.line[0][0],e.line[0][1],e.w/2+2.4,.212,X(Nu)),!r){let t=e.line[e.line.length-1];i.disc(t[0],t[1],e.w/2+2.4,.212,X(Nu))}}for(let e of r.paths){i.ribbon(e.line,4.4,.118,X(`#cdb48c`)),i.ribbon(e.line,3.2,.124,X(`#f0dfbd`));for(let t of[e.line[0],e.line[e.line.length-1]])i.disc(t[0],t[1],1.6,.124,X(`#f0dfbd`));l(e.line,2.6);let n=Fl(e.line);for(let r=14;r<n-6;r+=26){let[n,a,o]=t.at(e.line,r);i.box(n-Math.sin(o)*2.6,0,a+Math.cos(o)*2.6,.28,3.6,.28,o,X(`#5a4a44`)),i.box(n-Math.sin(o)*2.6,3.5,a+Math.cos(o)*2.6,.9,.4,.9,o,X(`#ffe9b0`))}}for(let e of r.act){let n=r.E[e];if(s(n)){n.kind===`fly`?this.flyover(i,n):n.kind===`under`?this.underpass(i,n):(i.ribbon(n.line,n.w+4.4,.1,o),i.ribbon(n.line,n.w,.22,a,0,[n.lanes,+!!n.ow]));for(let e of n.surf)l(e,n.w/2+3.4)}else if(n.lanes!==n.lanes0)for(let e of Pl(n.line,t.b))i.ribbon(e,n.w+4.4,.13,o),i.ribbon(e,n.w,.215,a,0,[n.lanes,+!!n.ow]);n.walk?this.walking(i,n):n.shut&&this.barrier(i,n)}let u=new Set;for(let e of r.act){let n=r.E[e];if(s(n)&&n.ground){for(let e of[n.a,n.b]){let t=r.legs.get(e),n=r.pos(e),s=Math.max(...t.map(e=>r.E[e].w/2));u.has(e)||(u.add(e),i.disc(n[0],n[1],s+2.2,.101,o,18),i.disc(n[0],n[1],s+.1,.224,t.every(e=>r.E[e].walk)?X(`#f0dcc0`):a,18))}if(!n.walk)for(let a of[n.a,n.b]){if(r.legs.get(a).length<3||n.len<26)continue;let o=c(a,e)+2.6,s=a===n.a?o:n.len-o,[l,u,d]=t.at(n.line,s),f=Math.floor(n.w/1.1);for(let e=0;e<f;e++){let t=(e-(f-1)/2)*1.1,n=l-Math.sin(d)*t,r=u+Math.cos(d)*t,a=Math.cos(d)*1.3,o=Math.sin(d)*1.3,s=-Math.sin(d)*.28,c=Math.cos(d)*.28;i.poly([[n-a-s,r-o-c],[n+a-s,r+o-c],[n+a+s,r+o+c],[n-a+s,r-o+c]],[],.232,X(`#f3efe4`))}}}}for(let e of r.bans.keys()){let t=r.pos(e);i.disc(t[0],t[1],2.7,.5,X(`#d3222a`),18),i.disc(t[0],t[1],1.9,.52,X(`#ffffff`),18);let n=1.25,a=.4;i.poly([[t[0]-n-a,t[1]-n+a],[t[0]-n+a,t[1]-n-a],[t[0]+n+a,t[1]+n-a],[t[0]+n-a,t[1]+n+a]],[],.54,X(`#d3222a`))}if(i.count){let e=new Mr(i.geo(),t.road);e.castShadow=e.receiveShadow=!0,this.group.add(e)}for(let n of e.placed){if(n.dead||n.n===this.hide)continue;let e;n.parts?e=bf(n.parts).geo():(e=this.geoPiece.get(n.k),e||this.geoPiece.set(n.k,e=xf(n.k).geo()));let r=new Mr(e,t.facade);r.position.set(n.x,0,n.z),r.rotation.y=-n.r,r.castShadow=r.receiveShadow=!0,r.userData={shared:!n.parts,n:n.n,k:n.k},this.group.add(r),this.placedMeshes.push(r),n.k!==`tree`&&this.trees(n)}this.draft&&this.trees(this.draft),this.f.update(r.mods,e.zones),this.join(),this.cars.setPaths(this.paths()),this.show&&this.buildOverlay(),this.focus(this.eye[0],this.eye[1],this.eye[2],!0)}paths(){let e=[];for(let t of this.T.act){let n=this.T.E[t];n.surf.length&&(e[t]=id.path(n.line,n.w,n.lanes,n.ow!==0,n.kind?n.y:void 0,n.hide))}return e}join(){let e=this.T;this.J=[...e.legs].filter(([,t])=>t.some(t=>e.E[t].surf.length&&e.E[t].cls<=6)).map(([t])=>({n:t,p:e.pos(t)})).filter(e=>this.inside(e.p))}using=null;streets(e,t,n){let r=this.w.streetsNear(e,t,n,this.using);if(!r)return!1;this.using=r;let i=this.N.out,a=new Map;if(this.N.out=new Map([...r].flatMap(e=>[...this.w.smalls(e)])),i.size===this.N.out.size&&[...i.keys()].every(e=>this.N.out.has(e)))return!1;for(let e of this.T.act)e>=this.N.n0&&a.set(e,this.T.E[e].parent);if(!ju(this.T,this.N))return this.apply(),!0;let o=this.N.n0+this.T.mods.front,s=new Map;for(let e of this.T.act)e>=o&&s.set(this.T.E[e].parent,e);return this.f.swap(this.T.mods),this.join(),this.cars.setPaths(this.paths(),e=>e<o?e:s.get(a.get(e))??-1),this.show&&this.buildOverlay(),this.focus(this.eye[0],this.eye[1],this.eye[2],!0),!0}eye=[0,0,1500];focus(e,t,n,r=!1){let[i,a,o]=this.eye;if(!r&&Math.hypot(e-i,t-a)<o*.25&&n<o*1.3&&n>o*.5)return;this.eye=[e,t,n],this.cars.focus(e,t,Math.min(n,3200)),!r&&this.show&&!this.far&&this.buildOverlay();let s=Math.min(2600,n),c=new J,l=this.J.filter(n=>Math.abs(n.p[0]-e)<s&&Math.abs(n.p[1]-t)<s).slice(0,6e3);this.dots.count=l.length,l.forEach((e,t)=>this.dots.setMatrixAt(t,c.makeTranslation(e.p[0],.7,e.p[1]))),this.dots.instanceMatrix.needsUpdate=!0,this.buildArrows(e,t,s)}flyover(e,t){let n=t.line,r=X(`#e4e1dc`),i=t.y,a=t.w/2;e.ribbon(n,t.w,i,X(Fu),0,[t.lanes,+!!t.ow]);let o=0,s=40;for(let c=1;c<n.length;c++){let l=n[c-1],u=n[c],d=Math.hypot(u[0]-l[0],u[1]-l[1]),f=Math.atan2(u[1]-l[1],u[0]-l[0]),p=i(o+d/2),m=(l[0]+u[0])/2,h=(l[1]+u[1])/2,g=Math.atan2(i(o+d)-i(o),d),_=(t,n,r,i,a)=>e.add(new ni(d+.5,r,i),new J().makeRotationY(-f).multiply(new J().makeRotationZ(g)).setPosition(m-Math.sin(f)*t,n,h+Math.cos(f)*t),a);p>.8&&_(0,p-.72,1.3,t.w+.2,r),_(-a-.2,p+.35,.9,.35,X(`#f2c230`)),_(a+.2,p+.35,.9,.35,X(`#f2c230`)),o>s&&p>3&&(s=o+28,e.box(m,0,h,2.2,p-1.2,3.4,f,X(`#d3cfc9`))),o+=d}}underpass(e,t){let n=X(Fu),r=X(`#3a3940`),i=X(`#bfb6ab`),a=Fl(t.line),o=du(a),s=t.w/2;for(let c of[0,1]){e.ribbon(c?fu(t.line,a-o,a):fu(t.line,0,o),t.w+3,.1,X(Pu));for(let l=0;l<7;l++){let u=o*l/7,d=o*(l+1)/7,f=c?fu(t.line,a-d,a-u):fu(t.line,u,d);e.ribbon(f,t.w,.221,n.clone().lerp(r,((l+.5)/7)**1.4),0,[t.lanes,+!!t.ow]);let p=f[Math.floor(f.length/2)],m=f[0],h=f[f.length-1],g=Math.atan2(h[1]-m[1],h[0]-m[0]),_=Math.hypot(h[0]-m[0],h[1]-m[1])+.3;if(f.length>2?p[0]:(m[0]+h[0])/2,f.length>2?p[1]:(m[1]+h[1])/2,l>1)for(let t of[-1,1])e.box((m[0]+h[0])/2-Math.sin(g)*t*(s+.5),0,(m[1]+h[1])/2+Math.cos(g)*t*(s+.5),_,.5+l*.32,.7,g,i)}let[l,u,d]=this.w.at(t.line,c?a-o:o),f=Math.cos(d)*(c?-1:1),p=Math.sin(d)*(c?-1:1);e.box(l+f*2.2,0,u+p*2.2,4,5,t.w+3,d,i),e.box(l+f*.16,.22,u+p*.16,.3,3.9,t.w-.6,d,r),e.box(l+f*2.2,5,u+p*2.2,4.4,.5,t.w+3.6,d,X(`#f2c230`))}}walking(e,t){let n=Fl(t.line);for(let n of Pl(t.line,this.w.b))e.ribbon(n,t.w+1,.236,X(`#f0dcc0`)),e.ribbon(n,t.w*.34,.24,X(`#e3b48f`));for(let r=9;r<n-6;r+=17){let[n,i,a]=this.w.at(t.line,r);if(!this.inside([n,i]))continue;let o=(Math.round(r/17)%2?1:-1)*t.w*.34,s=n-Math.sin(a)*o,c=i+Math.cos(a)*o;e.box(s,.2,c,2.6,.7,1.5,a,X(`#b9764f`)),e.add(new Ui(1.25,0),new J().makeTranslation(s,1.6,c),X(Math.round(r/17)%3?`#a6cb79`:`#eeb4c9`))}}barrier(e,t){if(!t.surf.length)return;let n=t.w+2,r=Fl(t.line);for(let i of[Math.min(8,r*.3),r-Math.min(8,r*.3)]){let[r,a,o]=this.w.at(t.line,i);if(!this.inside([r,a]))continue;let s=t.kind?t.y(i):.2;for(let t=0;t<6;t++){let i=(t-2.5)*n/6;e.box(r-Math.sin(o)*i,s+.7,a+Math.cos(o)*i,.9,1.6,n/6,o,X(t%2?`#d3222a`:`#ffffff`))}}}wide=!1;far=!1;show=!0;buildOverlay(){this.overlay&&(this.w.scene.remove(this.overlay),this.overlay.geometry.dispose());let e=new Il,t=this.N.n0;this.ranges=[];let n=this.mode===`change`?2:1,r=[4.6,4.6,4.4,3.6,2.8,1.9,1.3],i=this.mode===`before`,[a,o,s]=this.eye,c=s*1.35,l=e=>this.far||!e||e[0]<a+c&&e[2]>a-c&&e[1]<o+c&&e[3]>o-c,u=e=>!this.far||e<4,d=this.w.net.main??t,f=new Set(this.T.mods.wake),p=e=>e<d||f.has(e)||this.f.seen(2*e)||this.f.seen(2*e+1),m=i?this.N.core.filter(e=>u(this.w.net.edges[e][2])&&l(this.N.box[e])&&p(e)&&!(this.w.net.edges[e][7]&2)).map(e=>{let t=this.w.net.edges[e];return{i:e,c:t[2],W:ou(t[2],t[3]),ow:t[4],surf:[this.N.lines[e]],y:null}}):this.T.act.map(e=>this.T.E[e]).filter(e=>e.surf.length&&!e.walk&&!e.shut&&(!!e.kind||u(e.cls)&&l(this.N.boxOf(e.parent))&&p(e.parent))).map(e=>({i:e.i,c:e.kind?Math.min(3,e.cls+1):e.cls,W:e.w,ow:e.ow,surf:e.surf,y:e.kind===`fly`?e.y:null}));for(let{i,c:a,W:o,ow:s,surf:c,y:l}of m)for(let u=0;u<2;u++){let d=e.count,f=this.wide&&a<7-(n>1?0:2)?r[a]*(this.far?7:2.8):Math.min(r[a]*n,o*(n>1?.5:.42)),p=s?0:(u?1:-1)*(this.wide?f/2:o*.25);for(let n of c)for(let r of i<t||!l?Pl(n,this.w.b):[n])e.ribbon(r,f,l?e=>l(e)+.15:i<t?.3:.31,X(`#fff`),p);this.ranges[i*2+u]=[d,e.count]}e.count||e.disc(0,0,.01,-50,X(`#fff`)),this.overlay=new Mr(e.geo(),this.flat),this.overlay.frustumCulled=!1,this.overlay.visible=this.show,this.w.scene.add(this.overlay),this.paint()}static ramp=[`#b3202c`,`#e0483a`,`#f08b36`,`#f6c544`,`#8cc152`,`#3da35d`].map(X);heat(t,n){let r=Math.max(0,Math.min(.999,(t-.18)/.7))*5,i=r|0;return n.copy(e.ramp[i]).lerp(e.ramp[i+1],r-i)}paint(){let e=this.f,t=new fn,n=X(`#cfc6bb`),r=X(`#d3222a`),i=X(`#2677c9`),a=(t,a)=>{let o=e.v[t]||0,s=e.v0[t]||0;if(this.mode===`change`){let e=o-s,t=Math.abs(e)>Math.max(100,s*.12);return a.copy(n),t&&a.lerp(e>0?r:i,Math.min(1,.45+Math.abs(e)/600)),t}let c=this.mode===`now`,l=c?o:s;return this.heat(l>5||e.seen(t)?e.ratio(t,c):1,a),c?!!e.arcs.on[t]:!!e.arcs0.on[t]},o=this.overlay.geometry.getAttribute(`color`),s=this.overlay.geometry.getAttribute(`position`),c=o.array,l=this.overlay.userData.y||=Float32Array.from({length:s.count},(e,t)=>s.getY(t));this.ranges.forEach((e,n)=>{let r=a(n,t);for(let n=e[0];n<e[1];n++)c[n*3]=t.r*255,c[n*3+1]=t.g*255,c[n*3+2]=t.b*255,s.array[n*3+1]=r?l[n]:-5}),o.needsUpdate=s.needsUpdate=!0;let u=this.outer.geometry.getAttribute(`color`),d=u.array,f=new fn,p=X(`#ffffff`);this.outerR.forEach((t,n)=>{let r=e.v[n*2]>e.v[n*2+1]?n*2:n*2+1;a(r,f),f.lerp(p,.45);for(let e=t[0];e<t[1];e++)d[e*3]=f.r*255,d[e*3+1]=f.g*255,d[e*3+2]=f.b*255}),u.needsUpdate=!0}buildArrows(e,t,n){this.arrows&&(this.w.scene.remove(this.arrows),this.arrows.geometry.dispose());let r=new Il;for(let i of this.T.act){let a=this.T.E[i],o=a.ow!==a.ow0;if(!(!a.ow||a.cls>6||a.walk||a.shut||Math.abs(a.line[0][0]-e)>n||Math.abs(a.line[0][1]-t)>n))for(let e of a.surf){let t=Fl(e),n=Math.max(1,Math.round(t/70)),i=o?1.7:1;for(let s=0;s<n;s++){let[c,l,u]=this.w.at(e,t*(s+.5)/n);if(!this.inside([c,l]))continue;let d=a.ow<0?u+Math.PI:u,f=Math.cos(d),p=Math.sin(d),m=a.kind===`fly`?a.y(t*(s+.5)/n)+.3:.36,h=(e,t)=>[c+e*i*f-t*i*p,l+e*i*p+t*i*f];r.poly([h(-3,-.35),h(.6,-.35),h(.6,-1.2),h(3,0),h(.6,1.2),h(.6,.35),h(-3,.35)],[],m,X(o?`#ffc917`:`#ffffff`))}}}r.count||r.disc(0,0,.01,-50,X(`#fff`)),this.arrows=new Mr(r.geo(),this.flat),this.w.scene.add(this.arrows)}trees(e){for(let t of Wd(e)){if(!t.low||t.flat)continue;let e=t.ring.map(e=>e[0]),n=t.ring.map(e=>e[1]);this.w.clearTrees((e,n)=>Ol(t.ring,e,n),[Math.min(...e),Math.min(...n),Math.max(...e),Math.max(...n)])}}blocked(e,t,n,r){return this.blockedRing(ef(e,t,n,r),{})}blockedRing(e,t){let n=this.w.b;if(e.some(e=>e[0]<n[0]||e[0]>n[2]||e[1]<n[1]||e[1]>n[3]))return`Outside the map`;let r=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),i=Math.max(2,Math.min(30,Math.ceil(r(e[0],e[1])/4))),a=Math.max(2,Math.min(30,Math.ceil(r(e[1],e[2])/4))),o=[],s=(e[0][0]+e[2][0])/2,c=(e[0][1]+e[2][1])/2,l=r(e[0],e[2])/2;for(let t=0;t<=i;t++)for(let n=0;n<=a;n++){let r=t/i,s=n/a,c=t=>(e[0][t]*(1-r)+e[1][t]*r)*(1-s)+(e[3][t]*(1-r)+e[2][t]*r)*s;o.push([c(0),c(1)])}let u=t=>o.some(e=>Ol(t,e[0],e[1]))||t.some(t=>Ol(e,t[0],t[1]));if(this.w.near(s,c,l+30).some(e=>u(e.ring)))return`Clear the building first`;for(let e of this.state.placed)if(!(e.dead||e.n===t.not||Math.hypot(e.x-s,e.z-c)>l+300)&&Wd(e).some(e=>u(e.ring)))return`Something is already here`;let d=(e,t)=>o.some(n=>e.some((r,i)=>i>0&&kl(n[0],n[1],e[i-1],r)<t));if(t.road!==!1)for(let e of this.roadAt(s,c,l+12)){let t=this.T.E[e];if(t.surf.some(e=>d(e,t.w/2+1)))return`Too close to a road`}return t.road!==!1&&t.path!==!1&&this.T.paths.some(e=>d(e.line,1.8))?`A footpath runs here`:null}roadAt(e,t,n){let r=[];for(let i of this.T.act){let a=this.T.E[i],o=a.kind?void 0:this.N.boxOf(a.parent);if(o&&(e<o[0]-n-20||e>o[2]+n+20||t<o[1]-n-20||t>o[3]+n+20))continue;let s=1e9;for(let n of a.surf)for(let r=1;r<n.length;r++)s=Math.min(s,kl(e,t,n[r-1],n[r]));s-=a.w/2,s<n&&r.push([s,i])}return r.sort((e,t)=>e[0]-t[0]).map(e=>e[1])}pathAt(e,t,n){let r=-1,i=n+1.6;for(let n of this.T.paths){let a=pu(n.line,e,t).d;a<i&&(i=a,r=n.n)}return r}snap(e,t,n,r=-1){let i=n,a=null;for(let n of this.J){if(r>=0&&this.T.legs.get(n.n).every(e=>this.T.E[e].parent===r))continue;let o=Math.hypot(n.p[0]-e,n.p[1]-t);o<i&&(i=o,a=n.p)}if(a)return{p:a,to:`junction`,name:``};for(let i of this.roadAt(e,t,n*.5)){let n=this.T.E[i];if(!(!n.ground||n.parent===r||n.cls>6))return{p:pu(n.line,e,t).p,to:`street`,name:this.nameOf(n)}}return{p:[e,t],to:`free`,name:``}}junctionAt(e,t,n){let r=null,i=n;for(let n of this.J){let a=Math.hypot(n.p[0]-e,n.p[1]-t);a<=i&&this.T.legs.get(n.n).filter(e=>this.T.E[e].cls<=6&&!this.T.E[e].walk&&!this.T.E[e].shut).length>2&&(i=a,r=n)}return r}pieceOn(e,t){for(let n of this.state.placed)if(!(n.dead||n.k===`tree`))for(let r of Wd(n)){if(!r.low)continue;let i=r.ring,a=i.flatMap((e,t)=>{let n=i[(t+1)%4],r=Math.max(1,Math.ceil(Math.hypot(e[0]-n[0],e[1]-n[1])/6));return Array.from({length:r},(t,i)=>[e[0]+(n[0]-e[0])*i/r,e[1]+(n[1]-e[1])*i/r])});if(e.some(e=>e.some((n,r)=>Ol(i,n[0],n[1])||r>0&&a.some(i=>kl(i[0],i[1],e[r-1],n)<t))))return Ud(n).name.toLowerCase()}return null}nameOf(e){return e.kind?`Your `+au[e.kind].name.toLowerCase():e.name||`Unnamed street`}shape(e,t){let n=lu(t),r=Fl(n),i=du(r);return{line:n,len:r,w:au[e].w,surf:e===`under`?[fu(n,0,i),fu(n,r-i,r)]:[n],y:e===`fly`?uu(r):null}}street(e){let t=this.T,n=t.E,r=n[e],i=new Map([[e,1]]),a=e=>r.kind?e.parent===r.parent:!!r.name&&e.name===r.name&&e.ow0!==0==(r.ow0!==0)&&!e.kind;if(!r.kind&&!r.name)return t.act.filter(e=>n[e].parent===r.parent).map(e=>[e,1]);for(let e of[0,1]){let o=r,s=e?r.b:r.a;for(let r=0;r<90;r++){let r=Su(o,s),c=null,l=.2;for(let e of t.legs.get(s)||[]){if(i.has(e)||!a(n[e]))continue;let t=-Math.cos(Su(n[e],s)-r);t>l&&(l=t,c=n[e])}if(!c)break;i.set(c.i,(e?c.a===s:c.b===s)?1:-1),s=c.a===s?c.b:c.a,o=c}}return[...i]}approaches(e){let t=(this.T.legs.get(e)||[]).map(e=>this.T.E[e]).filter(e=>!e.walk&&!e.shut);return{ins:t.filter(t=>xu(t,t.b===e)),outs:t.filter(t=>xu(t,t.a===e))}}},Cf=e=>Math.round(e*2)/2,wf=class{k;cur=null;pick=-1;hand={t:`piece`,k:`park`};tab=`Ready`;g=new an;knobs=new an;mine=[];turn=0;past=[];drag=null;red;pics=new Map;thumb;before=``;constructor(e){this.k=e,e.S.add(this.g,this.knobs);let t=e.mats.bad.clone();t.depthTest=!1,this.red=Cl(t),this.knobs.renderOrder=6}get open(){return!!this.cur}begin(e,t,n,r=`My building`,i=0){this.cur={x:+e.toFixed(1),z:+t.toFixed(1),r:i,name:r,parts:n},this.past=[],this.before=``,this.pick=n.length-1,this.show()}edit(e){if(this.k.G.visit)return this.k.toast(`Choose “Remix this city” to change it.`);let t=this.k.D.state.placed[e];t?.parts&&!t.dead&&(this.cur={n:e,x:t.x,z:t.z,r:t.r,name:t.name||`My building`,parts:structuredClone(t.parts)},this.before=JSON.stringify([t.name,t.parts]),this.past=[],this.pick=-1,this.k.D.hide=e,this.k.D.apply(),this.hand=null,(this.tab===`Ready`||this.tab===`Mine`)&&(this.tab=`Floors`),this.show())}close(){this.cur=null,this.pick=-1,this.drag=null,this.k.D.hide=-1,this.k.D.draft=null,this.clear(this.g),this.clear(this.knobs),this.k.D.apply(),this.k.redraw(),this.k.refresh()}done(){let e=this.cur;if(!e.parts.length)return this.k.toast(`Add at least one block first.`);let t=this.problem();if(t)return this.k.toast(t);if(e.n!==void 0&&JSON.stringify([e.name,e.parts])===this.before)return this.close();let n=structuredClone(e.parts),r=e.name.trim()||`My building`,i=e.n??this.k.D.state.placed.length;this.k.D.hide=-1,this.k.act(e.n===void 0?{t:`design`,x:e.x,z:e.z,r:e.r,name:r,parts:n}:{t:`redesign`,n:i,name:r,parts:n},`${e.n===void 0?`Built`:`Changed`} ${r}`)?(this.close(),this.k.toast(e.n===void 0?`${r} is built.`:`Changes to ${r} are done.`),this.k.built(i)):this.k.D.hide=e.n??-1}keep(e){this.mine=[structuredClone(e),...this.mine.filter(t=>t.name!==e.name)].slice(0,60),this.k.toast(`Copied “${e.name}”. Find it under Build, Mine.`)}copies(){let e=new Set,t=[];for(let n of[...this.mine,...this.k.D.state.placed.filter(e=>e.parts&&!e.dead).map(e=>({name:e.name||`My building`,parts:e.parts}))]){let r=JSON.stringify(n.parts);e.has(r)||(e.add(r),t.push(n))}return t.slice(0,60)}mark(){this.past.push(JSON.stringify(this.cur.parts)),this.past.length>100&&this.past.shift()}undo(){let e=this.past.pop();if(!e)return this.k.toast(`Nothing more to undo in this building.`);this.cur.parts=JSON.parse(e),this.pick=Math.min(this.pick,this.cur.parts.length-1),this.show()}local(e,t){let n=this.cur;return vd(-n.r,e-n.x,t-n.z)}world(e,t){let n=this.cur,r=vd(n.r,e,t);return[n.x+r[0],n.z+r[1]]}land(e,t,n,r=[0,0]){for(let i of gd(e)){let a=this.k.aim(t,n,i);if(!a)continue;let o=this.local(...a),s=Cf(o[0]+r[0]),c=Cf(o[1]+r[1]),l=md(e,s,c);if(Math.abs(l.y-i)<.01)return{x:s,z:c,on:l.on,y:i}}return null}fresh(e,t,n){let r=Z(e,n.x,n.z,{a:0}),i=sd[e],a=t[n.on];if(a&&!sd[a.k].flat&&a.k!==`deck`){if(i.fit)return{...r,x:a.x,z:a.z,w:Math.min(a.w,i.max),d:Math.min(a.d,i.max)};i.min&&(r.w=Math.min(r.w,Math.max(i.min,a.w)),r.d=Math.min(r.d,Math.max(i.min,a.d)),Math.abs(r.x-a.x)<1.6&&(r.x=a.x),Math.abs(r.z-a.z)<1.6&&(r.z=a.z))}return r}lift(e){let t=this.cur.parts,n=hd(t,e),r=n.map(e=>t[e]);return this.cur.parts=[...t.filter((e,t)=>!n.includes(t)),...r],this.pick=t.length-r.length,r.length}change(e){this.mark(),e(this.cur.parts[this.pick],this.cur.parts),this.show()}size(e,t,n,r,i,a){let o={...e[t]};for(let s of hd(e,t)){let c=e[s],l=sd[c.k];s===t||c.w===o.w&&c.d===o.d&&c.x===o.x&&c.z===o.z&&l.min?(c.w=Math.max(l.min,Math.min(l.max,n)),c.d=Math.max(Math.min(l.min,l.d),Math.min(l.max,r)),c.x=i,c.z=a):(c.x+=i-o.x,c.z+=a-o.z)}}remove(){this.pick<0||(this.mark(),this.cur.parts.splice(this.pick,1),this.pick=-1,this.show())}copy(){if(this.cur.parts.length>=80)return this.k.toast(`A design can hold 80 blocks.`);this.mark();let e={...this.cur.parts[this.pick]};e.x+=e.w+1,this.cur.parts.push(e),this.pick=this.cur.parts.length-1,this.show()}spin(){this.pick>=0?this.change((e,t)=>{let n=e.x,r=e.z;for(let e of hd(t,this.pick)){let i=t[e],a=i.x-n;i.x=n+(i.z-r),i.z=r-a,i.a=(i.a+1)%4,sd[i.k].min&&([i.w,i.d]=[i.d,i.w])}}):(this.cur.r=+((this.cur.r+Math.PI/12)%(Math.PI*2)).toFixed(4),this.show())}problem(){let e=this.cur;for(let t of Wd({k:`custom`,x:e.x,z:e.z,r:e.r,parts:e.parts})){let n=this.k.D.blockedRing(t.ring,{road:t.low,path:t.low&&!t.flat,not:e.n});if(n)return n}return null}hit(e,t){let n=new ao,r=this.k.aim(e,t,0),i=this.k.aim(e,t,100);if(!r||!i)return-1;let a=new K(i[0],100,i[1]),o=new K(r[0],0,r[1]).clone().sub(a).normalize();n.set(a.clone().addScaledVector(o,-400),o),this.g.updateMatrixWorld(!0);let s=n.intersectObjects(this.g.children.filter(e=>e.userData.i!==void 0),!1)[0];return s?s.object.userData.i:-1}knobAt(e,t){let n=null,r=17;for(let i of this.knobList()){let a=this.k.screen(...i.at),o=Math.hypot(a[0]-e,a[1]-t);o<r&&(r=o,n=i)}return n}knobList(){let e=this.cur,t=e?.parts[this.pick],n=[];if(!t)return n;let r=sd[t.k],i=pd(e.parts).y[this.pick];if(r.min)for(let[e,r,a]of[[`x`,1,0],[`-x`,-1,0],[`z`,0,1],[`-z`,0,-1]]){let o=this.world(t.x+r*t.w/2,t.z+a*t.d/2);n.push({m:e,at:[o[0],i+.4,o[1]]})}if(r.ns[1]>r.ns[0]){let e=this.world(t.x,t.z);n.push({m:`n`,at:[e[0],i+dd(t)+1.5,e[1]]})}return n}down(e,t){if(!this.cur||this.hand)return!1;let n=this.knobAt(e,t),r=this.cur.parts;if(n)return this.mark(),this.drag={mode:n.m,off:[0,0],start:structuredClone(r),sy:t,i:this.pick},!0;let i=this.hit(e,t);if(i<0)return!1;let a=pd(r).y[i],o=this.k.aim(e,t,a);if(!o)return!1;let s=this.local(...o);return this.drag={mode:`move`,off:[r[i].x-s[0],r[i].z-s[1]],start:structuredClone(r),sy:t,i},!0}move(e,t){let n=this.drag;if(!n||!this.cur)return;if(n.mode===`move`){n.i>=0&&(this.mark(),this.cur.parts=structuredClone(n.start),this.lift(n.i),n.start=structuredClone(this.cur.parts),n.i=-1);let r=structuredClone(n.start),i=r.slice(0,this.pick),a=this.land(i,e,t,n.off);if(!a)return;let o=r[this.pick],s=i[a.on],c=a.x,l=a.z;s&&(Math.abs(c-s.x)<1.2&&(c=s.x),Math.abs(l-s.z)<1.2&&(l=s.z));let u=c-o.x,d=l-o.z;for(let e=this.pick;e<r.length;e++)r[e].x+=u,r[e].z+=d;this.cur.parts=r}else{let r=structuredClone(n.start),i=r[n.i],a=sd[i.k];if(n.mode===`n`)i.n=Math.max(a.ns[0],Math.min(a.ns[1],i.n+Math.round((n.sy-t)*this.k.perPx()/.8/a.fh)));else{let o=pd(r).y[n.i],s=this.k.aim(e,t,o);if(!s)return;let c=this.local(...s),l=+!n.mode.endsWith(`x`),u=n.mode[0]===`-`?-1:1,d=l?i.d:i.w,f=(l?i.z:i.x)-u*d/2,p=l?Math.min(a.min,a.d):a.min,m=Math.max(p,Math.min(a.max,Math.round((c[l]-f)*u))),h=f+u*m/2;l?this.size(r,n.i,i.w,m,i.x,h):this.size(r,n.i,m,i.d,h,i.z)}this.cur.parts=r}this.show(!1);let r=this.cur.parts[this.pick];r&&this.k.tip(n.mode===`n`?`${r.n} ${sd[r.k].tab===`Temple`?`tiers`:`floors`}`:n.mode===`move`?sd[r.k].name:`${r.w} × ${r.d} m`,e,t)}up(e){let t=this.drag;this.drag=null,this.k.tip(null),t&&(e||(t.mode===`move`?this.pick=t.i:this.past.pop()),this.show())}click(e,t){let n=this.hand;if(!n){this.cur?(this.pick=-1,this.show()):this.k.toast(`Pick something from the list first.`);return}if(n.t===`block`){if(this.cur){if(this.cur.parts.length>=80)return this.k.toast(`A design can hold 80 blocks.`);let r=this.land(this.cur.parts,e,t);if(!r)return;this.mark(),this.cur.parts.push(this.fresh(n.k,this.cur.parts,r)),this.pick=this.cur.parts.length-1}else{let r=this.k.aim(e,t,0);if(!r)return;let i=this.k.D.blockedRing(yd(Z(n.k),r[0],r[1],this.turn),{});if(i)return this.k.toast(i);this.begin(r[0],r[1],[Z(n.k)],`My building`,this.turn)}sd[n.k].rep||(this.hand=null),this.show();return}let r=this.k.aim(e,t,0);if(!r)return;if(n.t===`design`){let e=n.d,t=this.fits(e,r[0],r[1]);if(t)return this.k.toast(t);this.k.act({t:`design`,x:+r[0].toFixed(1),z:+r[1].toFixed(1),r:+this.turn.toFixed(4),name:e.name,parts:structuredClone(e.parts)},`Built ${e.name}`)&&this.k.toast(`${e.name} is built. Click it with Change to edit its blocks.`);return}let i=Hd[n.k],a=this.k.D.blocked(n.k,r[0],r[1],this.turn);if(a)return this.k.toast(a);this.k.act({t:`place`,k:n.k,x:+r[0].toFixed(1),z:+r[1].toFixed(1),r:+this.turn.toFixed(3)},`Built ${i.name.toLowerCase()}`)}fits(e,t,n){for(let r of Wd({k:`custom`,x:t,z:n,r:this.turn,parts:e.parts})){let e=this.k.D.blockedRing(r.ring,{road:r.low,path:r.low&&!r.flat});if(e)return e}return null}hover(e,t,n){let r=this.hand;if(!r){document.getElementById(`view`).style.cursor=this.cur&&(this.knobAt(e,t)||this.hit(e,t)>=0)?`grab`:`default`;return}let i,a=0,o=0,s=.1,c=this.turn,l=null;if(r.t===`block`&&this.cur){let n=this.land(this.cur.parts,e,t);if(!n)return;let u=this.fresh(r.k,this.cur.parts,n),d=this.world(0,0);i=new Il,yf(i,u,n.y),[a,o]=d,c=this.cur.r,s=.05,n.y<5.5&&(l=this.k.D.blockedRing(yd(u,this.cur.x,this.cur.z,c),{path:!sd[u.k].flat,not:this.cur.n}))}else{let n=this.k.aim(e,t,0);if(!n)return;if([a,o]=n,r.t===`piece`)i=xf(r.k),l=this.k.D.blocked(r.k,a,o,c);else{let e=r.t===`block`?[Z(r.k)]:r.d.parts;i=bf(e),l=this.fits({name:``,parts:e},a,o)}}let u=new Mr(i.geo(),l?this.k.mats.bad:this.k.W.facade);u.position.set(a,s,o),u.rotation.y=-c,n.add(u),this.k.tip(l||(r.t===`block`&&this.cur?`Click to add it here`:`Click to place, R to turn`),e,t,!!l),this.k.redraw()}clear(e){for(let t of[...e.children])e.remove(t),t.geometry.dispose()}show(e=!0){let t=this.cur;this.clear(this.g),this.clear(this.knobs),this.g.position.set(t.x,0,t.z),this.g.rotation.y=-t.r;let{y:n}=pd(t.parts);t.parts.forEach((e,t)=>{let r=new Il;yf(r,e,n[t]+t*.003);let i=new Mr(r.geo(),this.k.W.facade);i.castShadow=i.receiveShadow=!0,i.userData.i=t,this.g.add(i)}),t.parts.forEach((e,r)=>{let i=n[r]<5.5,a=this.k.D.blockedRing(yd(e,t.x,t.z,t.r),{road:i,path:i&&!sd[e.k].flat,not:t.n}),o=(t,i)=>{let a=new Il,o=e.w/2+.5,s=e.d/2+.5;a.ribbon([[e.x-o,e.z-s],[e.x+o,e.z-s],[e.x+o,e.z+s],[e.x-o,e.z+s],[e.x-o,e.z-s]],i,n[r]+.35,X(`#fff`)),this.g.add(new Mr(a.geo(),t))},s=Math.max(.5,this.k.perPx()*3);if(a){let e=this.g.children[r];e.material=this.k.mats.bad,e.castShadow=!1,o(this.red,s)}r===this.pick&&o(this.k.mats.knob,s*.8)});let r=this.k.perPx();for(let e of this.knobList()){let t=new Mr(new Gi(r*(e.m===`n`?8.5:7),14,10),this.k.mats.knob);t.position.set(...e.at),this.knobs.add(t);let n=t.geometry;n.setAttribute(`color`,new Xn(new Float32Array(n.getAttribute(`position`).count*3).fill(1),3))}this.k.redraw(),e&&(this.k.D.draft={n:-1,k:`custom`,x:t.x,z:t.z,r:t.r,parts:t.parts},this.k.D.apply(),this.k.refresh())}panel(e){let{el:t,btn:n}=this.k,r=this.cur,i=_d(r.parts),a=r.parts[this.pick],o=t(`input`);if(o.value=r.name,o.maxLength=40,o.className=`name`,o.setAttribute(`aria-label`,`Name of this building`),o.oninput=()=>{r.name=o.value},e.append(o),a){let i=sd[a.k],o=(e,r,i,a,o,s,c)=>{let l=t(`div`,``,`step`),u=n(`−`,()=>c(Math.max(a,r-i))),d=n(`+`,()=>c(Math.min(o,r+i)));return u.disabled=r<=a,d.disabled=r>=o,u.setAttribute(`aria-label`,`Less ${e.toLowerCase()}`),d.setAttribute(`aria-label`,`More ${e.toLowerCase()}`),l.append(t(`span`,e),u,t(`b`,r+s),d),l},s=t(`div`,``,`steps`);if(e.append(t(`h3`,i.name),s),i.ns[1]>i.ns[0]&&s.append(o(i.tab===`Temple`?`Tiers`:`Floors`,a.n,1,...i.ns,``,e=>this.change(t=>{t.n=e}))),i.min){let e=(e,t)=>{this.mark(),this.size(r.parts,this.pick,e,t,a.x,a.z),this.show()};s.append(o(`Width`,a.w,1,i.min,i.max,` m`,t=>e(t,a.d)),o(`Depth`,a.d,1,Math.min(i.min,i.d),i.max,` m`,t=>e(a.w,t)))}if(i.paint){let r=t(`div`,``,`paint`);cd.forEach((e,t)=>{let i=n(``,()=>this.change(e=>{e.c=t}),``,t===a.c);i.style.background=e,i.title=ld[t],i.setAttribute(`aria-label`,ld[t]),r.append(i)}),e.append(r)}let c=t(`div`,``,`seg`);c.append(n(`Turn`,()=>this.spin()),n(`Copy`,()=>this.copy()),n(`Remove`,()=>this.remove()),n(`Done`,()=>{this.pick=-1,this.show()},`phone`)),e.append(c)}else e.append(t(`p`,r.parts.length?`Click a block to change it. Drag it to move it, or pick another from the list.`:`Pick a block from the list.`));let s=t(`dl`),c=(e,n)=>s.append(t(`dt`,e),t(`dd`,n));c(`Height`,Math.round(i.top)+` m`),i.home>=.2&&c(`Homes, about`,Math.max(1,Math.round(i.home*1e3/280)).toLocaleString(`en-IN`)),i.job>=.2&&c(`Jobs, about`,Math.max(1,Math.round(i.job*1e3/95)).toLocaleString(`en-IN`)),e.append(s);let l=this.problem();l&&e.append(t(`p`,`${l}. Move the blocks marked in red.`,`warn`));let u=t(`div`,``,`stack`),d=n(r.n===void 0?`Build it`:`Save changes`,()=>this.done(),`main`);d.disabled=!!l||!r.parts.length;let f=t(`div`,``,`seg`);f.append(n(`Turn all`,()=>{this.pick=-1,this.spin()}),n(`Copy design`,()=>this.keep({name:r.name.trim()||`My building`,parts:r.parts})),n(`Cancel`,()=>this.close())),u.append(d,f),e.append(u)}shelf(e){let{el:t,btn:n}=this.k,r=t(`div`,``,`tabs`),i=t(`div`,``,`grid`),a=[...this.cur?[]:[[`Ready`,`Ready-made`]],[`Floors`,`Floors`],[`Roofs`,`Roofs`],[`Temple`,`Temple`],[`Details`,`Details`],[`Garden`,`Garden`],...this.cur?[]:[[`Mine`,`Mine`]]];for(let[t,i]of a)r.append(n(i,()=>{this.tab=t,this.k.refresh(),e.querySelector(`.grid`).scrollTop=0},``,t===this.tab));let o=(e,t)=>!!e&&!!t&&e.t===t.t&&(e.t===`design`?e.d===t.d:e.k===t.k),s=(e,r,a,s,c)=>{let l=n(``,()=>{this.hand=o(this.hand,e)?null:e,this.cur&&(this.pick=-1),this.cur?this.show():this.k.refresh()},``,o(this.hand,e)),u=t(`img`);u.src=this.picture(s,a),u.alt=``,l.append(u,t(`b`,r));let d=t(`div`,``,`card`);if(d.append(l),c){let e=n(`×`,c,`del`);e.setAttribute(`aria-label`,`Delete ${r}`),d.append(e)}i.append(d)};if(this.tab===`Ready`){for(let e of Sd)s({t:`design`,d:e},e.name,()=>bf(e.parts),`s:`+e.name);for(let[e,t]of Object.entries(Hd))s({t:`piece`,k:e},t.name,()=>xf(e),`p:`+e)}else if(this.tab===`Mine`){let e=this.copies();for(let t of e)s({t:`design`,d:t},t.name,()=>bf(t.parts),`m:`+JSON.stringify(t.parts),this.mine.includes(t)?()=>{let e=this.mine.indexOf(t);this.mine.splice(e,1),this.hand?.t===`design`&&this.hand.d===t&&(this.hand=null),this.k.refresh(),this.k.toast(`Deleted “${t.name}”.`)}:void 0);e.length||i.append(t(`p`,`Buildings you design appear here, ready to place again.`))}else for(let[e,t]of Object.entries(sd))if(t.tab===this.tab){let n=Z(e);s({t:`block`,k:e},t.name,()=>bf([n]),`b:`+e)}let c=e.querySelector(`.grid`)?.scrollTop||0;e.replaceChildren(r,i),i.scrollTop=c}picture(e,t){let n=this.pics.get(e);if(n)return n;let r=this.k.R;if(!this.thumb){let e=new wl(r,{value:0});e.size(352,248,1);let t=new Ot(352,248,{colorSpace:Fe}),n=new mn;n.background=X(`#fffefb`);let i=new Va(`#fffaf0`,1.5);i.position.set(-.3,1,.75),n.add(i,new Ea(`#f8fafc`,`#dfdcd6`,2.3)),this.thumb={ink:e,out:t,s:n,cam:new za(-1,1,1,-1,10,900)}}let i=this.thumb,a=t().geo();a.computeBoundingBox();let o=a.boundingBox,s=o.getCenter(new K),c=new K,l=new Mr(a,this.k.W.facade);i.s.add(l),i.cam.position.set(s.x+230,s.y+230,s.z+330),i.cam.lookAt(s),i.cam.updateMatrixWorld();let u=1,d=1;for(let e=0;e<8;e++)c.set(e&1?o.max.x:o.min.x,e&2?o.max.y:o.min.y,e&4?o.max.z:o.min.z).applyMatrix4(i.cam.matrixWorldInverse),u=Math.max(u,Math.abs(c.x)),d=Math.max(d,Math.abs(c.y));let f=Math.max(d,u*248/352)*1.08;i.cam.top=f,i.cam.bottom=-f,i.cam.right=f*352/248,i.cam.left=-i.cam.right,i.cam.updateProjectionMatrix(),i.ink.render(i.s,i.cam,s,0,i.out);let p=new Uint8Array(349184);r.readRenderTargetPixels(i.out,0,0,352,248,p),i.s.remove(l),a.dispose();let m=document.createElement(`canvas`);m.width=352,m.height=248;let h=m.getContext(`2d`),g=h.createImageData(352,248);for(let e=0;e<248;e++)g.data.set(p.subarray((247-e)*352*4,(248-e)*352*4),e*352*4);h.putImageData(g,0,0);let _=m.toDataURL();return this.pics.size>200&&this.pics.clear(),this.pics.set(e,_),_}},Q=e=>document.getElementById(e),Tf=e=>{try{history.replaceState(null,``,e||location.pathname+location.search)}catch{}},Ef=class{h;base=Ed(location);sort=`new`;page=1;run=0;roads;sent=null;asked=0;constructor(e){this.h=e;let{G:t,toast:n}=e;Q(`menu`).onclick=()=>this.menu(),Q(`world`).onclick=()=>this.gallery(),Q(`openGal`).onclick=()=>{Q(`dlg`).close(),this.gallery()};let r=Q(`cityName`);r.oninput=()=>{t.name=r.value.trim().slice(0,60)||`My Bengaluru`},Q(`copy`).onclick=()=>void this.copyOwn(),Q(`publish`).onclick=()=>this.publish(),Q(`load`).onclick=()=>void this.paste(),Q(`pubNote`).oninput=Q(`pubName`).oninput=()=>void this.fillLink(),Q(`pubGo`).onclick=e=>{if(Q(`pubGo`).getAttribute(`aria-disabled`)===`true`)e.preventDefault();else{if(Q(`pubGo`).dataset.paste){let e=Q(`pubGo`).dataset.paste;navigator.clipboard.writeText(e).catch(()=>{})}t.code().then(e=>this.sent={code:e,mark:t.mark(),tries:0}),setTimeout(()=>{Q(`pub`).close(),n(`Finish on GitHub. Keep this page open until your city is in the gallery.`)},300)}},addEventListener(`focus`,()=>void this.arrived()),setInterval(()=>{document.hidden||this.arrived()},3e4),Q(`galSort`).onclick=e=>{let t=e.target.closest(`button`);t&&(this.sort=t.dataset.s,this.list(1))},Q(`galMore`).onclick=()=>this.list(this.page+1),addEventListener(`hashchange`,()=>void this.fromHash())}async arrived(){let e=this.sent,t=Date.now();if(!(!e||e.tries>12||t-this.asked<1e4)){this.asked=t,e.tries++;try{let{cities:t}=await Rd(`new`),n=t.find(t=>t.code===e.code);if(!n||this.sent!==e)return;this.sent=null,this.h.G.published(e.mark),Q(`dlg`).open&&this.menu(),this.h.toast(`“${n.title}” is published. It is in the gallery now.`)}catch{}}}stuck(){return this.h.busy()?(this.h.toast(`Finish or cancel the building you are working on first.`),!0):!1}menu(){let{G:e}=this.h,t=Q(`dlg`),n=e.visit;Q(`mineOnly`).hidden=!!n,Q(`cityName`).value=e.name,Q(`saveNote`).textContent=n?`You are visiting “${n.title}”. Your own city waits here until you close the page.`:e.steps.length?e.unpublished?`${Vd(e.steps)}. Not published: closing this page loses these changes.`:`${Vd(e.steps)}. All of it is published.`:`No changes yet.`,Q(`fromNote`).hidden=!e.from||!!n,e.from&&(Q(`fromNote`).textContent=`Remixed from “${e.from.title}” by ${e.from.by}`),t.open||t.showModal()}done(){location.hash&&Tf(``),this.bar(),this.h.reload(),this.h.frame(this.extent(this.h.G))}async copyOwn(){let e=Md(this.base,await this.h.G.code()),t=Q(`copy`);try{await navigator.clipboard.writeText(e),t.textContent=`Link copied`,Q(`linkNote`).textContent=e.length>2e3?`This link is long, and some chat apps cut long links. Publishing gives a short one.`:`Anyone who opens the link sees your city and can remix it.`}catch{let t=Q(`code`);t.value=e,t.select(),Q(`linkNote`).textContent=`Copy the link from the box below.`}setTimeout(()=>t.textContent=`Copy link`,2500)}publish(e=Q(`dlg`).open){let{G:t}=this.h;if(!this.stuck()){if(Q(`pubBack`).onclick=()=>{Q(`pub`).close(),e&&this.menu()},!t.steps.length)return this.note(`Change something in the city first, then publish it.`);Q(`pubName`).value=t.name,Q(`pubSum`).textContent=Vd(t.steps),Q(`pubFrom`).hidden=!t.from,t.from&&(Q(`pubFrom`).textContent=`Credited as a remix of “${t.from.title}” by ${t.from.by}.`),Q(`dlg`).close(),Q(`pub`).showModal(),this.plan(Q(`pubPlan`),t),this.fillLink()}}note(e){Q(`dlg`).open?Q(`linkNote`).textContent=e:this.h.toast(e)}async fillLink(){let{G:e}=this.h,t=Q(`pubName`).value.trim().slice(0,60),n=Q(`pubGo`);t&&(e.name=t);let r=await e.code(),i=r.length>Pd,a=Nd({title:t,note:Q(`pubNote`).value.trim().slice(0,400),code:r,from:e.from}),o=i||!t;n.setAttribute(`aria-disabled`,String(o)),o?n.removeAttribute(`href`):n.href=a.url,a.paste?n.dataset.paste=r:delete n.dataset.paste,Q(`pubHow`).textContent=i?`This city is too large for a GitHub post. Share it with Copy link instead.`:t?a.paste?`Your city is large, so its code is copied for you. On GitHub, click the empty “City code” box and paste.`:`GitHub opens with everything filled in. Choose the green button there to publish.`:`Give your city a name.`}gallery(){let e=Q(`gal`);e.open||e.showModal(),Q(`galGit`).href=`https://github.com/${Cd}/issues?q=is%3Aissue+is%3Aopen+label%3Acity`,this.list(1)}async list(e){let t=++this.run,n=Q(`cities`),r=e=>{Q(`galSay`).textContent=e,Q(`galSay`).hidden=!e};this.page=e,Q(`galMore`).hidden=!0,Q(`galSort`).querySelectorAll(`button`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.s===this.sort))),e===1&&n.replaceChildren(),r(`Fetching cities…`);try{let i=await Rd(this.sort,e);if(t!==this.run)return;let a=0;for(let e of i.cities){let i=await this.card(e);if(t!==this.run)return;i?(n.append(i),r(``)):a++}r(!n.children.length&&!i.more?a?`The published cities could not be read by this version of the game.`:`No cities yet. Build yours and be the first: choose Edit, change something, then Publish.`:``),Q(`galMore`).hidden=!i.more}catch(e){if(t!==this.run)return;if(this.base===`https://shadermonk.github.io/namma-bengaluru-sandbox/`&&!location.href.startsWith(`https://shadermonk.github.io/namma-bengaluru-sandbox/`)){r(`This copy of the game cannot load the gallery. Open the public site to browse and visit cities.`);let e=Q(`galGit`);e.href=wd,e.textContent=`Open the public site`}else r(Bd(e))}}async card(e){let{el:t,btn:n}=this.h,r=new $d;if(!r.load(await $d.ready(await kd(e.code))))return null;let i=t(`article`,``,`pubcity`),a=t(`canvas`);a.width=480,a.height=280,a.setAttribute(`aria-hidden`,`true`);let o=t(`a`,e.likes?`${e.likes} like${e.likes===1?``:`s`}`:`Like on GitHub`);o.href=e.url,o.target=`_blank`,o.rel=`noopener`;let s=t(`p`,`by ${e.by}`,`by`),c=t(`div`,``,`btns`);if(c.append(n(`Visit`,()=>void this.show(e),`main`),n(`Copy link`,()=>{navigator.clipboard.writeText(jd(this.base,e.n)).then(()=>this.h.toast(`Link copied.`),()=>this.h.toast(`This browser blocked copying.`))}),o),i.append(a,t(`h3`,e.title),s),e.from){let r=t(`p`,`Remix of `,`by`);r.append(n(`city ${e.from}`,()=>void this.open(e.from),`link`)),i.append(r)}e.note&&i.append(t(`p`,e.note)),i.append(t(`p`,Vd(r.steps),`sum`),c);try{await this.plan(a,r)}catch{return null}return i}async open(e){try{await this.show(await zd(e))}catch(e){this.h.toast(Bd(e))}}async show(e){let{G:t,toast:n}=this.h;if(this.stuck())return!1;if(!t.see({title:e.title,by:e.by,n:e.n},await $d.ready(await kd(e.code))))return n(`That city could not be read. The link may be cut short.`),!1;for(let e of[`gal`,`dlg`,`pub`])Q(e).close();try{if(this.bar(),this.h.reload(),[...this.h.W.pins].some(e=>e.state!==2)){if(n(`Loading that part of the map…`),await this.h.W.needPins(),t.visit?.title!==e.title)return!0;this.h.reload()}this.h.frame(this.extent(t))}catch{return this.leave(),n(`That city does not fit this map.`),!1}return Tf(e.n?`#city=${e.n}`:``),!0}leave(){this.h.G.leave(),this.done()}sure=0;remix(e){let{G:t,toast:n}=this.h;t.visit&&(t.unpublished&&Date.now()-this.sure>5e3?(this.sure=Date.now(),e&&(e.textContent=`Replace my city?`,setTimeout(()=>{e.isConnected&&(e.textContent=`Remix this city`)},5e3)),n(`Your own city has unpublished changes. Remixing this one drops them. Choose again to go ahead.`)):(this.sure=0,t.remix(),this.done(),n(`It’s yours to change now. Publish it to keep it.`)))}bar(){let{G:e,el:t,btn:n}=this.h,r=Q(`visit`),i=e.visit;if(r.hidden=!i,document.body.classList.toggle(`visiting`,!!i),!i)return;let a=t(`p`);a.append(`Visiting `,t(`b`,i.title),i.by?` by ${i.by}`:``);let o=n(`Remix this city`,()=>this.remix(o),`main`);r.replaceChildren(a,o,n(`Back to mine`,()=>this.leave()))}async paste(){let e=Ad(Q(`code`).value);if(!e)Q(`codeNote`).textContent=`That is not a city link or code. Check that you pasted all of it.`;else if(Q(`codeNote`).textContent=``,!this.stuck()){if(`n`in e)return void this.open(e.n);await this.show({title:await this.nameIn(e.code),by:``,n:0,code:e.code})||(Q(`codeNote`).textContent=`That code did not work. Check that you pasted all of it.`)}}async nameIn(e){let t=await kd(e);return t&&typeof t.name==`string`&&t.name.trim()?t.name.slice(0,60):`a shared city`}async fromHash(){if(!location.hash)return!1;let e=Ad(location.hash);if(!e)return!1;if(`n`in e){if(this.h.G.visit?.n===e.n)return!0;await this.open(e.n)}else await this.show({title:await this.nameIn(e.code),by:``,n:0,code:e.code});return!!this.h.G.visit}state(e){return e.derive(this.h.W.net,this.h.W.byId)}extent(e){let t=this.state(e),n=[...t.placed.filter(e=>!e.dead).flatMap(e=>Wd(e).flatMap(e=>e.ring)),...t.roads.flatMap(e=>e.p),...Zd(e.steps).pts,...[...t.gone].map(e=>this.h.W.byId.get(e).c)];if(!n.length)return null;let r=[1e9,1e9,-1e9,-1e9];for(let[e,t]of n)r[0]=Math.min(r[0],e),r[1]=Math.min(r[1],t),r[2]=Math.max(r[2],e),r[3]=Math.max(r[3],t);return r}async plan(e,t){await new Promise(e=>setTimeout(e));let{W:n,N:r}=this.h,i=Zd(t.steps);await n.needTiles(n.tilesFor(i.pts,i.streets,i.loose?Xd:void 0));let a=this.state(t),o=this.extent(t)||[-1100,-350,-500,150],s=(o[0]+o[2])/2,c=(o[1]+o[3])/2,l=Math.min(e.width/Math.max(260,(o[2]-o[0])*1.25),e.height/Math.max(150,(o[3]-o[1])*1.25)),u=e.getContext(`2d`);await n.need(s,c,Math.hypot(e.width,e.height)/l/2),this.roads||=r.core.map(e=>({line:r.lines[e],w:ou(r.raw.edges[e][2],r.raw.edges[e][3])}));let d=[...n.streetsNear(s,c,Math.hypot(e.width,e.height)/l/2,null)].flatMap(e=>[...n.smalls(e).values()].map(e=>({line:e.line,w:ou(e.cls,e.lanes)}))),f=e.width/l/2,p=e.height/l/2,m=t=>[(t[0]-s)*l+e.width/2,(t[1]-c)*l+e.height/2],h=(e,t)=>{u.beginPath(),e.forEach((e,t)=>{let n=m(e);t?u.lineTo(n[0],n[1]):u.moveTo(n[0],n[1])}),t&&u.closePath()};u.fillStyle=`#f1f3df`,u.fillRect(0,0,e.width,e.height),u.lineJoin=u.lineCap=`round`,u.strokeStyle=`#cfc8ba`;for(let e of[...this.roads,...d])e.line.some(e=>Math.abs(e[0]-s)<f+200&&Math.abs(e[1]-c)<p+200)&&(u.lineWidth=Math.max(1,e.w*l),h(e.line,!1),u.stroke());u.lineWidth=1;for(let e of n.within(s-f-60,c-p-60,s+f+60,c+p+60))a.gone.has(e.id)||(u.fillStyle=`#fffefb`,u.strokeStyle=`#a39c92`,h(e.ring,!0),u.fill(),l>.25&&u.stroke());for(let e of a.roads)u.strokeStyle=e.kind===`path`?`#b98a4a`:`#c81e28`,u.lineWidth=Math.max(3,(e.kind===`path`?4:11)*l),h(e.p,!1),u.stroke();u.lineWidth=1.5,u.strokeStyle=`#2b2422`;for(let e of a.placed)e.dead||Wd(e).forEach((t,n)=>{let r=e.parts?.[n];u.fillStyle=r?sd[r.k].tab===`Garden`?`#8fbf6a`:sd[r.k].tab===`Temple`?`#e9a13b`:`#ffc917`:Ud(e).green?`#8fbf6a`:`#ffc917`,h(t.ring,!0),u.fill(),u.stroke()})}},Df=12.9765,Of=77.6025,kf=Math.PI/180,Af=e=>new Date(e+198e5),jf=e=>{let t=Af(e);return t.getUTCHours()+t.getUTCMinutes()/60+t.getUTCSeconds()/3600};function Mf(e){let t=e/864e5-10957.5,n=(357.529+.98560028*t)*kf,r=(280.459+.98564736*t+1.915*Math.sin(n)+.02*Math.sin(2*n))*kf,i=23.439*kf,a=Math.atan2(Math.cos(i)*Math.sin(r),Math.cos(r)),o=Math.asin(Math.sin(i)*Math.sin(r)),s=((18.697374558+24.06570982441908*t)*15+Of)*kf-a,c=Math.asin(Math.sin(Df*kf)*Math.sin(o)+Math.cos(Df*kf)*Math.cos(o)*Math.cos(s)),l=Math.atan2(-Math.sin(s),Math.tan(o)*Math.cos(Df*kf)-Math.sin(Df*kf)*Math.cos(s));return{el:c/kf,az:(l/kf+360)%360}}function Nf(e){let t=e-jf(e)*36e5,n=e=>Mf(t+e*36e5).el>-.833,r=(e,t)=>{let r=n(e);for(let i=0;i<18;i++){let i=(e+t)/2;n(i)===r?e=i:t=i}return e};return{rise:r(3,12),set:r(12,21)}}var Pf=e=>{let t=Math.floor(e*60+.01),n=Math.floor(t/60)%24;return`${n%12||12}:${String(t%60).padStart(2,`0`)} ${n<12?`am`:`pm`}`},Ff=e=>Af(e).toLocaleDateString(`en-GB`,{weekday:`long`,day:`numeric`,month:`long`,timeZone:`UTC`});function If(e){return e===0?[`Clear sky`,`sun`]:e===1?[`Mostly clear`,`sun`]:e===2?[`Partly cloudy`,`part`]:e===3?[`Overcast`,`cloud`]:e<50?[`Fog`,`fog`]:e<60?[`Drizzle`,`rain`]:e<63?[`Light rain`,`rain`]:e<70?[`Rain`,`rain`]:e<80?[`Sleet`,`rain`]:e<82?[`Showers`,`rain`]:e<90?[`Heavy showers`,`rain`]:[`Thunderstorm`,`storm`]}var Lf=e=>e<=50?`good`:e<=100?`moderate`:e<=150?`poor for some`:e<=200?`unhealthy`:`very unhealthy`,Rf=[`north`,`north-east`,`east`,`south-east`,`south`,`south-west`,`west`,`north-west`],zf=e=>Rf[Math.round(e/45)%8],Bf=async e=>{let t=await fetch(e,{signal:AbortSignal.timeout(12e3)});if(!t.ok)throw Error(String(t.status));return t.json()};async function Vf(){let e=`latitude=${Df}&longitude=${Of}&timezone=GMT`,[t,n]=await Promise.all([Bf(`https://api.open-meteo.com/v1/forecast?${e}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m,uv_index&hourly=precipitation_probability&forecast_hours=6`),Bf(`https://air-quality-api.open-meteo.com/v1/air-quality?${e}&current=us_aqi`).catch(()=>null)]);return Hf(t,n)}function Hf(e,t){let n=e?.current,r=e=>Number.isFinite(e)?e:null;if(!n||![n.temperature_2m,n.weather_code,n.cloud_cover,n.wind_speed_10m].every(Number.isFinite))throw Error(`weather`);let i=(e.hourly?.precipitation_probability||[]).filter(Number.isFinite);return{temp:n.temperature_2m,feels:r(n.apparent_temperature)??n.temperature_2m,hum:r(n.relative_humidity_2m)??0,rain:r(n.precipitation)??0,code:n.weather_code,cloud:n.cloud_cover/100,wind:n.wind_speed_10m,from:r(n.wind_direction_10m)??0,chance:i.length?Math.max(...i):null,uv:r(n.uv_index),aqi:r(t?.current?.us_aqi),at:Date.parse(n.time+`Z`)||Date.now()}}var Uf=12.9765,Wf=77.6025,Gf=111320*Math.cos(Uf*Math.PI/180),Kf=110650,qf=(e,t,n)=>{let r=2**n,i=(Uf-t/Kf)*Math.PI/180;return[(Wf+e/Gf+180)/360*r,(1-Math.asinh(Math.tan(i))/Math.PI)/2*r]},Jf=(e,t,n)=>{let r=2**n;return[(e/r*360-180-Wf)*Gf,-(Math.atan(Math.sinh(Math.PI*(1-2*t/r)))*180/Math.PI-Uf)*Kf]};function Yf(e,t,n,r){let i=new DataView(e.buffer,e.byteOffset,e.byteLength),a=new TextDecoder,o=[],s=0,c=()=>{let t=0,n=1,r;do{if(s>=e.length)throw Error(`cut-off tile`);r=e[s++],t+=(r&127)*n,n*=128}while(r>127);return t},l=(e,t)=>{for(;s<e;){let n=c(),r=n&7,i=r===2?c():r===1?8:r===5?4:0;if(r===0){t(n>>3,r,0);continue}let a=s+i;if(a>e)throw Error(`cut-off tile`);t(n>>3,r,i),s=a}};return l(e.length,(d,f,p)=>{if(d!==3)return u(f);let m=[],h=[],g=[],_=4096;l(s+p,(t,n,r)=>{if(t===2)g.push([s,s+r]);else if(t===3)m.push(a.decode(e.subarray(s,s+r)));else if(t===4){let t=``;l(s+r,(n,r,o)=>{if(n===1)t=a.decode(e.subarray(s,s+o));else if(n===2)t=i.getFloat32(s,!0);else if(n===3)t=i.getFloat64(s,!0);else{let e=c();t=n===7?!!e:n===6?e%2?-(e+1)/2:e/2:e}}),h.push(t)}else t===5?_=c():u(n)});for(let[e,i]of g){s=e;let a={},d=[],f=0;l(i,(e,i,o)=>{if(e===2){let e=s+o;for(;s<e;){let e=c();a[m[e]]=h[c()]}}else if(e===3)f=c();else if(e===4){let e=s+o,i=0,a=0,l=()=>{let e=c();return e%2?-(e+1)/2:e/2};for(;s<e;){let e=c(),o=e&7,s=e>>3;if(o!==7)for(let e=0;e<s;e++){i+=l(),a+=l();let e=Jf(n+i/_,r+a/_,t);o===1?d.push([e]):d[d.length-1]?.push(e)}}}else u(i)}),f===2&&o.push({lines:d,tags:a})}}),o;function u(e){e===0&&c()}}var Xf=60;function Zf(e,t,n,r,i,a=18,o){let s=new Map,c=(e,t)=>Math.floor(e/Xf)*1e5+Math.floor(t/Xf),l=0,u=0;for(let e of t){let t=e.tags.road_closure===!0?0:Number(e.tags.traffic_level);if(Number.isFinite(t))for(let n of e.lines){u++;for(let r=1;r<n.length;r++){let[i,a]=n[r-1],o=n[r][0]-i,l=n[r][1]-a,d=Math.hypot(o,l);if(d<.05)continue;let f=[i,a,o/d,l/d,d,t,e.tags.traffic_road_coverage===`full`?0:1,+(e.tags.road_closure===!0),e.w||0,u],p=new Set;for(let e=0;;e+=Xf/3){let t=Math.min(e,d),n=c(i+f[2]*t,a+f[3]*t);if(!p.has(n)){p.add(n);let e=s.get(n);e||s.set(n,e=[]),e.push(f)}if(e>=d)break}}}}for(let t=0;t<e.edges.length;t++){if(!n(t))continue;let u=e.edges[t][9];for(let n=0;n<2;n++){let d=0,f=0,p=0,m=0,h=0,g=e.edges[t][4];if(g&&g===1!=(n===0))continue;for(let e=2;e<u.length;e+=2){let t=u[e-2]/10,r=u[e-1]/10,i=u[e]/10,o=u[e+1]/10,l=Math.hypot(i-t,o-r);if(l<.05)continue;let g=(i-t)/l*(n?-1:1),_=(o-r)/l*(n?-1:1),v=Math.max(1,Math.round(l/20));for(let e=0;e<v;e++){let n=(e+.5)/v,u=t+(i-t)*n,y=r+(o-r)*n;f+=l/v;let b=null,x=a,S=new Map;for(let e=-1;e<2;e++)for(let t=-1;t<2;t++)for(let n of s.get(c(u+e*Xf,y+t*Xf))||[]){let e=n[2]*g+n[3]*_,t=n[6]?e:Math.abs(e);if(t<.82)continue;let r=Math.max(0,Math.min(n[4],(u-n[0])*n[2]+(y-n[1])*n[3])),i=Math.hypot(n[0]+n[2]*r-u,n[1]+n[3]*r-y)+(e<0?8:0)+(1-t)*20;n[8]&&i<a&&i<(S.get(n[9])?.[0]??a)&&S.set(n[9],[i,n]),i<x&&(x=i,b=n)}if(b){if(d+=l/v,b[7])m+=l/v;else if(b[8]){let e=0,t=0;for(let[n,r]of S.values())n<x+2.5&&(e+=r[8],t+=r[8]/Math.max(.02,r[5]));p+=l/v*t/e,h+=l/v*e}else p+=l/v/Math.max(.02,b[5])}}}if(d<f*.5)continue;let _=2*t+n;l++,m>d/2?(r[_]=.04,i&&(i[_]=1)):r[_]=(d-m)/p,o&&(o[_]=h/d)}}return l}var Qf=(e,t)=>{let[n,r]=qf(e[0],e[1],t),[i,a]=qf(e[2],e[3],t),o=[];for(let e=Math.floor(n);e<=Math.floor(i);e++)for(let t=Math.floor(r);t<=Math.floor(a);t++)o.push([e,t]);return o},$f=(e,t)=>[(e-Wf)*Gf,-(t-Uf)*Kf],ep=(e,t)=>[Wf+e/Gf,Uf-t/Kf].map(e=>e.toFixed(5));function tp(e){let t=[],n=[],r=0,i=0;if(!Array.isArray(e?.features)||!(e.freshness?.source_updated>0))throw Error(`not bus speeds`);for(let a of e.features){let e=a?.properties||{},o=e.speed_kmph_now,s=e.free_flow_kmph,c=e.buses_last_hour,l=a?.geometry?.type===`LineString`?a.geometry.coordinates:[];if(!(o>0)||!(c>0)||l.length<2||!l.every(e=>Number.isFinite(e?.[0])&&Number.isFinite(e?.[1])))continue;let u=e.length_m>0?e.length_m*c:0;if(r+=u,i+=u/o,!(s>0))continue;let d=[l.map(e=>$f(e[0],e[1]))],f={traffic_road_coverage:`one_side`};t.push({lines:d,w:c,tags:{...f,traffic_level:o}}),n.push({lines:d,w:c,tags:{...f,traffic_level:Math.min(1,o/s)}})}return{now:t,share:n,at:e.freshness.source_updated*1e3,avg:i?r/i:0}}var np=6e4,rp=class{net;core;key;live=null;at=0;why=`Fetching live traffic…`;onchange=()=>{};credit;by;next=0;got=0;outer=null;busy=!1;bad=0;box;constructor(e,t,n=``){this.net=e,this.core=t,this.key=n,this.by=n?`tomtom`:`bus`,this.credit=n?{text:`© TomTom`,href:`https://www.tomtom.com`}:{text:`BMTC buses, via reclaim.city, CC BY 4.0`,href:`https://reclaim.city/`};let r=1e9,i=1e9,a=-1e9,o=-1e9;for(let t of e.edges){let e=t[9];for(let t=0;t<e.length;t+=2)r=Math.min(r,e[t]/10),a=Math.max(a,e[t]/10),i=Math.min(i,e[t+1]/10),o=Math.max(o,e[t+1]/10)}this.box=[r,i,a,o]}mid=[-5153,-3929,5696,5699];poll(e=Date.now()){this.live&&e-this.got>(this.by===`bus`?20:12)*np&&(this.live=null,this.why=`Live traffic can’t be reached right now.`,this.onchange()),!this.busy&&e>=this.next&&this.ask(e)}async get(e,t,n){return(await Promise.all(Qf(n,t).map(async([n,r])=>{let i=await fetch(`https://api.tomtom.com/traffic/map/4/tile/flow/${e}/${t}/${n}/${r}.pbf?key=${encodeURIComponent(this.key)}`);if(!i.ok)throw i.status;return Yf(new Uint8Array(await i.arrayBuffer()),t,n,r)}))).flat()}async ask(e){this.busy=!0;try{this.by===`bus`?await this.buses(e):await this.tomtom(e),this.got=e,this.why=``,this.bad=0}catch(t){this.bad++,this.next=e+(t===401||t===403||t===429?30:Math.min(15,2**this.bad))*np;let n=t===`few`;n&&(this.live=null,this.next=e+10*np),this.live||(this.why=n?`Too few buses are running for live speeds.`:t===429&&this.by===`tomtom`?`Today’s live traffic allowance is used up.`:`Live traffic can’t be reached right now.`)}this.busy=!1,this.onchange()}async buses(e){let t=this.net.edges.length*2,n=new Float32Array(t),r=new Float32Array(t),i=new Float32Array(t),a=e=>!!this.net.edges[e][6],[o,s]=ep(this.core[0],this.core[1]),[c,l]=ep(this.core[2],this.core[3]),u=await fetch(`https://api.reclaim.city/traffic/v1/bengaluru/speeds?bbox=${o},${l},${c},${s}&min_buses=2&limit=20000`);if(!u.ok)throw u.status;let d=tp(await u.json());if(e-d.at>25*np)throw 0;let f=Zf(this.net,d.share,a,n,void 0,8,i);if(Zf(this.net,d.now,a,r,void 0,8),f<60)throw`few`;this.live={r:n,s:r,shut:new Uint8Array(t),n:f,bus:{n:i,avg:d.avg}},this.at=d.at,this.next=e+10*np}async tomtom(e){let t=this.net.edges,n=this.mid,r=e=>{let r=t[e][9];return r[0]/10>n[0]&&r[0]/10<n[2]&&r[1]/10>n[1]&&r[1]/10<n[3]},i=t.length*2,a=new Float32Array(i),o=new Float32Array(i),s=new Uint8Array(i),[c,l]=await Promise.all([this.get(`relative`,14,n),this.get(`absolute`,14,n)]);if(!this.outer||e-this.outer.t>14.5*np){let n=new Float32Array(i);try{Zf(this.net,await this.get(`relative`,11,this.box),e=>!r(e)&&t[e][2]<5,n),this.outer={t:e,r:n}}catch{this.outer=null}}this.outer&&a.set(this.outer.r);let u=Zf(this.net,c,r,a,s);if(Zf(this.net,l,r,o),u<40)throw 0;for(let e=0;e<i;e++)a[e]=Math.min(1,a[e]);this.live={r:a,s:o,shut:s,n:u},this.at=e,this.next=e+6*np,this.credit.text===`© TomTom`&&fetch(`https://api.tomtom.com/map/2/copyrights/caption.json?key=${encodeURIComponent(this.key)}`).then(e=>e.ok?e.json():null).then(e=>{typeof e?.copyrightsCaption==`string`&&/tomtom/i.test(e.copyrightsCaption)&&(this.credit.text=e.copyrightsCaption.slice(0,60),this.onchange())}).catch(()=>{})}},ip=10.5,ap=21,op=6,sp=17,cp=2600,lp=e=>e>=5&&e<23;function up(e){let t=[],n=[];return e.forEach(([r,i],a)=>{let o=[i[0]];for(let e=1;e<i.length;e++){let t=i[e-1],n=i[e],r=Math.hypot(n[0]-t[0],n[1]-t[1]),a=Math.max(1,Math.ceil(r/14));for(let e=1;e<=a;e++)o.push([t[0]+(n[0]-t[0])*e/a,t[1]+(n[1]-t[1])*e/a])}let s=0,c=o.map((e,t)=>t?s+=Math.hypot(e[0]-o[t-1][0],e[1]-o[t-1][1]):0),l=e[a-1]?.[0],u=e[a+1]?.[0],d=Math.min(260,s/2),f=e=>{if(r===0)return 0;let t=l===void 0?1:+(l===1||r===1&&l===2),n=u===void 0?1:+(u===1||r===1&&u===2);return r===2?ip*(t+(n-t)*(s?e/s:0)):ip*Math.min(t?1:Math.min(1,e/d),n?1:Math.min(1,(s-e)/d))};o.forEach((e,i)=>{i===0&&t.length||(t.push([e[0],e[1],f(c[i])]),n.push(r!==0))})}),{p:t,up:n}}var dp=class{w;lines;stations;trains=[];group=new an;meshes=[];on=!0;constructor(e,t){this.w=e;let n=e.b,r=this.stations=t.stations.map(([e,t,r,i,a,o])=>({x:e/10,z:t/10,name:r,kn:i||``,up:!!a,lines:o,here:e/10>n[0]+40&&e/10<n[2]-40&&t/10>n[1]+40&&t/10<n[3]-40}));this.lines=t.metro.map((e,t)=>{let{p:n,up:i}=up(e.parts.map(([e,t])=>[e,Tl(t)])),a=[0];for(let e=1;e<n.length;e++)a.push(a[e-1]+Math.hypot(n[e][0]-n[e-1][0],n[e][1]-n[e-1][1]));let o=a[a.length-1],s=r.filter(e=>e.lines.includes(t)).map(e=>{let t=1e9,r=0;return n.forEach((n,i)=>{let o=Math.hypot(n[0]-e.x,n[1]-e.z);o<t&&(t=o,r=a[i])}),r}).sort((e,t)=>e-t);return{name:e.name,col:e.col,p:n,up:i,cum:a,len:o,stops:s,open:e=>i[e]}}),this.track(t.exits),this.beyond(),this.thick(),e.scene.add(this.group);for(let e of this.lines){let t=Math.max(2,Math.round(e.len/cp));for(let n of[1,-1])for(let r=0;r<t;r++)this.trains.push({line:e,dir:n,s:(r+(n>0?.25:.75))/t*e.len,wait:0,next:0})}this.meshes=this.lines.map(t=>{let n=new Il;n.box(0,.3,0,20,3.3,2.8,0,X(`#e9e6ee`)),n.box(0,1.5,0,20.1,1.1,2.9,0,X(`#3a3145`)),n.box(0,.7,0,20.12,.6,2.92,0,X(t.col)),n.box(0,3.6,0,19,.3,2.2,0,X(t.col));let r=new Wr(n.geo(),e.plain,this.trains.filter(e=>e.line===t).length*op);return r.frustumCulled=!1,r.castShadow=!0,r.count=0,e.scene.add(r),r})}inside(e,t){let n=this.w.b;return e>n[0]&&e<n[2]&&t>n[1]&&t<n[3]}track(e){let t=new Il,n=new Il,r=X(`#e4e1dc`),i=X(`#d3cfc9`),a=X(`#9a909f`);for(let e of this.lines){let n=X(e.col),o=n.clone().lerp(X(`#ffffff`),.25),s=[],c=()=>{if(s.length>1){let n=s.map(t=>e.p[t]),c=n.map(e=>[e[0],e[1]]),l=e.cum[s[0]],u=s.map(t=>e.cum[t]-l),d=e=>{let t=1;for(;t<u.length-1&&u[t]<e;)t++;let r=(e-u[t-1])/(u[t]-u[t-1]||1);return n[t-1][2]+(n[t][2]-n[t-1][2])*Math.max(0,Math.min(1,r))};t.ribbon(c,9.4,e=>d(e)+.3,r);for(let e of[-2.2,2.2])t.ribbon(c,1.6,e=>d(e)+.38,a,e);let f=6;for(let e=1;e<n.length;e++){let a=n[e-1],s=n[e],c=Math.hypot(s[0]-a[0],s[1]-a[1]);if(!c)continue;let l=Math.atan2(s[1]-a[1],s[0]-a[0]),d=(a[2]+s[2])/2,p=(a[0]+s[0])/2,m=(a[1]+s[1])/2,h=Math.atan2(s[2]-a[2],c),g=(e,n,r,i,a)=>t.add(new ni(c+.5,r,i),new J().makeRotationY(-l).multiply(new J().makeRotationZ(h)).setPosition(p-Math.sin(l)*e,n,m+Math.cos(l)*e),a);g(0,d-.45,1.4,9,r),g(-4.7,d+.75,.9,.3,o),g(4.7,d+.75,.9,.3,o),u[e]>f&&d>3&&(f=u[e]+24,t.box(p,0,m,1.9,d-1.1,2.4,l,i),t.box(p,d-2.1,m,2,1,6.4,l,i))}}s=[]};for(let t=0;t<e.p.length;t++)e.up[t]&&this.inside(e.p[t][0],e.p[t][1])?s.push(t):c();c();let l=0;for(let r=1;r<e.p.length;r++){let i=e.p[r-1],a=e.p[r];l+=e.cum[r]-e.cum[r-1],e.up[r]||!this.inside(i[0],i[1])||!this.inside(a[0],a[1])||r%2||t.ribbon([[i[0],i[1]],[a[0],a[1]]],3.2,.27,n)}}for(let e of this.stations){if(!e.here)continue;let t=this.lines[e.lines[0]],r=e.lines.map(e=>X(this.lines[e].col)),a=this.close(t,e.x,e.z),o=t.p[Math.max(0,a-1)],s=t.p[Math.min(t.p.length-1,a+1)],c=Math.atan2(s[1]-o[1],s[0]-o[0]),[l,u]=t.p[a];if(e.up){n.box(l,8.9,u,130,1.6,22,c,X(`#cfc8c0`));for(let e of[-8.2,8.2])n.box(l-Math.sin(c)*e,ip,u+Math.cos(c)*e,128,1.2,5,c,X(`#ece7e0`));n.add(new ri(11,11,124,12,1,!0,0,Math.PI),new J().makeRotationY(-c).multiply(new J().makeRotationZ(Math.PI/2)).setPosition(l,14.1,u),X(`#e7e1ee`));for(let e of[-11,11])n.box(l-Math.sin(c)*e,13.3,u+Math.cos(c)*e,126,1.1,.5,c,r[0]);for(let e of[-46,-16,16,46])for(let t of[-8,8])n.box(l+Math.cos(c)*e-Math.sin(c)*t,0,u+Math.sin(c)*e+Math.cos(c)*t,1.8,8.9,1.8,c,i);for(let e of[-17,17])n.box(l+Math.cos(c)*30-Math.sin(c)*e,0,u+Math.sin(c)*30+Math.cos(c)*e,16,7,7,c,X(`#f4f0f7`))}else r.forEach((t,i)=>{n.disc(e.x,e.z,15-i*5,.29+i*.02,t,28),i===r.length-1&&n.disc(e.x,e.z,15-i*5-3.4,.33,X(`#ffffff`),28)})}for(let t=0;t<e.length;t+=2){let r=e[t]/10,i=e[t+1]/10,a=this.stations[0],o=1e9;for(let e of this.stations){let t=Math.hypot(e.x-r,e.z-i);t<o&&(o=t,a=e)}if(a.up)continue;let s=Math.atan2(a.z-i,a.x-r),c=X(this.lines[a.lines[0]].col);n.box(r,0,i,8,1.1,4.4,s,X(`#cfc8c0`)),n.box(r,1.1,i,7.4,2.3,3.8,s,X(`#b9d8e4`)),n.box(r,3.4,i,9,.5,5.2,s,c)}let o=(e,t)=>{if(!e.count)return;let n=new Mr(e.geo(),t);n.castShadow=n.receiveShadow=!0,this.group.add(n)};o(t,this.w.plain),o(n,Sl(new na({vertexColors:!0,side:2})))}beyond(){let e=new Il,t=X(`#ffffff`);this.lines.forEach((t,n)=>e.ribbon(t.p.filter((e,n)=>n%6==0||n===t.p.length-1).map(e=>[e[0],e[1]]),70,-29.2+n*.15,X(t.col)));for(let n of this.stations)n.here||(e.disc(n.x,n.z,85,-28.4,X(this.lines[n.lines[0]].col),20),e.disc(n.x,n.z,52,-28.2,t,20));this.group.add(new Mr(e.geo(),this.w.plain))}bold=[];thick(){let e=this.w.b,t=t=>t[0]>e[0]-40&&t[0]<e[2]+40&&t[1]>e[1]-40&&t[1]<e[3]+40;for(let[e,n]of[[2400,20],[4200,36],[7500,62]]){let r=new Il;this.lines.forEach((e,i)=>{let a=[],o=()=>{a.length>1&&r.ribbon(a,n,34+i,X(e.col)),a=[]};e.p.forEach((n,r)=>{t(n)?r%4!=0&&a.length&&t(e.p[r+1]||[1e9,0,0])||a.push([n[0],n[1]]):o()}),o()});let i=new Mr(r.geo(),this.w.plain);i.visible=!1,this.group.add(i),this.bold.push([e,i])}}zoom(e){this.bold.forEach(([t,n],r)=>{n.visible=e>=t&&e<(this.bold[r+1]?.[0]??1e9)})}close(e,t,n){let r=1e9,i=0;return e.p.forEach((e,a)=>{let o=Math.hypot(e[0]-t,e[1]-n);o<r&&(r=o,i=a)}),i}pos(e,t){let n=1,r=e.cum.length-1;for(;n<r;){let i=n+r>>1;e.cum[i]<t?n=i+1:r=i}let i=e.p[n-1],a=e.p[n],o=e.cum[n]-e.cum[n-1]||1,s=Math.max(0,Math.min(1,(t-e.cum[n-1])/o));return[i[0]+(a[0]-i[0])*s,i[1]+(a[1]-i[1])*s,i[2]+(a[2]-i[2])*s,Math.atan2(a[1]-i[1],a[0]-i[0]),e.up[n]&&e.up[n-1]]}hours(e){let t=lp(e);if(t!==this.on&&(this.on=t,!t))for(let e of this.meshes)e.count=0}step(e,t=!0){if(!this.on)return;let n=this.meshes.map(()=>0),r=new J;for(let i of this.trains){let a=i.line,o=this.lines.indexOf(a);if(i.wait>0)i.wait-=e;else{let t=i.s,n=i.s+e*sp*i.dir;i.s=n,a.stops.find(e=>{let r=e+i.dir*63;return i.dir>0?r>t&&r<=n:r<t&&r>=n})!==void 0&&(i.wait=9),(i.s>a.len||i.s<0)&&(i.dir=-i.dir,i.s=Math.max(0,Math.min(a.len,i.s))+i.dir*op*ap,i.wait=14)}if(t)for(let e=0;e<op;e++){let t=i.s-i.dir*(e+.5)*ap;if(t<0||t>a.len)continue;let[s,c,l,u,d]=this.pos(a,t);if(!d||l<1||!this.inside(s,c))continue;let f=2.2*i.dir;r.makeRotationY(-u).setPosition(s+Math.sin(u)*f,l+.4,c-Math.cos(u)*f),this.meshes[o].setMatrixAt(n[o]++,r)}}this.meshes.forEach((e,t)=>{e.count=n[t],e.instanceMatrix.needsUpdate=!0})}along(e,t){let n=this.lines[e];return n.cum[this.close(n,t.x,t.z)]}station(e,t,n){let r=null,i=n;for(let n of this.stations){let a=Math.hypot(n.x-e,n.z-t);a<i&&(i=a,r=n)}return r}names(e){return e.lines.map(e=>this.lines[e].name)}},fp=/^(Homes|Offices and shops|Shops|Building site|Hotel|Apartments|Government office)$/,pp=class e{b={};large;some=new Map;hoods;static read=e=>e.map(([e,t,n,r,i])=>{let a=Tl(n),o=a.map(e=>e[0]),s=a.map(e=>e[1]);return{name:e,use:t,ring:a,area:r,f:i,box:[Math.min(...o),Math.min(...s),Math.max(...o),Math.max(...s)]}});constructor(t){this.large=e.read(t.spots),this.hoods=t.hoods.map(([e,t,n,r,i])=>({name:e,kn:i||``,x:t/10,z:n/10,w:[.72,.85,1][r]}))}add(t){Object.assign(this.b,t.f),this.some.set(t,e.read(t.p||[]))}drop(e){for(let t in e.f)delete this.b[t];this.some.delete(e)}spot(e,t,n=!1){let r=null;for(let i of[this.large,...this.some.values()])for(let a of i)(!r||a.area<r.area)&&(!n||a.area>4e3&&!fp.test(a.use))&&e>=a.box[0]&&e<=a.box[2]&&t>=a.box[1]&&t<=a.box[3]&&Ol(a.ring,e,t)&&(r=a);return r}hood(e,t){let n=this.hoods[0],r=1e9;for(let i of this.hoods){let a=Math.hypot(i.x-e,i.z-t)*i.w;a<r&&(r=a,n=i)}return n}},mp={Mo:`Mon`,Tu:`Tue`,We:`Wed`,Th:`Thu`,Fr:`Fri`,Sa:`Sat`,Su:`Sun`,PH:`holidays`,off:`closed`},hp=e=>e===`24/7`?`Always open`:e.replace(/\b(Mo|Tu|We|Th|Fr|Sa|Su|PH|off)\b/g,e=>mp[e]).replace(/\s*-\s*/g,` to `).replace(/;\s*/g,`, `),gp=e=>e>=1e4?`${(e/4046.86).toFixed(e>4e5?0:1)} acres`:`${Math.round(e).toLocaleString(`en-IN`)} m²`,_p=e=>e.toLowerCase().normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).replace(/[’'`.]/g,``).replace(/[^\p{L}\p{M}\p{N}]+/gu,` `).trim(),vp=e=>e.replace(/ /g,``).replace(/ph/g,`f`).replace(/w/g,`v`).replace(/oo/g,`u`).replace(/ee/g,`i`).replace(/h/g,``).replace(/(.)\1+/g,`$1`);function yp(e,t,n=!1){let r=Array.from({length:t.length+1},(e,t)=>t);for(let n=1;n<=e.length;n++){let i=[n];for(let a=1;a<=t.length;a++)i[a]=Math.min(r[a]+1,i[a-1]+1,r[a-1]+(e[n-1]===t[a-1]?0:1));r=i}return n?r[t.length]:Math.min(...r)}var bp={Area:0,Airport:0,"Metro station":3,Lake:5,"Shopping mall":5,"Railway station":5,Street:6,Park:6,Hospital:7,College:7,University:7,Temple:8},xp=class{l;constructor(e){this.l=e.flatMap(e=>[e[0],...e[7]||[]].map(t=>{let n=_p(t);return{p:e,n,b:vp(n),w:(bp[e[1]]??10)+Math.min(6,n.length/8)-Math.min(4,e[4]/700)}}))}search(e,t=8){let n=_p(e);if(!n)return[];let r=n.split(` `),i=vp(n),a=[],o=(e,t)=>a.push({p:e.p,s:t+e.w});for(let t of this.l){let a=t.n;t.p[1]===`Area`&&i.length>5&&a!==n&&Math.abs(t.b.length-i.length)<2&&yp(i,t.b,!0)<2?o(t,5):a===n?o(t,0):a.startsWith(n)?o(t,a[n.length]===` `?9:14):r.every(e=>(` `+a).includes(` `+e))?o(t,26):t.p[5]&&t.p[5].startsWith(e.trim())?o(t,14):n.length>2&&t.b.startsWith(i)?o(t,t.b===i?12:30):n.length>3&&a.includes(n)&&o(t,44)}if(a.length<3&&i.length>4){let e=new Set(a.map(e=>e.p)),t=i.length>8?2:1;for(let n of this.l)if(!e.has(n.p)&&n.b[0]===i[0]){let e=yp(i,n.b.slice(0,i.length+2));e<=t&&o(n,40+e*14)}}return[...new Set(a.sort((e,t)=>e.s-t.s||e.p[0].length-t.p[0].length).map(e=>e.p))].slice(0,t)}named(e){return e.map(e=>this.l.find(t=>t.p[1]===`Area`&&t.p[0]===e||t.p[1]===`Airport`&&t.n===_p(e))?.p).filter(e=>!!e)}},Sp=()=>isSecureContext&&`geolocation`in navigator;function Cp(e,t,n,r){let[i,a]=$f(e,t);return i>=r[0]&&i<=r[2]&&a>=r[1]&&a<=r[3]?[`You are here`,n<950?`within ${Math.max(5,Math.ceil(n/5)*5)} m`:`within about ${Math.ceil(n/1e3)} km`,Math.round(i*10),Math.round(a*10),Math.max(350,n*3),0,0]:null}var wp=e=>new Promise((t,n)=>navigator.geolocation.getCurrentPosition(({coords:r})=>{let i=Cp(r.longitude,r.latitude,r.accuracy,e);i?t(i):n(`You are outside the area this map covers. Search for a place instead.`)},e=>n(e.code===1?`Location is blocked. Allow it for this page in your browser’s settings, then try again.`:e.code===3?`Finding you took too long. Try again, near a window if you are indoors.`:`Your device could not work out where it is. Check that location is turned on, then try again.`),{enableHighAccuracy:!0,timeout:15e3,maximumAge:3e4})),Tp=e=>e===`gps`||e.length>3&&[`my location`,`current location`,`location`,`near me`,`where am i`].some(t=>t.startsWith(e)),Ep=e=>document.getElementById(e),Dp=`#ffc917`,Op=`#fffefb`,kp=`#8fb9d6`,Ap=`#a9c777`,jp=`#e2786a`,Mp=`#ecd9b4`,Np=e=>`<svg viewBox="0 0 24 24" aria-hidden="true">${e}</svg>`,Pp=e=>`<svg viewBox="0 0 44 44" aria-hidden="true">${e}</svg>`,Fp={find:`<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21" stroke-width="3"/>`,menu:`<path d="M4 6h16M4 12h16M4 18h16"/>`,world:`<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 16l5-5 4 4 3-3 6 5M15.5 8.5h.01"/>`,x:`<path d="M6 6l12 12M18 6L6 18"/>`,undo:`<path d="M9 7L4 12l5 5M4 12h10a5 5 0 010 10h-2"/>`,redo:`<path d="M15 7l5 5-5 5M20 12H10a5 5 0 000 10h2"/>`,del:`<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>`,pub:`<path d="M12 16V4M7 8l5-5 5 5M4 14v6h16v-6"/>`,done:`<path d="M4 13l5 5L20 6"/>`,rl:`<path d="M4 12a8 8 0 108-8H7M10 1L7 4l3 3"/>`,rr:`<path d="M20 12a8 8 0 11-8-8h5M14 1l3 3-3 3"/>`,zi:`<path d="M12 5v14M5 12h14" stroke-width="3"/>`,zo:`<path d="M5 12h14" stroke-width="3"/>`,jam:`<rect x="7" y="2" width="10" height="20" rx="4"/><circle cx="12" cy="7" r="1.6" fill="#d3262d"/><circle cx="12" cy="12" r="1.6" fill="#ffc917"/><circle cx="12" cy="17" r="1.6" fill="#3da35d"/>`},Ip=`<svg viewBox="0 0 34 34" aria-hidden="true"><path d="M17 3l5 14H12z" fill="#d3262d" stroke="#2b2422" stroke-width="1.6"/><path d="M17 31l5-14H12z" fill="#fffefb" stroke="#2b2422" stroke-width="1.6"/></svg>`,Lp={here:`<circle cx="22" cy="22" r="13" fill="${kp}"/><circle cx="22" cy="22" r="5" fill="#d3262d"/><path d="M22 3v9M22 32v9M3 22h9M32 22h9"/>`,map:`<path d="M4 10l12-5 12 5 12-5v29l-12 5-12-5-12 5z" fill="${Op}"/><path d="M4 26q8-7 12-3t12-1 12 1v11l-12 5-12-5-12 5z" fill="${Ap}"/><path d="M16 5v29M28 10v29M4 18q8 5 14-1t22 2"/><path d="M22 7c-9 0-9 9 0 17 9-8 9-17 0-17z" fill="#d3262d"/><circle cx="22" cy="13.5" r="2.6" fill="${Op}"/>`,inspect:`<path d="M9 36V18l9-7 9 7v18z" fill="${Mp}"/><path d="M6 20l12-10 12 10" /><path d="M15 36v-9h6v9" fill="${kp}"/><circle cx="27" cy="22" r="10" fill="${kp}" fill-opacity=".55"/><path d="M34.5 29.5l6.5 7" stroke-width="4.6"/><path d="M21.5 20q1.500-4 5.500-4.500"/>`,edit:`<path d="M5 38h34" /><path d="M7 38V23h15v15z" fill="${jp}"/><path d="M7 28h15M7 33h15M14.500 23v5M11 28v5M18 28v5M14.500 33v5"/><path d="M22 29l3-9L37 6l6 5-12 14z" fill="${Dp}"/><path d="M34 9.500l6 5M25 20l6 5M22 29l2.500-1"/>`,look:`<path d="M12 5l22 15-10 2.500 6 11-6 3-6-11-6 7z" fill="${Dp}"/>`,road:`<path d="M14 5L4 39h36L30 5z" fill="#cfcac0"/><path d="M22 7v6M22 18v7M22 30v8" stroke="${Op}" stroke-width="3"/><path d="M14 5L4 39M30 5l10 34"/>`,build:`<path d="M8 39V20h13v19z" fill="${Mp}"/><path d="M21 39V9l6-4 8 4v30z" fill="${kp}"/><path d="M12 25h5M12 31h5M25 14h6M25 20h6M25 26h6M25 32h6"/><path d="M6 20l8.500-7 8.500 7z" fill="${jp}"/>`,house:`<path d="M8 38V20l14-11 14 11v18z" fill="${Mp}"/><path d="M4 22L22 7l18 15" fill="none"/><path d="M18 38V27h8v11" fill="${kp}"/>`,flats:`<path d="M9 39V7h26v32z" fill="${Op}"/><path d="M14 13h5v4h-5zM25 13h5v4h-5zM14 21h5v4h-5zM25 21h5v4h-5zM14 29h5v4h-5zM25 29h5v4h-5z" fill="${kp}"/>`,office:`<path d="M10 39V11l12-6 12 6v28z" fill="${kp}"/><path d="M10 17h24M10 23h24M10 29h24M22 5v34"/>`,civic:`<path d="M5 18L22 7l17 11z" fill="${jp}"/><path d="M7 18h30v5H7zM5 34h34v5H5z" fill="${Mp}"/><path d="M11 23v11M18 23v11M26 23v11M33 23v11" stroke-width="3"/>`,temple:`<path d="M6 39V29h32v10z" fill="${Mp}"/><path d="M9 29l3-8h20l3 8zM13 21l2.500-7h13l2.500 7z" fill="${jp}"/><path d="M15.500 14q6.500-9 13 0z" fill="${Dp}"/><path d="M22 9V3M19 39v-7h6v7"/>`,church:`<path d="M8 39V24l14-9 14 9v15z" fill="${Op}"/><path d="M17 20V12l5-5 5 5v8" fill="${jp}"/><path d="M22 7V1M20 3h4M19 39v-8q3-4 6 0v8" fill="${kp}"/>`,mosque:`<path d="M9 39V24h26v15z" fill="${Op}"/><path d="M12 24q-1-9 10-14 11 5 10 14z" fill="#7fb68d"/><path d="M22 10V5M5 39V14l2-4 2 4v25M35 39V14l2-4 2 4v25M18 39v-7q4-5 8 0v7"/>`,plane:`<path d="M22 3q3 0 3 6v8l14 9v4l-14-5v8l5 4v3l-8-2-8 2v-3l5-4v-8L5 30v-4l14-9V9q0-6 3-6z" fill="${kp}"/>`,metro:`<rect x="9" y="6" width="26" height="27" rx="6" fill="${Op}"/><path d="M13 11h18v10H13z" fill="${kp}"/><path d="M9 26h26" stroke="#7b4a9c" stroke-width="4"/><path d="M14 33l-5 7M30 33l5 7M12 37h20"/>`,park:`<path d="M22 39V22" stroke-width="3.500"/><path d="M22 28q-14 3-15-6 0-6 6-7 1-9 9-9t10 8q7 2 6 9-2 8-16 5z" fill="${Ap}"/><path d="M22 28l5-5M8 39h28"/>`,water:`<path d="M4 25q18-14 36 0-4 13-18 13T4 25z" fill="${kp}"/><path d="M12 27q4-3 8 0M22 32q4-3 8 0M9 17V8M13 19V6M35 18V9"/>`,sport:`<ellipse cx="22" cy="24" rx="18" ry="12" fill="${Mp}"/><ellipse cx="22" cy="24" rx="11" ry="6.500" fill="${Ap}"/><path d="M8 17V8M36 17V8"/>`,street:`<path d="M15 5L5 39h34L29 5z" fill="#cfcac0"/><path d="M22 7v6M22 18v7M22 30v8" stroke="${Op}" stroke-width="3"/>`,shed:`<path d="M6 38V20l16-9 16 9v18z" fill="#dcd8ce"/><path d="M13 38V25h18v13M13 30h18"/>`,site:`<path d="M30 40V6M10 11h28M30 6L14 11M16 11v8" /><path d="M12 19h8v6h-8z" fill="${jp}"/><path d="M6 40V30h16v10z" fill="${Mp}"/>`,area:`<path d="M22 4c-15 0-15 17 0 34 15-17 15-34 0-34z" fill="#d3262d"/><circle cx="22" cy="16" r="5.500" fill="${Op}"/>`,stay:`<path d="M5 34V12M5 28h34v6M39 28v-5q0-5-6-5H18v10" fill="${jp}"/><circle cx="12" cy="22" r="4" fill="${Op}"/>`,book:`<path d="M22 12Q14 6 4 9v25q10-3 18 3 8-6 18-3V9q-10-3-18 3z" fill="${Op}"/><path d="M22 12v25M9 16q5-1 9 1M9 22q5-1 9 1M35 16q-5-1-9 1M35 22q-5-1-9 1"/>`,care:`<rect x="6" y="9" width="32" height="28" rx="4" fill="${Op}"/><path d="M22 15v16M14 23h16" stroke="#d3262d" stroke-width="5"/>`,monument:`<path d="M17 34l2-24 3-5 3 5 2 24z" fill="${Mp}"/><path d="M11 39v-5h22v5z" fill="#cfcac0"/>`},Rp=[`house`,`flats`,`office`,`civic`,`temple`,`church`,`mosque`,`shed`,`site`,`metro`],zp=(e=``,t=-1)=>{let n=[[/airport|airfield|hangar/i,`plane`],[/government|\bcourt\b/i,`civic`],[/temple/i,`temple`],[/church|cathedral|chapel/i,`church`],[/mosque/i,`mosque`],[/school|college|university|library|campus/i,`book`],[/hospital|clinic/i,`care`],[/hotel|hostel|guest|holiday/i,`stay`],[/lake|pond|water|swimming/i,`water`],[/stadium|sport|field|track|golf|playground/i,`sport`],[/park|garden|green|wood|nursery|cemetery/i,`park`],[/memorial|monument|artwork/i,`monument`],[/metro/i,`metro`],[/building site/i,`site`],[/apartments/i,`flats`],[/house|homes/i,`house`],[/office|shop|mall|store|market|bank|restaurant|caf|industrial|supermarket|bar|pub\b/i,`office`],[/court|government|police|post|hall|museum|gallery|theatre|cinema|landmark|centre|club|station|embassy/i,`civic`]].find(t=>t[0].test(e));return n?n[1]:Rp[t]||`area`},Bp=`<path d="M12 33q-7 0-7-7 0-6 7-7 2-9 11-8 7 0 9 7 8 0 8 8 0 7-8 7z" fill="#fffefb"/>`,Vp=`<g stroke="#e39a00"><circle cx="22" cy="22" r="8.500" fill="#ffc917" stroke="#2b2422"/><path d="M22 5v5M22 34v5M5 22h5M34 22h5M10 10l3.500 3.500M30.500 30.500L34 34M34 10l-3.500 3.500M13.500 30.500L10 34"/></g>`,Hp=`<path d="M29 31A14 14 0 0119 8a14.500 14.500 0 1017 21 13 13 0 01-7 2z" fill="#f3e9b8"/>`,Up=(e,t)=>e===`sun`?t?Hp:Vp:`${e===`part`?`<g transform="translate(9 -7) scale(.85)">${t?Hp:Vp}</g>`:``}<g transform="translate(0 ${e===`part`?4:-4})">${Bp}</g>${e===`rain`||e===`storm`?`<path d="M14 32l-2.500 7M22 32l-2.500 7M30 32l-2.500 7" stroke="#2a6fb5" stroke-width="2.600"/>`:``}${e===`storm`?`<path d="M25 24l-6 9h6l-4 9" stroke="#e39a00" stroke-width="2.600"/>`:``}${e===`fog`?`<path d="M8 34h28M12 39h20" stroke="#8a97a0"/>`:``}`,Wp=(e,t=``,n=``)=>{let r=document.createElement(e);return t&&(r.textContent=t),n&&(r.className=n),r},Gp=class{w=null;lost=!1;ms=0;flow=``;seen=0;why=``;label=``;day=-1;constructor(){let e=Wp(`button`);e.type=`button`,e.innerHTML=`<output id="clock"></output><span id="date"></span><span id="wx"></span>`+Np(`<path class="chev" d="M6 15l6-6 6 6"/>`),e.onclick=()=>{let e=!Ep(`live`).classList.contains(`small`);this.fold(e)};let t=Wp(`div`);t.innerHTML=`<svg id="sky" viewBox="0 0 280 78" role="img"></svg><dl id="facts"></dl><p></p>`,Ep(`live`).append(e,...t.childNodes),this.fold(!0),this.weather(null)}fold(e){Ep(`live`).classList.toggle(`small`,e);let t=Ep(`live`).querySelector(`button`);t.setAttribute(`aria-expanded`,String(!e)),t.title=e?`Show date, weather and traffic`:`Show less`}was=!1;edit(e){e?(this.was=Ep(`live`).classList.contains(`small`),this.fold(!0)):this.fold(this.was)}time(e){this.ms=e;let t=jf(e),n=Mf(e);Ep(`clock`).textContent=Pf(t),Ep(`date`).textContent=Ff(e);let r=e=>e/24*280,i=e=>45-e/80*36,a=e-t*36e5,o=Nf(e),s=Math.floor((e+198e5)/864e5),c=Ep(`sky`);if(s!==this.day){this.day=s;let e=Array.from({length:97},(e,t)=>[r(t/4),i(Mf(a+t*9e5).el)]).map((e,t)=>(t?`L`:`M`)+e.map(e=>e.toFixed(1))).join(``);c.innerHTML=`<clipPath id="box"><rect width="280" height="62" rx="10"/></clipPath><g clip-path="url(#box)"><rect width="280" height="62" fill="#3c4470"/><rect x="${r(o.rise)}" width="${r(o.set)-r(o.rise)}" height="62" fill="#cfe6ee"/><path d="${e}" stroke="#ffc917" stroke-width="2.500" stroke-dasharray="1 5" stroke-linecap="round" fill="none"/><path d="M0 46q35-5 70-1t70-1 70 1 70-1V62H0Z" fill="#a9c777" stroke="#2b2422" stroke-width="1.800"/></g><g id="ball"></g><text x="${r(o.rise)}" y="75" text-anchor="middle">Sunrise ${Pf(o.rise)}</text><text x="${r(o.set)}" y="75" text-anchor="middle">Sunset ${Pf(o.set)}</text>`}c.setAttribute(`aria-label`,`The sun is ${n.el>0?Math.round(n.el)+`° above`:`below`} the horizon, to the ${zf(n.az)}.`),Ep(`ball`).innerHTML=n.el>-.8?`<circle cx="${r(t)}" cy="${i(n.el)}" r="8" fill="#ffc917" stroke="#2b2422" stroke-width="2"/>`:`<circle cx="${r(t)}" cy="16" r="6" fill="#f3e9b8" stroke="#2b2422" stroke-width="2"/>`,this.draw()}weather(e,t=!1){e&&(this.w=e),this.lost=t,this.draw()}traffic(e,t,n,r){(e!==this.flow||r!==this.label||t!==this.seen||n!==this.why)&&(this.flow=e,this.seen=t,this.why=n,this.label=r,this.draw())}line(){let e=this.w;return`${Pf(jf(this.ms))}${e?` · ${Math.round(e.temp)}°C, ${If(e.code)[0].toLowerCase()}`:``}`}draw(){let e=this.w,t=Ep(`facts`),n=(e,n)=>{let r=Wp(`div`);r.append(Wp(`dt`,e),Wp(`dd`,n)),t.append(r)};t.replaceChildren(),Ep(`wx`).replaceChildren();let r=this.ms>0&&Mf(this.ms).el<-.8;if(e){let[t,i]=If(e.code);Ep(`wx`).innerHTML=Pp(Up(i,r)),Ep(`wx`).append(Wp(`b`,Math.round(e.temp)+`°`),Wp(`span`,t)),n(`Feels like`,Math.round(e.feels)+`°C`),n(`Humidity`,Math.round(e.hum)+`%`),n(`Wind`,`${Math.round(e.wind)} km/h ${zf(e.from)}`),e.chance!==null&&n(`Rain, next 6 hours`,e.chance+`%`),e.aqi!==null&&n(`Air (US AQI)`,`${Math.round(e.aqi)}, ${Lf(e.aqi)}`)}this.flow&&n(this.label,this.flow),Ep(`live`).querySelector(`p`).textContent=(this.seen?`${this.label.startsWith(`Bus`)?`Buses over the hour to`:`Traffic at`} ${Pf(jf(this.seen))}. `:this.why?this.why+` `:``)+(e?`Weather for ${Pf(jf(e.at))}${this.lost?`. Could not refresh it`:``}.`:this.lost?`Live weather can’t be reached right now. Trying again soon.`:`Fetching the weather…`)}},Kp=class{unpin;pinned=!1;key=``;constructor(e){this.unpin=e}hide(){Ep(`card`).hidden=!0,this.pinned=!1,this.key=``}show(e,t,n,r,i){let a=Ep(`card`);if(e!==this.key||i!==this.pinned||a.hidden){this.key=e,this.pinned=i;let n=t(),r=Wp(`header`),o=Wp(`div`);if(r.innerHTML=Pp(Lp[n.pic]||Lp.area),o.append(Wp(`h2`,n.title)),n.kn&&n.kn!==n.title){let e=Wp(`i`,n.kn);e.lang=`kn`,o.append(e)}if(o.append(Wp(`p`,n.kind,`kind`)),r.append(o),a.replaceChildren(r),n.badge&&a.append(Wp(`span`,n.badge,`badge`)),n.say&&a.append(Wp(`p`,n.say,`say`)),n.rows.length){let e=Wp(`dl`);for(let[t,r]of n.rows)e.append(Wp(`dt`,t),Wp(`dd`,r));a.append(e)}if(n.wiki&&i){let e=Wp(`a`,`Read more on Wikipedia`);e.href=`https://en.wikipedia.org/wiki/`+encodeURIComponent(n.wiki.replace(/ /g,`_`)),e.target=`_blank`,e.rel=`noopener`,a.append(e)}else n.wiki&&a.append(Wp(`p`,`Click to keep this open and read more.`,`hint`));if(i){let e=Wp(`button`,``,`x`);e.innerHTML=Np(Fp.x),e.setAttribute(`aria-label`,`Close`),e.onclick=this.unpin,a.append(e)}a.classList.toggle(`pin`,i),a.hidden=!1}let o=a.getBoundingClientRect(),s=n+20,c=r+18;s+o.width>innerWidth-10&&(s=n-o.width-18),c+o.height>innerHeight-24&&(c=r-o.height-14>8?r-o.height-14:Math.max(8,innerHeight-24-o.height)),a.style.left=Math.max(8,s)+`px`,a.style.top=c+`px`}},qp=class{lays=[...document.querySelectorAll(`#art .lay`)];open=!0;constructor(e){this.sky(Date.now()),e||Ep(`title`).addEventListener(`pointermove`,e=>{if(e.pointerType!==`mouse`)return;let t=e.clientX/innerWidth-.5,n=e.clientY/innerHeight-.5;for(let e of this.lays)e.style.transform=`translate(${-t*+e.dataset.k*.4}px,${-n*+e.dataset.k*.16}px)`})}sky(e){let t=Mf(e),n=jf(e),r=Ep(`title`);r.classList.toggle(`low`,t.el>-8&&t.el<11),r.classList.toggle(`dark`,t.el<=-8);let i=t.el>-8;r.style.setProperty(`--ox`,(i?12+Math.max(0,Math.min(1,(n-6)/12.5))*76:82)+`%`),r.style.setProperty(`--oy`,(i?48-Math.max(0,t.el)*.5:17)+`%`)}progress(e,t){Ep(`bar`).style.width=`calc(${Math.min(100,e)}% - 8px)`,t&&(Ep(`enterText`).textContent=t)}ready(e,t){let n=Ep(`enter`),r=Ep(`title`);document.body.classList.add(`drawn`),Ep(`enterText`).textContent=e,n.disabled=!1,n.onclick=()=>{this.open&&(this.leave(),t())},r.onclick=e=>{e.target===r&&n.click()},addEventListener(`keydown`,e=>{e.key===`Escape`&&this.open&&n.click()}),document.activeElement===document.body&&n.focus({preventScroll:!0})}leave(){this.open=!1,Ep(`app`).inert=!1,document.body.classList.remove(`intro`),Ep(`title`).classList.add(`gone`),Ep(`title`).inert=!0,setTimeout(()=>Ep(`title`).remove(),600)}},Jp=e=>document.getElementById(e),Yp=[`Whitefield`,`Marathahalli`,`Electronic City`,`Bannerughatta`,`Hebbal`,`Koramangala`,`Yelahanka`,`Airport`],Xp=[`My location`,`Go to where you are now`,0,0,0,0,0],Zp=class{go;bounds;f=null;wait=null;list=[];at=-1;asked=0;open=!1;constructor(e,t){this.go=e,this.bounds=t;let n=Jp(`findBtn`),r=Jp(`findIn`),i=Jp(`findList`);n.innerHTML=Np(Fp.find),Jp(`findX`).innerHTML=Np(Fp.x),n.onclick=()=>this.open?r.focus():this.show(),Jp(`findX`).onclick=()=>{this.hide(),n.focus()},r.oninput=()=>this.draw(),r.onkeydown=e=>{if(e.stopPropagation(),e.key===`Escape`)e.preventDefault(),this.hide(),n.focus();else if(e.key===`ArrowDown`||e.key===`ArrowUp`)e.preventDefault(),this.list.length&&this.mark((this.at+(e.key===`ArrowDown`?1:this.at<0?0:-1)+this.list.length)%this.list.length);else if(e.key===`Enter`&&!e.isComposing){e.preventDefault();let t=this.list[Math.max(0,this.at)];t&&this.pick(t)}},i.onpointerdown=e=>e.preventDefault(),i.onclick=e=>{let t=e.target.closest(`[data-i]`);t&&this.pick(this.list[+t.dataset.i])},addEventListener(`pointerdown`,e=>{this.open&&!e.target.closest?.(`#find`)&&this.hide()},!0)}show(){this.open=!0,Jp(`find`).classList.add(`on`),document.body.classList.add(`finding`),Jp(`findBtn`).setAttribute(`aria-expanded`,`true`);let e=Jp(`findIn`);e.hidden=Jp(`findX`).hidden=!1,e.focus(),e.select(),this.draw()}hide(){this.open=!1,this.asked++,Jp(`find`).classList.remove(`on`),document.body.classList.remove(`finding`),Jp(`findBtn`).setAttribute(`aria-expanded`,`false`),Jp(`findIn`).hidden=Jp(`findX`).hidden=Jp(`findList`).hidden=Jp(`findSay`).hidden=!0,Jp(`findIn`).setAttribute(`aria-expanded`,`false`)}load(){return this.wait||=fetch(`./map/find.json`).then(e=>{if(!e.ok)throw e.status;return e.json()}).then(e=>{this.f=new xp(e)}).catch(()=>{throw this.wait=null,this.say(`Could not load the list of places. Check your connection, then type again.`),0})}say(e){Jp(`findSay`).textContent=e,Jp(`findSay`).hidden=!e||!this.open}draw(){if(this.asked++,!this.f){this.say(`Loading places…`),this.load().then(()=>{this.open&&this.draw()},()=>{});return}let e=Jp(`findIn`).value.trim(),t=Jp(`findList`);this.list=e?this.f.search(e):this.f.named(Yp),Sp()&&(!e||Tp(_p(e)))&&this.list.unshift(Xp),this.say(e&&!this.list.length?`Nothing called “${e.slice(0,40)}” on this map.`:``),t.hidden=!this.list.length,Jp(`findIn`).setAttribute(`aria-expanded`,String(!t.hidden)),t.replaceChildren(...this.list.map((e,t)=>{let n=document.createElement(`li`),r=document.createElement(`span`),i=document.createElement(`b`),a=document.createElement(`small`);return n.id=`find`+t,n.setAttribute(`role`,`option`),n.dataset.i=String(t),n.innerHTML=Pp(Lp[e===Xp?`here`:e[1]===`Area`?`area`:e[1]===`Street`?`street`:zp(e[1])]),i.textContent=e[0],a.textContent=e[1]+(e[6]?`, `+e[6]:``),r.append(i,a),n.append(r),n})),this.mark(e&&this.list.length?0:-1)}mark(e){this.at=e,[...Jp(`findList`).children].forEach((t,n)=>t.setAttribute(`aria-selected`,String(n===e)));let t=Jp(`findIn`);e>=0?(t.setAttribute(`aria-activedescendant`,`find`+e),Jp(`findList`).children[e].scrollIntoView({block:`nearest`})):t.removeAttribute(`aria-activedescendant`)}async here(){let e=++this.asked;this.say(`Finding you… Your browser may ask for permission.`);try{let t=await wp(this.bounds);e===this.asked&&(Jp(`findIn`).value=``,this.leave(t,!0))}catch(t){e===this.asked&&this.say(String(t))}}pick(e){e===Xp?this.here():(Jp(`findIn`).value=e[0],this.leave(e))}leave(e,t=!1){this.hide(),Jp(`findBtn`).focus({preventScroll:!0}),this.go(e,t)}},$=e=>document.getElementById(e),Qp=matchMedia(`(prefers-reduced-motion: reduce)`).matches,$p=new qp(Qp),em=[171e4,43e5,215e4,42e4];async function tm(){let e=[`base`,`net`,`traffic`,`places`],t=em.reduce((e,t)=>e+t),n=[],r=0,i=new TextDecoder;return await Promise.all(e.map(async(e,a)=>{let o=await fetch(`./map/${e}.json`);if(!o.ok||!o.body)throw Error(e);let s=o.body.getReader(),c=[];for(;;){let{done:e,value:n}=await s.read();if(e)break;c.push(n),r+=n.length,$p.progress(Math.min(80,r/t*80))}let l=new Uint8Array(c.reduce((e,t)=>e+t.length,0)),u=0;for(let e of c)l.set(e,u),u+=e.length;n[a]=JSON.parse(i.decode(l))})),n}async function nm(){let[e,t,n,r]=await tm(),i=Ll(t);$p.progress(82,`Inking ${(Math.round(e.buildings/1e3)*1e3).toLocaleString(`en-IN`)} buildings…`),await new Promise(e=>setTimeout(e,30));let a=$(`view`),o=new xl({canvas:a,antialias:!0,preserveDrawingBuffer:!0,powerPreference:`high-performance`});o.shadowMap.enabled=!0,o.shadowMap.type=1,o.shadowMap.autoUpdate=!1;let s=Math.min(devicePixelRatio||1,2);o.setPixelRatio(s),$d.net=i,e.map&&($d.map=e.map);let c=Math.min(innerWidth,innerHeight)<600||(navigator.deviceMemory||8)<4,l=new $u(e,i,c),u=new dp(l,e),d=new td(i,n),f=new $d,p=new id(l,d),m=new Sf(l,d,f,p),h=l.scene,g=new wl(o,Iu),_=qd(),v=!!_&&f.load(_),y=new pp(r),b=new Gp,x=new rp(i,l.b),S=new Va(`#fff`,2),C=new Ea(`#fff`,`#a88`,1);S.castShadow=!0,S.shadow.mapSize.set(4096,4096),S.shadow.bias=-4e-4,S.shadow.normalBias=.6,h.add(S,S.target,C);let w=[[-90,`#2c3350`,`#9fb2ee`,.5,`#7c8ac4`,`#5b5f86`,1,1],[-11,`#2c3350`,`#9fb2ee`,.5,`#7c8ac4`,`#5b5f86`,1,1],[-5,`#6a6a92`,`#a9aee6`,.6,`#9a9ccb`,`#6f6c90`,1.15,.85],[1,`#f8decf`,`#ffc09a`,1.25,`#f0dfe0`,`#dac7be`,1.9,.22],[10,`#fdf4e6`,`#ffe0b8`,1.5,`#f5f2f4`,`#ddd2c6`,2.1,0],[35,`#fdfcf8`,`#fffaf0`,1.5,`#f8fafc`,`#dfdcd6`,2.3,0],[90,`#fdfcf8`,`#fffaf0`,1.5,`#f8fafc`,`#dfdcd6`,2.3,0]],T=new fn,E=new fn,D=(e,t,n)=>T.set(e).lerp(E.set(t),n),O={el:50,az:180},k=null;function A(){let e=O.el,t=1;for(;w[t][0]<e;)t++;let n=w[t-1],r=w[t],i=(e-n[0])/(r[0]-n[0]),a=n[7]+(r[7]-n[7])*i,o=(k?.cloud??0)**2*(1-a);l.backdrop.material.color.copy(D(n[1],r[1],i).lerp(E.set(`#e6e8e8`),o*.7)),h.background=T.clone(),S.color.copy(D(n[2],r[2],i)),S.intensity=(n[3]+(r[3]-n[3])*i)*(1-o*.6),C.color.copy(D(n[4],r[4],i)),C.groundColor.copy(D(n[5],r[5],i)),C.intensity=(n[6]+(r[6]-n[6])*i)*(1+o*.1),Iu.value=a,l.lampMat.visible=a>.1,l.lampMat.opacity=a*.5,p.beams.visible=a>.25,p.beams.material.opacity=a*.4,document.body.classList.toggle(`night`,a>.5);let[,s]=k?If(k.code):[``,`sun`];g.u.cloud.value=k?.cloud??0,g.u.rain.value=s===`rain`||s===`storm`?Math.min(.9,.35+(k.rain||0)*.12):0,g.u.fog.value=+(s===`fog`),ne=!0}let ee=new za(-1,1,1,-1,500,24e3),j=(l.b[2]-l.b[0]+l.b[3]-l.b[1])*.373,M=new K(-820,0,-80),N=760,P=.785,F=P,te=.64,I=()=>{let e=innerWidth/innerHeight,t=Math.max(12e3,N*.8+2e3);ee.far=t*2,ee.top=N/2,ee.bottom=-N/2,ee.left=-N*e/2,ee.right=N*e/2,ee.position.set(M.x+Math.sin(P)*Math.cos(te)*t,Math.sin(te)*t,M.z+Math.cos(P)*Math.cos(te)*t),ee.lookAt(M),ee.updateProjectionMatrix(),ee.updateMatrixWorld();let n=Math.min(2600,N*Math.max(1,e)*.72+120),r=O.el>-.5,i=(r?Math.max(9,O.el):48)*Math.PI/180,a=(r?O.az:150)*Math.PI/180,s=Math.round(M.x/4)*4,c=Math.round(M.z/4)*4;S.target.position.set(s,0,c),S.position.set(s+Math.sin(a)*Math.cos(i)*4200,Math.sin(i)*4200,c-Math.cos(a)*Math.cos(i)*4200);let l=S.shadow.camera;l.left=l.bottom=-n,l.right=l.top=n,l.near=100,l.far=9e3,l.updateProjectionMatrix(),S.shadow.radius=2,o.shadowMap.needsUpdate=!0,$(`north`).firstElementChild.style.transform=`rotate(${P}rad)`,ne=!0},ne=!0;$(`north`).innerHTML=Ip;let re=()=>{o.setSize(innerWidth,innerHeight,!1),g.size(innerWidth,innerHeight,o.getPixelRatio()),I(),g.render(h,ee,M,d.hour)};addEventListener(`resize`,re);let ie=new ao,ae=new st,oe=new fr(new K(0,1,0),0),L=new K,se=(e,t)=>(ie.setFromCamera(ae.set(e/innerWidth*2-1,1-t/innerHeight*2),ee),ie.ray.intersectPlane(oe,L)),ce=()=>{M.x=Math.max(l.b[0],Math.min(l.b[2],M.x)),M.z=Math.max(l.b[1],Math.min(l.b[3],M.z))},le=(e,t=innerWidth/2,n=innerHeight/2)=>{let r=se(t,n).clone();N=Math.max(80,Math.min(j,N*e)),I();let i=se(t,n);M.x+=r.x-i.x,M.z+=r.z-i.z,ce(),I()},ue=e=>{F=Math.round((F+e*Math.PI/4)/(Math.PI/4))*Math.PI/4,Qp&&(P=F,I())},de=`look`,fe=`street`,pe=!0,me=`map`,R=null,he=null,ge=null,_e=!1,ve=i.edges.length,ye=new an,be=new an;h.add(ye,be);let xe=new br({color:`#ffc917`,transparent:!0,opacity:.6,side:2}),Se=new br({color:`#d3222a`,transparent:!0,opacity:.55,side:2}),Ce=new br({color:`#2b7de0`,transparent:!0,opacity:.6}),we=new br({color:`#1c5fb8`,transparent:!0,opacity:.95});for(let e of[xe,Se,Ce,we])Cl(e);for(let e of[Ce,we])e.depthTest=!1;ye.renderOrder=be.renderOrder=5;let Te=e=>{for(let t of[...e.children])e.remove(t),t.geometry.dispose()},Ee=(e,t,n)=>{let r=new Il,i=e.h+.6,a=X(`#fff`),o=e.ring;o.forEach((t,n)=>{let s=o[(n+1)%o.length],c=e.c[0],l=e.c[1],u=1.015,d=e=>[c+(e[0]-c)*u,l+(e[1]-l)*u],f=d(t),p=d(s),m=[r.v(f[0],0,f[1],0,1,0,a),r.v(p[0],0,p[1],0,1,0,a),r.v(f[0],i,f[1],0,1,0,a),r.v(p[0],i,p[1],0,1,0,a)];r.i.push(m[0],m[2],m[1],m[1],m[2],m[3])}),r.poly(o,[],i,a),n.add(new Mr(r.geo(),t))},De=(e,t,n,r,i=.5)=>{let a=new Il;a.ribbon(e,t,i,X(`#fff`)),r.add(new Mr(a.geo(),n))},Oe=0,ke=e=>{let t=$(`toast`);t.textContent=e,t.classList.add(`on`),clearTimeout(Oe),Oe=setTimeout(()=>t.classList.remove(`on`),3200)},Ae=(e,t=0,n=0,r=!1)=>{let i=$(`tip`);i.hidden=!e,e&&(i.textContent=e,i.classList.toggle(`no`,r),i.style.left=Math.min(innerWidth-200,t+16)+`px`,i.style.top=Math.max(70,n-34)+`px`)},z=(e,t)=>f.visit?(ke(`Choose “Remix this city” to change it.`),!1):(f.do(e,t),je(),jt(),!0),je=()=>{let e=R?.e===void 0?null:m.T.E[R.e];m.apply(),o.shadowMap.needsUpdate=!0,Me(e)},Me=e=>{if(e){let t=(e.s0+e.s1)/2,n=m.T.act.find(n=>{let r=m.T.E[n];return r.parent===e.parent&&r.s0<=t&&r.s1>=t});n===void 0?nt(null):R={e:n}}},Ne=()=>{if(N>3e3||pn.size||ge||_n)return;let e=R?.e===void 0?null:m.T.E[R.e];m.streets(M.x,M.z,Math.max(900,Math.min(2200,Math.hypot(En()/2,N/1.19)+150)))&&(Me(e),vt=``)},B=e=>e.map(e=>[+e[0].toFixed(1),+e[1].toFixed(1)]),Pe=()=>Math.max(12,N*.02),Fe=(e,t)=>{let n=m.shape(e,t),r=[...new Set(n.surf.flatMap(t=>l.touching(t,n.w/2+(e===`path`||e===`fly`?.3:1.8),e===`fly`?6.2:0)))];return{...n,rm:r,hit:m.pieceOn(n.surf,n.w/2)}},V={street:12,avenue:12,fly:80,under:120,path:6},Ie=(e,t)=>{let n=!t.hit;for(let e of t.surf)De(e,t.w,n?Ce:Se,be,t.y?e=>t.y(e)+.6:.6);if(e===`under`){let e=du(t.len),r=new Il;for(let n=e;n<t.len-e;n+=12){let[e,i]=l.at(t.line,n);r.disc(e,i,1.6,.7,X(`#fff`))}r.count&&be.add(new Mr(r.geo(),n?Ce:Se))}return t.rm.slice(0,60).forEach(e=>Ee(e,Se,be)),n},Le=e=>e.hit?`Your ${e.hit} is in the way`:`${Math.round(e.len)} m${e.rm.length?`, clears ${e.rm.length} building${e.rm.length>1?`s`:``}`:``}`,Re=(e,t,n,r,i=1)=>{let a=new Il;a.disc(e[0],e[1],t,i,X(`#fff`),20);let o=new Mr(a.geo(),n);o.renderOrder=3,r.add(o)},ze=e=>(e===`avenue`||e===`under`?`an `:`a `)+au[e].name.toLowerCase();function Be(e,t,n,r){Te(be);let i=m.snap(e,t,Pe()),a=i.to===`junction`?`this junction`:i.name;if(Re(i.p,i.to===`free`?3:7,i.to===`free`?Ce:xe,be),!he)return Ae(i.to===`free`?`Start here, or closer to a street to join it`:`Start at ${a}`,n,r);let o=he.p[he.p.length-1],s=i.to===`free`&&he.p.length>1&&Math.hypot(o[0]-e,o[1]-t)<Pe()*.6,c=Fe(fe,s?he.p:[...he.p,i.p]);if(c.len<4)return;let l=Ie(fe,c);Ae(`${Le(c)}. ${s?`Click to end here`:i.to===`free`?`Click to bend, twice to end`:`Click to join ${a}`}`,n,r,!l)}function Ve(e,t){let n=Fe(fe,e);if(n.len<V[fe])return ke(`Too short. ${ze(fe)[0].toUpperCase()+ze(fe).slice(1)} needs at least ${V[fe]} m.`);if(n.hit)return ke(`Your ${n.hit} is in the way.`);if((fe===`fly`||fe===`under`)&&!(t&&he.joined))return ke(`Both ends of ${ze(fe)} must join a street.`);if(z({t:`road2`,kind:fe,p:B(e),rm:n.rm.map(e=>e.id)},`Built ${ze(fe)}`)){let e=t||he.joined;he=null,Te(be),Ae(null),ke(fe===`path`?`Footpath open.`:e?`${au[fe].name} open. Drivers are finding new routes.`:`${au[fe].name} built, but it joins no street yet.`)}}let He=(e,t)=>{let n=e.map(e=>m.T.E[e]);return z({t:`multi`,ops:n.map(e=>({t:`rip`,e:e.parent,on:!0,...Ue(e)}))},`Removed ${t}`)},Ue=e=>{let t=e.kind?e.s1:m.N.lenOf(e.parent);return!e.kind&&(e.s0>0||e.s1<t-.01)?{r:[+e.s0.toFixed(2),+e.s1.toFixed(2)]}:{}},We=e=>m.T.act.filter(t=>m.T.E[t].parent===e.parent),Ge=(e,t,n,r=1.5)=>{for(let i of e.surf)De(i,e.w+r,t,n,e.kind===`fly`?t=>e.y(t)+.4:.48)},Ke=()=>{let e=R?.e===void 0?null:m.T.E[R.e],t=R?.path??(e?.kind?e.parent-ve:-1),n=m.state?.roads[t];return!n||de!==`look`||me!==`edit`?[]:[...n.p.map((e,r)=>({n:t,p:n.p,at:e,i:r,mid:!1})),...n.p.slice(1).map((e,r)=>({n:t,p:n.p,at:[(e[0]+n.p[r][0])/2,(e[1]+n.p[r][1])/2],i:r,mid:!0}))]},qe=(e,t,n,r)=>{let i=ge,a=m.state.roads[i.n].kind,o=i.i===0||i.i===i.p.length-1?m.snap(e,t,Pe(),ve+i.n):{p:[e,t]};i.p[i.i]=o.p,Te(be);let s=Fe(a,i.p),c=Ie(a,s);return Re(o.p,Math.max(4,N*.007),xe,be,1.2),Ae(Le(s),n,r,!c),s},H=(e,t,n,r)=>{let i=qe(e,t,n,r),a=ge,o=m.state.roads[a.n].kind;if(ge=null,Te(be),Ae(null),i.hit)return ke(`Your ${i.hit} is in the way.`);if(i.len<V[o])return ke(`That would make it too short.`);z({t:`bend`,n:a.n,p:B(a.p),rm:i.rm.map(e=>e.id)},`Reshaped ${ze(o)}`)&&rt()},U=new fr(new K(0,1,0),0),Je=new K,Ye=new K,W=(e,t=``,n=``)=>{let r=document.createElement(e);return t&&(r.textContent=t),n&&(r.className=n),r},Xe=(e,t,n=``,r)=>{let i=W(`button`,e,n);return i.type=`button`,i.onclick=t,r!==void 0&&i.setAttribute(`aria-pressed`,String(r)),i},G=new wf({W:l,D:m,G:f,R:o,S:h,aim:(e,t,n)=>{ie.setFromCamera(ae.set(e/innerWidth*2-1,1-t/innerHeight*2),ee),U.constant=-n;let r=ie.ray.intersectPlane(U,Je);return r?[r.x,r.z]:null},screen:(e,t,n)=>(Ye.set(e,t,n).project(ee),[(Ye.x+1)/2*innerWidth,(1-Ye.y)/2*innerHeight]),perPx:()=>N/innerHeight,toast:ke,tip:Ae,act:z,redraw:()=>{o.shadowMap.needsUpdate=!0},refresh:()=>{Yt(),rt(),jt()},el:W,btn:Xe,mats:{hl:xe,bad:Se,knob:we},built:e=>{Jt(`look`),nt({p:e})}});function Ze(e,t){let n=se(e,t);if(n){if(me!==`edit`)me===`inspect`&&!ut.pinned&&pt(e,t,!1);else{if(de===`road`)return Be(n.x,n.z,e,t);if(de===`raze`){Te(be);let r=ie.intersectObjects(m.placedMeshes)[0];if(r){Ae(`Delete ${Ud(m.state.placed[r.object.userData.n]).name.toLowerCase()}`,e,t);return}let i=l.pick(ie);if(i){Ee(i,Se,be),Ae(`Delete ${i.name||Ku[i.kind].toLowerCase()}${i.heritage?` (heritage)`:``}`,e,t);return}let a=m.pathAt(n.x,n.z,1.5);if(a>=0)return De(m.T.paths.find(e=>e.n===a).line,5,Se,be),Ae(`Delete this footpath`,e,t);let o=m.roadAt(n.x,n.z,1)[0];if(o===void 0)return Ae(null);let s=m.T.E[o];(s.kind?We(s):[o]).forEach(e=>Ge(m.T.E[e],Se,be)),Ae(`Delete ${s.kind?m.nameOf(s).toLowerCase():`this block of `+m.nameOf(s)}`,e,t)}else{if(de===`build`)return Te(be),Ae(null),G.hover(e,t,be);Ae(null)}}}}function Qe(e,t){let n=se(e,t);if(!n)return;let r=n.x,i=n.z;if(me===`inspect`)return pt(e,t,!0);if(me===`map`)ct||(ct=!0,ke(`Turn on Inspect to see what things are.`));else if(de===`look`){let e=ie.intersectObjects(m.placedMeshes)[0],t=l.pick(ie);if(e)nt({p:e.object.userData.n});else if(t)nt({b:t});else{let e=m.junctionAt(r,i,Math.max(6.5,N*.008));if(e)return nt({j:e.p});let t=m.roadAt(r,i,5)[0],n=m.pathAt(r,i,2);nt(n>=0&&(t===void 0||!m.roadAt(r,i,0).length)?{path:n}:t===void 0?null:{e:t})}}else if(de===`raze`){let e=ie.intersectObjects(m.placedMeshes)[0];if(e)z({t:`rmp`,n:e.object.userData.n},`Removed a new building`);else{let e=l.pick(ie);if(e)$e(e);else{let e=m.pathAt(r,i,1.5),t=m.roadAt(r,i,1)[0];if(e>=0)z({t:`rip`,e:ve+e,on:!0},`Removed a footpath`);else if(t!==void 0){let e=m.T.E[t];He(e.kind?We(e):[t],m.nameOf(e))}}}Te(be),Ae(null)}else if(de===`build`)Te(be),Ae(null),G.click(e,t);else{let e=m.snap(r,i,Pe());if(!he){he={p:[e.p],joined:e.to!==`free`};return}let t=he.p[he.p.length-1];if(e.to!==`free`){Math.hypot(e.p[0]-t[0],e.p[1]-t[1])>3&&Ve([...he.p,e.p],!0);return}if(Math.hypot(r-t[0],i-t[1])<Pe()*.6){he.p.length>1&&Ve(he.p,!1);return}he.p.push([r,i])}}let $e=e=>{z({t:`rm`,id:e.id,x:+e.c[0].toFixed(1),z:+e.c[1].toFixed(1)},`Removed ${e.name||Ku[e.kind].toLowerCase()}`)&&R?.b===e&&nt(null)},et=[`East`,`South-east`,`South`,`South-west`,`West`,`North-west`,`North`,`North-east`],tt=e=>{let t=m.T.E[e].line,n=Math.atan2(t[t.length-1][1]-t[0][1],t[t.length-1][0]-t[0][0]);return Math.round(n/(Math.PI/4)+8)%8};function nt(e){R=me===`edit`?e:null,$(`panel`).scrollTop=0,rt()}function rt(){let e=$(`panel`),t=e.scrollTop;if(requestAnimationFrame(()=>{e.scrollTop=t}),e.replaceChildren(),Te(ye),document.body.classList.toggle(`paneled`,!!R||G.open),G.open)return e.hidden=!1,G.panel(e);if(e.hidden=!R,!R)return;let n=Xe(``,()=>nt(null),`x`);n.innerHTML=Np(Fp.x),n.setAttribute(`aria-label`,`Close`),e.append(n);let r=e=>{let t=W(`dl`);for(let[n,r]of e)t.append(W(`dt`,n),W(`dd`,r));return t};if(R.b){let t=R.b;Ee(t,xe,ye),e.append(W(`h2`,t.name||Ku[t.kind]),W(`p`,t.name?Ku[t.kind]:`No name on the map`),r([[`Height`,Math.round(t.h)+` m`],[`Floors, about`,String(Math.max(1,Math.round(t.h/3.4)))],[`Footprint`,Math.round(t.area).toLocaleString(`en-IN`)+` m²`]])),t.heritage&&e.append(W(`p`,`Heritage building. The real one is protected.`)),e.append(Xe(`Delete building`,()=>$e(t),`risk`));return}if(R.p!==void 0){let t=m.state.placed[R.p];if(!t||t.dead){R=null,e.hidden=!0;return}let n=new Il,i=Ud(t),a=Wd(t).filter(e=>e.low);for(let{ring:e}of a.length>1?a.slice(0,1):a)n.ribbon([...e,e[0]],1.2,.5,X(`#fff`));ye.add(new Mr(n.geo(),xe)),e.append(W(`h2`,i.name),W(`p`,`You built this`));let o=W(`div`,``,`stack`);if(t.parts){let n=[[`Height`,Math.round(i.top)+` m`],[`Blocks`,String(t.parts.length)]];i.home>=.2&&n.push([`Homes, about`,Math.max(1,Math.round(i.home*1e3/280)).toLocaleString(`en-IN`)]),i.job>=.2&&n.push([`Jobs, about`,Math.max(1,Math.round(i.job*1e3/95)).toLocaleString(`en-IN`)]),e.append(r(n));let a={name:i.name,parts:t.parts};o.append(Xe(`Change its blocks`,()=>{let e=t.n;R=null,Jt(`build`),G.edit(e)},`main`),Xe(`Place another`,()=>{G.hand={t:`design`,d:a},G.turn=t.r,G.tab=`Mine`,Jt(`build`)},`main`),Xe(`Copy this design`,()=>G.keep(a),`main`))}o.append(Xe(`Delete`,()=>{let e=R.p;nt(null),z({t:`rmp`,n:e},`Removed ${i.name}`)},`risk`)),e.append(o);return}let i=()=>{for(let e of Ke())Re(e.at,Math.max(e.mid?2.2:4,N*(e.mid?.0045:.007)),we,ye,1.3)};if(R.path!==void 0){let t=m.T.paths.find(e=>e.n===R.path);if(!t){R=null,e.hidden=!0;return}De(t.line,5,xe,ye),i(),e.append(W(`h2`,`Your footpath`),W(`p`,`${Math.round(Fl(t.line))} m long. Drag the blue points on the map to reshape it.`),Xe(`Delete footpath`,()=>{let e=R.path;nt(null),z({t:`rip`,e:ve+e,on:!0},`Removed a footpath`)},`risk`));return}if(R.j)return it(e,R.j);let a=R.e,o=m.T.E[a];if(!o||o.rip){R=null,e.hidden=!0;return}let s=!!o.kind,c=pe||s?m.street(a):[[a,1]],l=o.ow,u=o.lanes,f=m.nameOf(o);for(let[e]of c)Ge(m.T.E[e],xe,ye);if(i(),e.append(W(`h2`,f),W(`p`,s?`Drag the blue points on the map to reshape it.`:c.length>1?`${c.length} blocks selected`:`One block selected`)),!s&&o.name){let t=W(`div`,``,`seg`);t.append(Xe(`Whole street`,()=>{pe=!0,rt()},``,pe),Xe(`This block`,()=>{pe=!1,rt()},``,!pe)),e.append(t)}let p=e=>(Math.round(e/10)*10).toLocaleString(`en-IN`),h=(d.v[2*a]||0)+(d.v[2*a+1]||0),g=(d.v0[2*a]||0)+(d.v0[2*a+1]||0),_=o.shut||o.walk,v=e=>{let t=0,n=0,r=e||a>=ve?d.arcs:d.arcs0,i=e?d.v:d.v0;for(let o of[2*a,2*a+1])if(r.on[o]&&o<r.m){let r=d.free(o,e)*d.ratio(o,e),a=i[o]+1;n+=r*a,t+=a}return t?n/t:0};e.append(r([[`Vehicles an hour`,o.walk?`Walking only`:_?`Closed`:d.ready()?p(h):`Counting…`],...s?[]:[[`Originally`,p(g)]],[Ct(a)?`Bus speed`:`Speed`,_||!d.ready()?`–`:Math.round(v(!0))+` km/h`],...s?[]:[[`Originally`,Math.round(v(!1))+` km/h`]]]));let y=W(`canvas`);y.setAttribute(`aria-label`,`Vehicles an hour through the day`),_||e.append(W(`p`,Tt(a))),e.append(y),requestAnimationFrame(()=>ot(y,a));let b=(e,t)=>{z({t:`multi`,ops:c.map(([t,n])=>e(m.T.E[t],n))},t)&&rt()};if(!_){let t=tt(a),n=W(`div`,``,`seg`),r=[[`Both ways`,0],[et[t],1],[et[(t+4)%8],-1]];e.append(W(`h3`,`Direction`));for(let[e,t]of r){let r=Xe(e,()=>{t!==l&&b((e,n)=>({t:`dir`,e:e.parent,d:t*n,...Ue(e)}),`${f}: ${t?`one-way`:`two-way`}`)},``,t===l);n.append(r)}e.append(n)}if(o.cls<6&&!_){let t=W(`div`,``,`seg`);e.append(W(`h3`,`Lanes: ${u}`));let n=(e,t)=>{let n=Xe(t,()=>b(t=>({t:`lanes`,e:t.parent,l:e,...Ue(t)}),`${f}: ${e} lanes`));return n.disabled=e<1||e>8,n};t.append(n(u-1,`Remove a lane`),n(u+1,`Add a lane`)),e.append(t)}let x=W(`div`,``,`stack`);!o.shut&&o.ground&&x.append(Xe(o.walk?`Let vehicles back in`:`Make it a walking street`,()=>b(e=>({t:`walk`,e:e.parent,on:!o.walk,...Ue(e)}),`${f}: ${o.walk?`open to vehicles`:`walking street`}`),`main`)),o.walk||x.append(Xe(o.shut?`Reopen to traffic`:`Close to traffic`,()=>b(e=>({t:`close`,e:e.parent,on:!o.shut,...Ue(e)}),`${f}: ${o.shut?`reopened`:`closed`}`),`main`)),(o.ground||s)&&x.append(Xe(`Delete ${s?`it`:c.length>1?`this street`:`this block`}`,()=>{He(c.map(e=>e[0]),f)},`risk`)),e.append(x)}function it(e,t){let n=m.junctionAt(t[0],t[1],3);if(!n){R=null,e.hidden=!0;return}let r=n.n,{ins:i,outs:a}=m.approaches(r),o=new Set(m.T.bans.get(r)||[]),s=[...new Set(m.T.legs.get(r).map(e=>m.T.E[e]).filter(e=>e.name||e.kind).map(e=>m.nameOf(e)))];Re(n.p,9,xe,ye,.6);let c=(e,t)=>_u(e,r)+`>`+vu(t,r),u=(e,t)=>{z({t:`turns`,x:+n.p[0].toFixed(1),z:+n.p[1].toFixed(1),ban:[...e].map(e=>e.split(`>`).map(Number))},t)&&rt()},d=i.map(e=>({x:e,to:a.filter(t=>t!==e).map(t=>({y:t,t:wu(Cu(e,t,r)),k:c(e,t)})).sort((t,n)=>Cu(e,t.y,r)-Cu(e,n.y,r))})).filter(e=>e.to.length);for(let e of d)for(let t of e.to)if(o.has(t.k)){let i=(e,t)=>l.at(e.line,e.a===r?Math.min(t,e.len):Math.max(0,e.len-t)).slice(0,2);De(lu([i(e.x,16),n.p,i(t.y,16)]),1.2,Se,ye,.9)}e.append(W(`h2`,s.length?s.slice(0,2).join(` and `):`Junction`),W(`p`,`Choose which turns drivers can make. Greyed turns are banned.`));for(let t of d){let i=Math.round(Math.atan2(...(()=>{let e=t.x,i=l.at(e.line,e.a===r?Math.min(20,e.len):Math.max(0,e.len-20));return[i[1]-n.p[1],i[0]-n.p[0]]})())/(Math.PI/4)+8)%8;e.append(W(`h3`,`From the ${et[i].toLowerCase()}`));let a=W(`div`,``,`seg turns`);for(let e of t.to){let t=!o.has(e.k),n=Xe(e.t,()=>{t?o.add(e.k):o.delete(e.k),u(o,`${t?`Banned`:`Allowed`} a turn`)},t?``:`off`,t);n.title=`Onto ${m.nameOf(e.y)}`,n.setAttribute(`aria-label`,`${e.t}, onto ${m.nameOf(e.y)}`),a.append(n)}e.append(a)}let f=d.flatMap(e=>e.to).filter(e=>e.t===`Right`),p=f.length>0&&f.every(e=>o.has(e.k)),h=W(`div`,``,`stack`);p&&e.append(W(`p`,`No right turns here, so signals run faster on every approach.`)),f.length&&!p&&h.append(Xe(`Ban every right turn`,()=>{f.forEach(e=>o.add(e.k)),u(o,`Banned right turns`)},`main`)),o.size&&h.append(Xe(`Allow every turn`,()=>u(new Set,`Allowed every turn`),`main`)),e.append(h)}let at=e=>{let t=e.getBoundingClientRect(),n=devicePixelRatio||1;e.width=t.width*n,e.height=t.height*n;let r=e.getContext(`2d`);return r.scale(n,n),[r,t.width,t.height]};function ot(e,t){let[n,r,i]=at(e),a=d.weekend?8:0,o=d.cur.map((e,t)=>d.refDay(t)),s=(e,n)=>{let r=Bl.findIndex(e=>e>n);r<0&&(r=0);let i=(r+7)%8,o=(Bl[r]-Bl[i]+24)%24,s=(n-Bl[i]+24)%24/o,c=n=>(e[n+a][2*t]||0)+(e[n+a][2*t+1]||0);return c(i)*(1-s)+c(r)*s},c=60;for(let e=0;e<24;e++)c=Math.max(c,s(d.cur,e),s(o,e));let l=r/24,u=i-18;for(let e=0;e<24;e++){n.fillStyle=Math.floor(d.hour)===e?`#c81e28`:`#ffc917`;let t=s(d.cur,e)/c*u;n.fillRect(e*l+1,u-t,l-2,t)}n.strokeStyle=`#2b1713`,n.lineWidth=1.5,n.beginPath();for(let e=0;e<24;e++){let t=u-s(o,e)/c*u;e?n.lineTo((e+.5)*l,t):n.moveTo((e+.5)*l,t)}n.stroke(),n.fillStyle=`#6f5850`,n.font=`13px Hind,sans-serif`,n.fillText(`Bars: now. Line: original`,0,i-3)}let ct=!1,lt={x:innerWidth/2,y:innerHeight/2,mouse:!1},ut=new Kp(()=>{ut.hide(),Te(ye)}),q=e=>Math.round(e).toLocaleString(`en-IN`),dt=[`Expressway`,`Main road`,`Main road`,`Through road`,`Local through road`,`Street`,`Lane`,`Service road`,`Walking street`,`Footpath`],ft=e=>e?.length?[[`Also here`,e.map(e=>e[0]).join(`, `)]]:[];function pt(e,t,n){let r=se(e,t),i=r.x,a=r.z,o=(r,i,a)=>{n&&ut.pinned&&r===vt?(ut.hide(),Te(ye),vt=``):(r!==vt&&(vt=r,Te(ye),i()),ut.show(r,a,e,t,n))},s=ie.intersectObjects(m.placedMeshes)[0];if(s){let e=s.object.userData.n,t=m.state.placed[e],n=Ud(t);return o(`p`+e,()=>{let e=new Il;for(let n of Wd(t).filter(e=>e.low).slice(0,1))e.ribbon([...n.ring,n.ring[0]],1.2,.5,X(`#fff`));e.count&&ye.add(new Mr(e.geo(),xe))},()=>({pic:zp(n.name)===`area`?`build`:zp(n.name),title:n.name,kind:f.visit?`Built by ${f.visit.by||`the maker of this city`}`:`Built by you`,rows:[...n.top?[[`Height`,Math.round(n.top)+` m`]]:[],...n.home>=.2?[[`Homes, about`,q(Math.max(1,n.home*1e3/280))]]:[],...n.job>=.2?[[`Jobs, about`,q(Math.max(1,n.job*1e3/95))]]:[]]}))}let c=gt(e,t);if(c)return o(`m`+c.name,()=>{let e=new Il;e.ribbon(Array.from({length:33},(e,t)=>[c.x+Math.cos(t/16*Math.PI)*34,c.z+Math.sin(t/16*Math.PI)*34]),3,.6,X(`#fff`)),ye.add(new Mr(e.geo(),xe))},()=>_t(c));let u=l.pick(ie);if(u){let e=l.host(u)||u;return o(`b`+e.id,()=>Ee(e,xe,ye),()=>{let t=y.b[e.id]||{},n=y.b[u.id]?.u,r=y.spot(u.c[0],u.c[1]),i=u.kind<3&&!n,a=t.u||n||Ku[u.kind],o=r&&!e.name?`, in ${r.name}`:``;return{pic:zp(t.u||n,u.kind),title:e.name||(i?`Unnamed building`:a),kn:t.kn,kind:e.name?a:i?`Probably ${Ku[u.kind].toLowerCase()}${o}`:`No name on the map${o}`,say:t.d||(u.id[0]===`g`?`Nobody has mapped this building yet. Its shape is a guess from satellite data.`:void 0),badge:u.heritage||e.heritage||t.g?`Heritage building`:void 0,wiki:t.w,rows:[...t.y?[[`Since`,t.y]]:[],...t.s?[[`Style`,t.s[0].toUpperCase()+t.s.slice(1)]]:[],[`Height, about`,Math.round(e.h)+` m`],[t.f?`Floors`:`Floors, about`,String(t.f||Math.max(1,Math.round(e.h/3.4)))],[`Footprint`,q(e.area)+` m²`],...t.a?[[`Address`,/^\d+$/.test(t.a)?`Bengaluru `+t.a:t.a]]:[],...t.h?[[`Open`,hp(t.h)]]:[],...t.o?[[`Also called`,t.o]]:[],...ft(t.i)]}})}let p=m.roadAt(i,a,.8)[0];if(p!==void 0){let e=m.T.E[p],t=(d.v[2*p]||0)+(d.v[2*p+1]||0),n=e.shut||e.walk;return o(`e`+p,()=>{for(let[e]of m.street(p))Ge(m.T.E[e],xe,ye)},()=>({pic:`street`,title:m.nameOf(e),kind:e.kind?`New in this city`:dt[e.cls]||`Street`,rows:n?[[`Vehicles`,e.walk?`Walking only`:`Closed`]]:[[`Vehicles an hour`,d.ready()?`about `+q(Math.max(10,Math.round(t/10)*10)):`Counting…`],[Ct(p)?`Buses moving at`:`Moving at`,d.ready()?`about `+Math.max(1,Math.round(yt(p)))+` km/h`:`…`],...Ct(p)?[[`Buses at their best`,Math.round(bt(p))+` km/h`]]:[],[`Lanes`,String(e.lanes)],[`Direction`,e.ow?`One-way`:`Both ways`]],say:n?void 0:Tt(p)}))}let h=m.pathAt(i,a,1.5);if(h>=0)return o(`f`+h,()=>De(m.T.paths.find(e=>e.n===h).line,5,xe,ye),()=>({pic:`park`,title:`Footpath`,kind:`New in this city`,rows:[]}));let g=y.spot(i,a);if(g)return o(`s`+g.name+g.area,()=>De([...g.ring,g.ring[0]],Math.max(1.6,N*.004),xe,ye,.7),()=>({pic:zp(g.use),title:g.name,kn:g.f.kn,kind:g.use,say:g.f.d,badge:g.f.g?`Heritage`:void 0,wiki:g.f.w,rows:[...g.f.y?[[`Since`,g.f.y]]:[],[`Size`,gp(g.area)],...g.f.a?[[`Address`,g.f.a]]:[],...g.f.h?[[`Open`,hp(g.f.h)]]:[],...ft(g.f.i)]}));let _=y.hood(i,a);o(`h`+_.name,()=>{},()=>({pic:`area`,title:_.name,kn:_.kn,kind:`Neighbourhood`,rows:[]}))}let mt=new fr(new K(0,1,0),-12),ht=new K;function gt(e,t){let n=se(e,t),r=u.station(n.x,n.z,Math.max(18,N*.012));if(r&&!r.up)return r;let i=ie.ray.intersectPlane(mt,ht),a=i&&u.station(i.x,i.z,Math.max(42,N*.014));return a&&a.up?a:null}let _t=e=>{let t=[...new Set(e.lines.flatMap(t=>{let n=u.stations.filter(e=>e.lines.includes(t)).map(e=>({q:e,s:u.along(t,e)})).sort((e,t)=>e.s-t.s),r=n.findIndex(t=>t.q===e);return[n[r-1],n[r+1]].filter(Boolean).map(e=>e.q.name)}))];return{pic:zp(void 0,9),title:e.name,kn:e.kn,kind:u.names(e).join(` and `)+(e.lines.length>1?` interchange`:``),rows:[[`Platforms`,e.up?`Raised`:`Underground`],[`Next stops`,t.join(`, `)],[`Trains`,`About 5 am to 11 pm`]]}},vt=``,yt=e=>{let t=0,n=0;for(let r of[2*e,2*e+1])if(d.arcs.on[r]&&r<d.arcs.m){let e=d.v[r]+1;n+=d.free(r)*d.ratio(r)*e,t+=e}return t?n/t:0},bt=e=>{let t=[2*e,2*e+1].filter(e=>d.arcs.on[e]&&d.seen(e));return t.reduce((e,t)=>e+d.free(t),0)/(t.length||1)},xt=e=>[2*e,2*e+1].some(e=>d.seen(e)&&!!d.arcs.on[e]),St=e=>[2*e,2*e+1].every(e=>!d.arcs.on[e]||!!d.live?.shut[e])&&xt(e),Ct=e=>!!d.live?.bus&&xt(e),wt=e=>{let t=m.T.E[e].parent;return t<ve&&d.live?.bus?Math.round(Math.max(d.live.bus.n[2*t],d.live.bus.n[2*t+1])):0},Tt=e=>{if(!xt(e))return d.live?.bus?`No buses measured here, so this is modelled.`:d.live?`No live reading here, so this is modelled.`:`Modelled traffic for this hour.`;if(St(e))return`Reported closed in the real city right now.`;let t=wt(e);return(Ct(e)?`Live from ${t>1?`about ${t}`:`the`} buses in the last hour, stops included`:`Live speed`)+(d.dirty?`, adjusted for your changes`:``)+`. Vehicle count is modelled.`},Et=``;function Dt(){let e=lt.mouse?se(lt.x,lt.y):{x:M.x,z:M.z};if(!e)return;let t=e.x,n=e.z,r=y.spot(t,n,!0),i=y.hood(t,n),a=m.roadAt(t,n,70).find(e=>m.T.E[e].name),o=a===void 0?``:m.T.E[a].name,s=t<l.b[0]||t>l.b[2]||n<l.b[1]||n>l.b[3],c=r?.name||i.name,u=[r?i.name:``,o?(m.roadAt(t,n,.5).includes(a)?`on `:`near `)+o:``].filter(Boolean).join(`, `),d=c+u+s;if(d===Et)return;Et=d;let[f,p,h]=$(`here`).children;f.textContent=(r?r.f.kn:i.kn)||``,p.textContent=c,h.textContent=s?`Beyond the drawn map`:u}let Ot=u.stations.filter(e=>e.here).map(e=>{let t=W(`div`,``,`stop`);for(let n of e.lines){let e=W(`i`);e.style.background=u.lines[n].col,t.append(e)}return t.append(W(`span`,e.name.replace(/^(Nadaprabhu Kempegowda Station|Dr\. B\. R\. Ambedkar Station|Sir M\. Visvesvaraya Stn\.), /,``).replace(`Krantivira Sangolli Rayanna Railway Station`,`City Railway Station`))),$(`stops`).append(t),{s:e,e:t}}),kt=``;function At(){on&&(performance.now()>on.until&&!rn?sn():(Ye.set(on.x,6,on.z).project(ee),on.e.style.transform=`translate(${((Ye.x+1)/2*innerWidth).toFixed(1)}px,${((1-Ye.y)/2*innerHeight).toFixed(1)}px) translate(-50%,-100%)`));let e=[M.x,M.z,N,P,innerWidth,innerHeight,$p.open,me].join();if(e===kt)return;kt=e,u.zoom(N);let t=!$p.open&&N>260,n=N<3400;if($(`stops`).hidden=!t,t){$(`stops`).classList.toggle(`dots`,!n);for(let{s:e,e:t}of Ot){Ye.set(e.x,e.up?24:4,e.z).project(ee);let n=(Ye.x+1)/2*innerWidth,r=(1-Ye.y)/2*innerHeight,i=n>-80&&n<innerWidth+80&&r>60&&r<innerHeight+20;t.hidden=!i,i&&(t.style.transform=`translate(${n.toFixed(1)}px,${r.toFixed(1)}px) translate(-50%,-100%)`)}}}let J=()=>{let e=l.green;for(let t of m.state.placed)t.dead||(e+=Ud(t).green);return e/l.land*100};function jt(){let e=d.core(!0),t=d.core(!1),n=e.speed-t.speed,r=d.ready(),i=x.live?.bus;b.traffic(i?i.avg.toFixed(1)+` km/h`:r?e.speed.toFixed(1)+` km/h`:`recalculating…`,x.live?x.at:0,x.why,i?`Buses, live`:x.live?`Traffic, live`:`Traffic, modelled`);let a=$(`flow`);a.replaceChildren(W(`b`,e.speed.toFixed(1)+` km/h `),r?d.lost>5e-4?`${(d.lost*100).toFixed(1)}% of trips have no way through`:d.dirty&&Math.abs(n)>=.05?`${Math.abs(n).toFixed(1)} km/h ${n>0?`faster`:`slower`} than today’s city`:i?`average traffic speed, estimated from live buses`:x.live?`live average speed, whole city`:`modelled average speed, whole city`:`recalculating traffic…`),me===`edit`&&a.append(W(`br`),`Green cover ${J().toFixed(1)}%`),$(`undo`).disabled=!f.steps.length&&!G.open,$(`redo`).disabled=!f.redoS.length}let Mt=0,Nt=-1,Pt=()=>Date.now()+Mt;function Ft(e=!1){let t=Pt(),n=Math.floor(t/6e4);(n!==Nt||e)&&(Nt=n,d.weekend=[0,6].includes(Af(t).getUTCDay()),d.setHour(jf(t)),d.live&&p.refresh(),O=Mf(t),u.hours(d.hour),A(),I(),p.refresh(),_e&&m.paint(),b.time(t),$p.open&&($p.sky(t),$(`tNow`).textContent=b.line()),jt(),R?.e!==void 0&&!It()&&rt())}let It=()=>$(`panel`).contains(document.activeElement),Lt=-1e9,Rt=0;async function zt(){Lt=performance.now();try{k=await Vf(),Rt=0,b.weather(k)}catch{Rt++,b.weather(null,!0)}A(),$p.open&&($(`tNow`).textContent=b.line())}d.onchange=()=>{p.refresh(),m.overlay&&m.paint(),jt();let e=d.ready();R?.e!==void 0&&(e&&!Bt||!d.pending)&&rt(),Bt=e};let Bt=!1;x.onchange=()=>{d.live!==x.live&&(d.setLive(x.live),p.refresh(),_e&&m.paint(),R?.e!==void 0&&!It()&&rt(),vt=``);let e=$(`ttom`),t=$(`trafNote`),n=()=>{let e=W(`a`,x.credit.text);return e.href=x.credit.href,e.target=`_blank`,e.rel=`noopener`,e};e.hidden=!x.live,e.replaceChildren(`Live traffic: `,n()),x.live?.bus?t.replaceChildren(`Traffic colours are live where buses run. Speeds come from the GPS of city buses over the last hour, stops included, refreshed every 10 minutes: `,n(),`. A road is red when buses there are far below their own best speed. Vehicle counts, streets without buses, roads beyond the drawn map and the effect of your changes are modelled, and the smallest streets show typical traffic for their size.`):t.textContent=x.live?`Traffic speeds are live from TomTom, refreshed every 6 minutes. Vehicle counts, streets with no live reading and the effect of your changes are modelled.`:(x.why?x.why+` `:``)+`Until live speeds arrive, traffic is modelled. Trips come from real building volumes and are tuned to published 2025 travel times for the morning and evening rush. Other hours are estimates.`,jt()};let Vt={look:`Click a building, street or junction to change it.`,raze:`Click a building or street to delete it.`,road:`Click to start, click to bend, then finish on a street. Click twice to end in open ground.`,build:`Place something ready-made, or pick a block to start your own building.`},Ht=[[`look`,`Change`,Lp.look],[`road`,`Roads`,Lp.road],[`build`,`Buildings`,Lp.build]],Ut=[[`map`,`Map`,Lp.map],[`inspect`,`Inspect`,Lp.inspect],[`edit`,`Edit`,Lp.edit]],Wt=(e,t,n,r)=>{$(e).replaceChildren(...t.map(([e,t,i],a)=>{let o=Xe(``,()=>r(e),``,e===n());return o.innerHTML=Pp(i)+`<span>${t}</span><kbd>${a+1}</kbd>`,o.dataset.k=e,o}))},Gt=(e,t)=>$(e).querySelectorAll(`button`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.k===t))),Kt={view:`off`,edit:`now`};function qt(e,t=!0){e===`edit`&&f.visit?ke(`Choose “Remix this city” to change it.`):G.open&&e!==`edit`?ke(`Build it or cancel first.`):(e===`edit`!=(me===`edit`)&&b.edit(e===`edit`),me=e,document.body.dataset.mode=e,Gt(`dock`,e),ut.hide(),vt=``,Jt(`look`),nt(null),$t(Kt[e===`edit`?`edit`:`view`]),jt(),a.style.cursor=e===`inspect`?`help`:e===`edit`?`default`:`grab`,t&&e===`inspect`&&ke(lt.mouse?`Point at anything to see what it is.`:`Tap anything to see what it is.`),t&&e===`edit`&&ke(Vt.look))}function Jt(e){(e===`look`||me===`edit`)&&(G.open&&e!==`build`?ke(`Build it or cancel first.`):(de=e,document.body.dataset.tool=e,e===`build`?!G.hand&&!G.open&&(G.tab=G.tab===`Mine`?`Mine`:`Ready`):G.hand=null,he=null,Te(be),Ae(null),e!==`look`&&nt(null),m.dots.visible=e===`road`,Gt(`tools`,e),$(`del`).setAttribute(`aria-pressed`,String(e===`raze`)),Yt(),a.style.cursor=e===`look`?`default`:`crosshair`))}Wt(`dock`,Ut,()=>me,e=>qt(e)),Wt(`tools`,Ht,()=>de,e=>{Jt(e),de===e&&ke(Vt[e])});function Yt(){let e=$(`shelf`);e.hidden=de!==`build`&&de!==`road`,e.classList.toggle(`parts`,de===`build`),document.body.classList.toggle(`studio`,G.open),document.body.classList.toggle(`picked`,G.open&&G.pick>=0&&!G.hand),de===`road`?e.replaceChildren(...Object.keys(au).map(e=>{let t=Xe(``,()=>{fe=e,Jt(`road`)},``,e===fe);return t.append(W(`b`,au[e].name),W(`span`,e===`path`?`walking`:`${au[e].lanes} lanes`)),t})):de===`build`&&G.shelf(e)}function Xt(){if(me!==`edit`)return;if(G.open){G.pick>=0?G.remove():ke(`Pick a block to delete, or cancel the building.`);return}let e=R;if(!e||e.j)nt(null),Jt(de===`raze`?`look`:`raze`),de===`raze`&&ke(Vt.raze);else if(e.b)$e(e.b);else if(e.p!==void 0){let t=Ud(m.state.placed[e.p]).name;nt(null),z({t:`rmp`,n:e.p},`Removed ${t}`)}else if(e.path!==void 0)nt(null),z({t:`rip`,e:ve+e.path,on:!0},`Removed a footpath`);else{let t=m.T.E[e.e],n=m.nameOf(t),r=pe||t.kind?m.street(e.e).map(e=>e[0]):[e.e];nt(null),He(r,n),ke(`Removed ${n}. Undo brings it back.`)}}let Zt=()=>{if(me!==`edit`)return;if(G.open)return G.undo();let e=f.undo();e&&(je(),nt(R),jt(),ke(`Undid: `+e.label))},Qt=()=>{if(G.open||me!==`edit`)return;let e=f.redo();e&&(je(),nt(R),jt(),ke(`Redid: `+e.label))};for(let e of[`menu`,`world`,`rl`,`rr`,`zi`,`zo`,`jam`])$(e).innerHTML=Np(Fp[e]);for(let[e,t,n]of[[`del`,`del`,`Delete`],[`undo`,`undo`,`Undo`],[`redo`,`redo`,`Redo`],[`pubTop`,`pub`,`Publish`],[`done`,`done`,`Done`]])$(e).innerHTML=Np(Fp[t])+`<span>${n}</span>`,$(e).setAttribute(`aria-label`,n);$(`del`).onclick=Xt,$(`undo`).onclick=Zt,$(`redo`).onclick=Qt,$(`done`).onclick=()=>qt(`map`),$(`pubTop`).onclick=()=>un.publish(),$(`rl`).onclick=()=>ue(-1),$(`rr`).onclick=()=>ue(1),$(`zi`).onclick=()=>le(.7),$(`zo`).onclick=()=>le(1.4),$(`north`).onclick=()=>{F=Math.round(P/(Math.PI*2))*Math.PI*2,Qp&&(P=F,I())};let $t=e=>{Kt[me===`edit`?`edit`:`view`]=e,_e=e!==`off`,document.body.classList.toggle(`jam`,_e),$(`jam`).setAttribute(`aria-pressed`,String(_e)),m.show=m.overlay.visible=m.outer.visible=_e,_e&&(m.mode=e,m.buildOverlay()),$(`mode`).querySelectorAll(`button`).forEach(t=>t.setAttribute(`aria-pressed`,String(t.dataset.m===e)));let t=$(`key`);if(t.replaceChildren(),_e){let n=W(`i`);n.style.background=e===`change`?`linear-gradient(90deg,#2677c9,#cfc6bb,#d3222a)`:`linear-gradient(90deg,#b3202c,#e0483a,#f08b36,#f6c544,#8cc152,#3da35d)`,t.append(W(`span`,e===`change`?`Less traffic`:`Jammed`),n,W(`span`,e===`change`?`More`:`Moving`))}};$(`mode`).onclick=e=>{let t=e.target.closest(`button`);t&&$t(t.dataset.m)},$(`jam`).onclick=()=>$t(_e?`off`:`now`);let en=$(`dlg`),tn=()=>{G.open&&G.close(),m.apply(),d.onchange(),qt(`map`,!1),Ft(!0),o.shadowMap.needsUpdate=!0};addEventListener(`beforeunload`,e=>{(f.unpublished||G.open)&&e.preventDefault()});let nn=e=>{e&&!G.open&&(M.set((e[0]+e[2])/2,0,(e[1]+e[3])/2),N=Math.max(220,Math.min(2400,Math.max(e[3]-e[1],(e[2]-e[0])*innerHeight/innerWidth)*1.5+120)),ce(),I())},rn=null,on=null,sn=()=>{on?.e.remove(),on=null};function cn(e,t=!1){if(G.open){ke(`Build it or cancel first.`);return}ut.pinned&&(ut.hide(),Te(ye),vt=``);let n=e[2]/10,r=e[3]/10,i=Math.max(260,Math.min(3200,e[4]*(e[1]===`Area`?.7:1))),a=Math.hypot(n-M.x,r-M.z);Cn=null,sn();let o=W(`div`,``,`pin`);if(o.append(W(`b`,e[0])),e[5]){let t=W(`i`,e[5]);t.lang=`kn`,o.append(t)}t&&o.append(W(`i`,e[1])),$(`stops`).after(o),on={x:n,z:r,e:o,until:performance.now()+14e3},l.need(n,r,c?700:1300),Qp?(M.set(n,0,r),N=i,ce(),I()):rn={a:[M.x,M.z,N],b:[n,r,i],t:0,d:Math.min(3.2,.9+a/9e3),up:Math.max(0,Math.log(Math.max(1,Math.min(9e3,a*1.1)/Math.max(N,i))))},$(`toast`).textContent=`Going to ${t?`your location`:e[0]}.`,kt=``}let ln=e=>{if(!rn)return;if(pn.size){rn=null;return}rn.t=Math.min(1,rn.t+e/rn.d);let t=rn.t*rn.t*(3-2*rn.t),n=Math.min(1,Math.max(0,(t-.08)/.84)),{a:r,b:i,up:a}=rn;M.set(r[0]+(i[0]-r[0])*n,0,r[1]+(i[1]-r[1])*n),N=Math.exp(Math.log(r[2])+(Math.log(i[2])-Math.log(r[2]))*t+a*Math.sin(Math.PI*t)),ce(),I(),rn.t===1&&(rn=null)};new Zp(cn,l.b);let un=new Ef({G:f,W:l,N:m.N,el:W,btn:Xe,toast:ke,reload:tn,busy:()=>G.open,frame:nn}),dn=0;$(`reset`).onclick=()=>{if(Date.now()-dn>4e3){dn=Date.now(),$(`reset`).textContent=`Erase everything?`,setTimeout(()=>$(`reset`).textContent=`Start over`,4e3);return}if(f.visit)return;let e=f.name;f.fresh(),f.name=e,Jd(),tn(),en.close(),ke(`Back to today’s Bengaluru.`)};let pn=new Map,mn=0,hn=0,gn=0,_n=!1;a.addEventListener(`contextmenu`,e=>e.preventDefault()),a.addEventListener(`pointerdown`,e=>{if(a.setPointerCapture(e.pointerId),pn.set(e.pointerId,{x:e.clientX,y:e.clientY}),pn.size===1){if(mn=0,hn=e.button,e.button===0&&de===`build`&&G.down(e.clientX,e.clientY)){_n=!0,gn=0;return}let t=se(e.clientX,e.clientY),n=e.button===0&&t?Ke().map(e=>({h:e,d:Math.hypot(e.at[0]-t.x,e.at[1]-t.z)-(e.mid?0:2)})).sort((e,t)=>e.d-t.d)[0]:null;if(n&&n.d<Math.max(5,N*.012)){let e=n.h.p.map(e=>[...e]);n.h.mid&&e.splice(n.h.i+1,0,n.h.at),ge={n:n.h.n,p:e,i:n.h.mid?n.h.i+1:n.h.i}}}else _n?(_n=!1,G.up(!0)):ge&&(ge=null,Te(be),Ae(null));gn=0}),a.addEventListener(`pointermove`,e=>{let t=pn.get(e.pointerId);if(!t){e.pointerType===`mouse`&&Ze(e.clientX,e.clientY);return}let n=t.x,r=t.y;if(mn+=Math.abs(e.clientX-n)+Math.abs(e.clientY-r),pn.size===2){t.x=e.clientX,t.y=e.clientY;let[n,r]=[...pn.values()],i=Math.hypot(n.x-r.x,n.y-r.y);gn&&le(gn/i,(n.x+r.x)/2,(n.y+r.y)/2),gn=i}else if(!(mn<5)){if(_n)G.move(e.clientX,e.clientY),t.x=e.clientX,t.y=e.clientY;else if(ge){let n=se(e.clientX,e.clientY);qe(n.x,n.z,e.clientX,e.clientY),t.x=e.clientX,t.y=e.clientY}else{if(hn===2)P=F=P-(e.clientX-n)*.006,I();else{let t=se(n,r).clone(),i=se(e.clientX,e.clientY);M.x+=t.x-i.x,M.z+=t.z-i.z,ce(),I()}t.x=e.clientX,t.y=e.clientY}}});let vn=e=>{let t=pn.size;if(pn.delete(e.pointerId),_n)_n=!1,G.up(mn>=5);else if(ge){if(e.type===`pointerup`&&mn>=5){let t=se(e.clientX,e.clientY);H(t.x,t.z,e.clientX,e.clientY)}else ge=null,Te(be),Ae(null)}else e.type===`pointerup`&&t===1&&mn<5&&hn===0&&Qe(e.clientX,e.clientY)};a.addEventListener(`pointerup`,vn),a.addEventListener(`pointercancel`,vn),a.addEventListener(`pointerleave`,()=>{Ae(null),de!==`look`&&!he&&Te(be)}),a.addEventListener(`wheel`,e=>{e.preventDefault(),le(Math.exp(Math.max(-60,Math.min(60,e.deltaY))*.0035),e.clientX,e.clientY)},{passive:!1}),addEventListener(`pointermove`,e=>{lt={x:e.clientX,y:e.clientY,mouse:e.pointerType===`mouse`}}),addEventListener(`pointerdown`,e=>{e.pointerType!==`mouse`&&(lt.mouse=!1)}),addEventListener(`keydown`,e=>{if($p.open||document.querySelector(`dialog[open]`)||/TEXTAREA/.test(e.target.tagName)||e.target.classList.contains(`name`))return;let t=e.key.toLowerCase(),n=!!e.target.closest(`button`);if((e.ctrlKey||e.metaKey)&&t===`z`){e.preventDefault(),e.shiftKey?Qt():Zt();return}if(e.ctrlKey||e.metaKey||e.altKey)return;if(de===`build`){if(t===`r`){G.open&&!G.hand?G.spin():G.turn=(G.turn+Math.PI/12)%(Math.PI*2);return}if(t===`escape`&&(G.hand||G.open)){Te(be),Ae(null),G.hand?G.hand=null:G.pick=-1,G.open?G.show():Yt();return}}let r=t-1,i=me===`edit`?Ht:Ut;if(i[r])me===`edit`?Jt(i[r][0]):qt(i[r][0]);else if(t===`delete`||t===`backspace`)Xt();else if(t===`enter`&&he&&!n)he.p.length>1&&Ve(he.p,!1);else if(t===`escape`)ut.pinned?(ut.hide(),Te(ye),vt=``):he?(he=null,Te(be)):R?nt(null):de===`look`?qt(`map`):Jt(`look`);else if(t===`q`)ue(-1);else if(t===`e`)ue(1);else if(t===`t`)$t(_e?`off`:`now`);else if(t===`+`||t===`=`)le(.8);else if(t===`-`)le(1.25);else if(t.startsWith(`arrow`)){let e=N*.06,n={arrowup:[0,-1],arrowdown:[0,1],arrowleft:[-1,0],arrowright:[1,0]}[t];if(!n)return;M.x+=(n[0]*Math.cos(P)+n[1]*Math.sin(P))*e,M.z+=(-n[0]*Math.sin(P)+n[1]*Math.cos(P))*e,ce(),I()}});let yn=performance.now(),bn=0,xn=60,Sn=0,Cn=null;function wn(e){let t=Math.min(.25,(e-yn)/1e3);if(yn=e,t<.15&&(xn=xn*.95+1/Math.max(t,.001)*.05),Math.abs(F-P)>.001&&(P+=(F-P)*Math.min(1,t*9),Math.abs(F-P)<.002&&(P=F),I()),Cn){Cn.t=Math.min(1,Cn.t+t/1.9);let e=1-(1-Cn.t)**3;N=Cn.from*(Cn.to/Cn.from)**e,I(),(Cn.t===1||pn.size)&&(Cn=null)}ln(t),Sn+=t,Sn>.12&&(Sn=0,Ft(),$p.open||Dt(),rn||Ne(),!document.hidden&&e-Lt>(Rt?Math.min(15,2**Rt):15)*6e4&&zt(),document.hidden||x.poll()),l.stream(M.x,M.z,N,En(),pn.size?3:6)&&(o.shadowMap.needsUpdate=!0),m.focus(M.x,M.z,Math.max(500,Math.min(3200,Math.hypot(En()/2,N/1.19)+150))),At(),p.vis=N<2600;{let e=m.wide?N>1500:N>1700,t=m.far?N>5200:N>6e3;(e!==m.wide||t!==m.far)&&(m.wide=e,m.far=t,m.buildOverlay())}if(!document.hidden){if($p.open&&!Qp&&(M.x+=Math.cos(e/9e3)*t*9,I()),p.step(t,e),u.step(t,N<4200),!Qp){g.u.t.value=(g.u.t.value+t)%600;let e=((k?.from??90)+180)*Math.PI/180,n=t*(4+(k?.wind??8)*.8),r=[Math.sin(e)*n,-Math.cos(e)*n];g.u.drift.value.x-=r[0]*Math.cos(P)-r[1]*Math.sin(P),g.u.drift.value.y+=(r[0]*Math.sin(P)+r[1]*Math.cos(P))*Math.sin(te)}m.arrows&&(m.arrows.visible=N<1500);let n=xn<24&&bn>90?Math.max(1,s*.6):0;n&&o.getPixelRatio()>n&&(o.setPixelRatio(n),re()),g.render(h,ee,M,d.hour),bn++}requestAnimationFrame(wn)}let Tn=0;l.offtile=e=>y.drop(e),l.ontile=e=>{y.add(e),m.state?.missing.length&&e.b.some(e=>m.state.missing.includes(e[0]))&&(clearTimeout(Tn),Tn=setTimeout(()=>{m.apply(),jt()},400))};let En=()=>N*innerWidth/innerHeight;await l.need(M.x,M.z,c?700:1300),l.settle(M.x,M.z,N,En()),$p.progress(92),m.apply(),Ne(),d.onchange(),qt(`map`,!1),Ft(!0),re(),x.onchange(),x.poll(),zt(),$p.progress(97);let Dn=await un.fromHash().catch(()=>!1);$p.progress(100);let On=N;!Qp&&!G.open&&(N=On*1.7,I()),$p.ready(Dn?`Visit ${f.visit.title.length>22?`this city`:f.visit.title}`:v&&f.steps.length?`Continue your city`:`Enter the city`,()=>{yn=performance.now(),!Qp&&!G.open&&(Cn={from:N,to:On,t:0}),!Dn&&v&&f.steps.length&&ke(`This city was saved by an earlier version. Publish it to keep it.`)}),requestAnimationFrame(wn),l.overview(`./map/over.png`).then(()=>{},()=>{}),window.__game={cam:ee,G:f,W:l,F:d,V:p,D:m,T:M,R:o,PL:y,IC:ut,LC:b,ink:g,place:I,aim:se,click:Qe,setTool:Jt,setMode:qt,setLayer:$t,select:nt,hover:Ze,plan:Fe,del:Xt,here:Dt,ST:G,GL:un,LT:x,goTo:cn,streets:Ne,view:(e,t,n,r=P)=>{Cn=rn=null,M.set(e,0,t),N=n,P=F=r,I(),l.settle(e,t,n,En()),m.focus(e,t,1500,!0),u.step(0),At(),g.render(h,ee,M,d.hour)},MT:u,fps:()=>xn,setNow:e=>{Mt=Date.parse(e)-Date.now(),Ft(!0)},setWeather:e=>{k={...k,...e},b.weather(k),A()},get sel(){return R},get mode(){return me},get tool(){return de},get vh(){return N}}}nm().catch(e=>{console.error(e);let t=document.getElementById(`enterText`);t&&(t.textContent=`Could not load. Reload to retry.`)});