import{a as y,k as b}from"./keys-BwnVj17Q.js";import{S as A,y as R}from"./index-5yNwbqy2.js";import"./main-DC_DW229.js";import"./ai-errors-dDQYmXLy.js";import"./chapters-CTHYrNEt.js";/* empty css                 */import"./engine-DrCal_-q.js";const _=`#version 300 es
in vec2 p;
out vec2 v;
void main() { v = p * 0.5 + 0.5; v.y = 1.0 - v.y; gl_Position = vec4(p, 0.0, 1.0); }`,P=`#version 300 es
precision highp float;
in vec2 v;
out vec4 o;
uniform sampler2D img;
uniform sampler2D dep;
uniform vec2 cam;
uniform float zoom;
uniform float focus;
vec2 place(vec2 uv, float d) { return (uv - 0.5) / (1.0 + zoom * (d - focus) + zoom * 0.5) + 0.5 - cam * (d - focus); }
void main() {
  float d = texture(dep, v).r;
  vec2 s = place(v, d);
  for (int i = 0; i < 4; i++) { d = texture(dep, s).r; s = place(v, d); }
  vec2 e = vec2(dFdx(d), dFdy(d));
  float edge = clamp(length(e) * 30.0, 0.0, 1.0);
  vec4 c = texture(img, s);
  if (edge > 0.08) {
    float r = 0.006 * edge;
    c = (c * 2.0 + texture(img, s + vec2(r, 0.0)) + texture(img, s - vec2(r, 0.0)) + texture(img, s + vec2(0.0, r)) + texture(img, s - vec2(0.0, r))) / 6.0;
  }
  o = c;
}`;class D{constructor(r,o,n="dolly",t=1,i=1280){this.move=n,this.strength=t;const s=Math.min(1,i/Math.max(r.width,r.height));this.canvas=new OffscreenCanvas(Math.round(r.width*s),Math.round(r.height*s));const e=this.canvas.getContext("webgl2",{premultipliedAlpha:!1,preserveDrawingBuffer:!0});if(!e)throw new Error("webgl2");this.gl=e;const l=(m,E)=>{const h=e.createShader(m);if(e.shaderSource(h,E),e.compileShader(h),!e.getShaderParameter(h,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(h)??"shader");return h},c=e.createProgram();e.attachShader(c,l(e.VERTEX_SHADER,_)),e.attachShader(c,l(e.FRAGMENT_SHADER,P)),e.linkProgram(c),this.prog=c,e.useProgram(c);const f=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,f),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);const d=e.getAttribLocation(c,"p");e.enableVertexAttribArray(d),e.vertexAttribPointer(d,2,e.FLOAT,!1,0,0);const u=(m,E)=>{const h=e.createTexture();e.activeTexture(e.TEXTURE0+m),e.bindTexture(e.TEXTURE_2D,h),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),E()};u(0,()=>e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,r)),u(1,()=>{e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.texImage2D(e.TEXTURE_2D,0,e.R8,o.width,o.height,0,e.RED,e.UNSIGNED_BYTE,U(o))});for(const m of["img","dep","cam","zoom","focus"])this.u[m]=e.getUniformLocation(c,m);e.uniform1i(this.u.img,0),e.uniform1i(this.u.dep,1),e.uniform1f(this.u.focus,.35),e.viewport(0,0,this.canvas.width,this.canvas.height)}move;strength;canvas;gl;prog;u={};last=-1;frame(r){const o=Math.round(r*600)/600;if(o===this.last)return this.canvas;this.last=o;const n=A(this.move,o,this.strength),t=this.gl;return t.useProgram(this.prog),t.uniform2f(this.u.cam,n.x,n.y),t.uniform1f(this.u.zoom,n.zoom),t.drawArrays(t.TRIANGLE_STRIP,0,4),this.canvas}}function U(a){const{width:r,height:o,data:n}=a,t=new Uint8Array(r*o);for(let i=0;i<o;i++)for(let s=0;s<r;s++){let e=0,l=0;for(let c=-1;c<=1;c++)for(let f=-1;f<=1;f++){const d=s+f,u=i+c;d<0||u<0||d>=r||u>=o||(e+=n[u*r+d],l++)}t[i*r+s]=Math.round(e/l)}return t}let p=null,w=null,M=0;const g=new Map,v=new Map,T=new Map;let x=null;function S(){return w??=new Promise((a,r)=>{p=new Worker(new URL("/voicebox/assets/depth.worker-OxNOh6EV.js",import.meta.url),{type:"module",name:"depth"}),p.onmessage=n=>{const t=n.data;t.type==="progress"?x?.(t.loaded,t.total):t.type==="ready"?a():t.type==="depth"?(g.get(t.id)?.ok({width:t.width,height:t.height,data:t.data}),g.delete(t.id)):t.type==="error"&&(t.id!==void 0?(g.get(t.id)?.fail(new Error(t.message)),g.delete(t.id)):r(new Error(t.message)))};const o={type:"load",wasmPaths:new URL("/voicebox/ort/",location.href).href,webgpu:"gpu"in navigator};p.postMessage(o)}).catch(a=>{throw w=null,a}),w}async function L(a){const r=await y("cache",a.blobKey).catch(()=>{});if(r)return r;const o=R.get(a.blobKey);if(!o||o instanceof HTMLVideoElement)return null;const n=new OffscreenCanvas(o.width,o.height);return n.getContext("2d").drawImage(o,0,0),n.convertToBlob({type:"image/jpeg",quality:.92})}async function I(a,r){const o=v.get(a.blobKey)??await y("cache",`depth:${a.blobKey}`).catch(()=>{});if(o)return v.set(a.blobKey,o),o;x=r??null,await S();const n=await L(a);if(!n)throw new Error("no-image");const t=++M,i=await new Promise((s,e)=>{g.set(t,{ok:s,fail:e});const l={type:"depth",id:t,image:n};p.postMessage(l)});return v.set(a.blobKey,i),await b("cache",`depth:${a.blobKey}`,i).catch(()=>{}),i}function K(a,r){return T.get(`${a}|${r}`)}async function O(a,r,o){const n=`${a.blobKey}|${r}`,t=T.get(n);if(t)return t;const i=R.get(a.blobKey);if(!i||i instanceof HTMLVideoElement)return null;const s=await I(a,o);try{const e=new D(i,s,r);return T.set(n,e),e}catch{return null}}export{I as depthFor,K as parallaxReady,O as prepareParallax};
