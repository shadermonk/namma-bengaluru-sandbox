// Turns the 3D scene into an ink-and-watercolour drawing: border lines from depth and shape, paper grain, uneven pigment.
import * as THREE from 'three';
/** Tag every flat colour region with its own number (stored in alpha) so neighbouring shapes get a line between them. */
export function inky<T extends THREE.Material>(m: T, fixed = -1): T {
  const prev = m.onBeforeCompile, key = m.customProgramCacheKey.call(m), id = fixed >= 0 ? fixed.toFixed(3) : 'fract(dot(vColor.rgb,vec3(7.31,11.93,5.77)))*.9+.05';
  m.onBeforeCompile = (s, r) => { prev.call(m, s, r); s.fragmentShader = s.fragmentShader.replace('#include <dithering_fragment>', `#include <dithering_fragment>\ngl_FragColor.a=${id};`); }; m.customProgramCacheKey = () => key + 'ink' + fixed; return m;
}
/** Paint colour only, leaving the shape numbers underneath alone. */
export function wash<T extends THREE.Material>(m: T, mode: 'solid' | 'mix' | 'add' = 'mix'): T {
  m.transparent = true; m.blending = THREE.CustomBlending; m.blendSrc = mode === 'solid' ? THREE.OneFactor : THREE.SrcAlphaFactor; m.blendDst = mode === 'solid' ? THREE.ZeroFactor : mode === 'add' ? THREE.OneFactor : THREE.OneMinusSrcAlphaFactor; m.blendSrcAlpha = THREE.ZeroFactor; m.blendDstAlpha = THREE.OneFactor; if (mode === 'solid') m.depthWrite = true; return m;
}
export class Ink {
  rt: THREE.WebGLRenderTarget; private s = new THREE.Scene(); private c = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); u: Record<string, THREE.IUniform>;
  constructor(public r: THREE.WebGLRenderer, night: { value: number }) {
    const d = new THREE.DepthTexture(4, 4, THREE.FloatType); d.minFilter = d.magFilter = THREE.NearestFilter; this.rt = new THREE.WebGLRenderTarget(4, 4, { samples: 4, depthTexture: d, colorSpace: THREE.SRGBColorSpace });
    this.u = { tC: { value: this.rt.texture }, tD: { value: d }, wob: { value: 2 }, view: { value: new THREE.Vector2() }, org: { value: new THREE.Vector2() }, mpp: { value: 1 }, range: { value: 1 }, night };
    const m = new THREE.ShaderMaterial({ uniforms: this.u, depthTest: false, depthWrite: false, toneMapped: false, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `
      uniform sampler2D tC;uniform highp sampler2D tD;uniform vec2 view,org;uniform float wob,mpp,range,night;varying vec2 vUv;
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
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }` });
    const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); q.frustumCulled = false; this.s.add(q);
  }
  size(w: number, h: number, dpr: number) { this.rt.setSize(Math.round(w * dpr), Math.round(h * dpr)); this.u.wob.value = 1.6 * dpr; }
  render(scene: THREE.Scene, cam: THREE.OrthographicCamera, at: THREE.Vector3, h: number, out: THREE.WebGLRenderTarget | null = null) {
    const vh = cam.top - cam.bottom, e = cam.matrixWorld.elements; this.u.view.value.set(cam.right - cam.left, vh); this.u.mpp.value = vh / this.rt.height; this.u.range.value = cam.far - cam.near; this.u.org.value.set(at.x * e[0] + at.z * e[2], at.x * e[4] + at.z * e[6]); void h;
    this.r.setRenderTarget(this.rt); this.r.render(scene, cam); this.r.setRenderTarget(out); this.r.render(this.s, this.c); this.r.setRenderTarget(null);
  }
}
