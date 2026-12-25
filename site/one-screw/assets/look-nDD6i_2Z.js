import{$,A as uo,B as es,C as ts,E as i,G as a,I as o,J as s,M as c,N as l,Q as u,R as d,S as f,V,W,Y,Z,_,b,c as y,d as v,et as x,f as S,h as ee,i as te,j as ne,k as re,l as ie,m as ae,n as oe,nt,o as ce,p,q as le,s as w,t as ue,tt,y as et}from"./GLTFLoader-DXoo5t55.js";import{r as de}from"./moment-rlj870oy.js";var se=new URL(`town-aahj0FRz.glb`,import.meta.url).href;function rt(e){let{index:t}=e;if(!t)throw Error(`a shape without an index`);let n=e.getAttribute(`position`),r=e=>n.getZ(t.getX(e)),i=Array.from({length:t.count/3},(e,t)=>{let n=Math.max(r(t*3),r(t*3+1),r(t*3+2));return{i:t,step:Math.round(n/.02)}}).sort((e,t)=>t.step-e.step),a=t.array.slice();for(let[e,{i:n}]of i.entries())for(let r of[0,1,2])a[e*3+r]=t.getX(n*3+r);return e.setIndex(new S(a,1))}async function it(){let e=await new ue().setMeshoptDecoder(te).loadAsync(se),t=new Map;return e.scene.traverse(e=>{e.isMesh&&t.set(e.name,function(e){let{position:t,normal:n,_paper:r}=e.geometry.attributes;if(!t||!r)throw Error(`${e.name} has no paper`);e.updateWorldMatrix(!0,!1);let i=new Float32Array(t.count*3),a=new Uint8Array(t.count),o=new x;for(let n=0;n<t.count;n++)o.fromBufferAttribute(t,n).applyMatrix4(e.matrixWorld).toArray(i,n*3),a[n]=Math.round(r.getX(n));let s=new p().setAttribute(`position`,new S(i,3)).setAttribute(`paper`,new S(a,1)).setIndex(e.geometry.index);return n&&s.setAttribute(`normal`,n),s}(e))}),t}var T=256,at=420,E=[`white`,`cream`,`red`,`amber`,`dark`,`shade`,`lacquer`,`page`,`blue`,`glass`,`ink`,`ruled`,`squared`,`print`,`tracing`],D={white:[.87,.86,.84],cream:[.875,.64,.33],red:[.82,.045,.008],amber:[.98,.33,.008],dark:[.012,.012,.014],shade:[.2,.2,.205],lacquer:[1,.36,.02],page:[.87,.86,.84],blue:[.03,.13,.62],glass:[.26,.26,.27],ink:[.05,.05,.06],ruled:[.87,.86,.84],squared:[.87,.86,.84],print:[.5,.55,.62],tracing:[.66,.63,.56]},ot=[.72,.62,.49],st=[`white`,`page`,`ruled`,`squared`],ct=e=>st.includes(e)?ot:e===`dark`?D.dark:((e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n])(D[e],ot,.12),lt=class{places=[];papers=[];triangle(e,t,n,r){this.places.push(...e,...t,...n),this.papers.push(r,r,r)}quad(e,t,n,r,i){this.triangle(e,t,n,i),this.triangle(e,n,r,i)}sheet(e,t,n,r,i){let a=E.indexOf(i),o=[e,...t],[s,...c]=o.map(e=>e.map(([e,t])=>new $(e,t))),l=o.flat(),u=(e,t)=>[...l[e]??[0,0],t];for(let[e=0,t=0,n=0]of Y.triangulateShape(s??[],c))this.triangle(u(e,r),u(t,r),u(n,r),a);if(r>n)for(let e of o)for(let[t,i]of e.entries()){let o=e[(t+1)%e.length]??i;this.quad([...i,n],[...o,n],[...o,r],[...i,r],a+16)}}geometry(){return new p().setAttribute(`position`,new S(new Float32Array(this.places),3)).setAttribute(`paper`,new S(new Uint8Array(this.papers),1))}},O=Math.PI/180,k=20,A=27*O,ut=[1.41,1.28,1.1],dt=[1.5,1.26,.88],j=14*O,M=({start:e,sweep:t},n)=>e-t*n/k;function en({start:e,sweep:t},n){let r=e-t/2-n;return r-360*Math.round(r/360)}var N=Math.PI/180,tn=20,nn=.13,rn=.985,an={radius:.15,hole:.066},P={from:1.015,to:1.355},on=1.375,F={every:5,last:15,at:1.235,high:.165},sn=Math.sin(55*N),cn=3.2,ln=5,un=1.6,dn=4.6,er=Array.from({length:61},(e,t)=>(t%2?-1:1)*Math.ceil(t/2)/2),I=(e,t)=>[e*Math.cos(t*N),e*Math.sin(t*N)],tr=e=>Array.from({length:33},(t,n)=>I(e,n/33*360)),nr=.17,rr=(e,t)=>Array.from({length:28},(n,r)=>{let[i,a]=[Math.cos(r/28*2*Math.PI),Math.sin(r/28*2*Math.PI)],o=e=>Math.sign(e)*Math.abs(e)**.8;return[.33+e*o(i),.5+t*o(a)]}),ir=Array.from({length:13},(e,t)=>{let n=(128-t*22.5)*N;return[.29+.255*Math.cos(n),.335+.25*Math.sin(n)]});function ar(e,t){let[n,r]=I(F.at,t),i=.62*e.length+.1*(e.length-1),a=e=>([t,a])=>[n+(t+e*.72-i/2-.02)*F.high*sn,r+(a-.5)*F.high],o=[...e].flatMap((e,t)=>function(e){if(e===`0`)return[{outline:rr(.31,.5),holes:[rr(.13999999999999999,.5-nr*.9)]}];if(e===`1`)return[{outline:[[.23,0],[.42,0],[.42,1],[.27,1],[.04,.82],[.04,.63],[.23,.76]],holes:[]}];let t=1-nr/2;return[{outline:function(e,t){let n=e.map(([n,r],i)=>{let[a,o]=e[i-1]??[n,r],[s,c]=e[i+1]??[n,r],l=(e,t)=>{let n=Math.hypot(e,t);return n?[e/n,t/n]:[0,0]},[u,d]=l(n-a,r-o),[f,V]=l(s-n,c-r),[W,Y]=l(u+f,d+V),Z=e[i-1]&&e[i+1]?Math.max(W*u+Y*d,.4):1,_=t/2/Z;return[[n-Y*_,r+W*_],[n+Y*_,r-W*_]]});return[...n.map(([e])=>e),...n.map(([,e])=>e).reverse()]}([[.55,t],[.15,t],[.1,.47],...ir.slice(1)],nr),holes:[]}]}(e).map(({outline:e,holes:n})=>({outline:e.map(a(t)),holes:n.map(e=>e.map(a(t)))})));return{text:e,glyphs:o,corners:o.flatMap(({outline:e})=>e)}}function or(e,t,n,r,i){let a=(e,t,n)=>Array.from({length:61},(r,i)=>I(e,t+(n-t)*i/60)),o=(n,r)=>[1,2,3,4,5,6,7].map(i=>I(e+(t-e)*i/8,n+(r?(i%2?cn:-3.2)/2:0)));return[...a(t,n,r),...o(r,i[1]).reverse(),...a(e,r,n),...o(n,i[0])]}var sr=e=>[[1,-.028],[1.4,-.028],[1.35,0],[1.4,.028],[1,.028]].map(([t=0,n=0])=>{let[r,i]=I(1,e);return[t*r-n*i,t*i+n*r]});function cr(e,{crash:t,screw:n}){let r=new lt,[i,a]=[e.start+5,M(e,tn)-5],o=Array.from({length:71},(e,t)=>I(on,i+(a-i)*t/70)),[s,c]=[i+90,a-90],l=Array.from({length:31},(e,t)=>I(.24,c-(c+360-s)*t/30));r.sheet([...o,...l],[],0,.022,`white`);let{pieces:u,red:d,numbers:f}=function(e,t,n){let[r,i]=[e.start+3,M(e,tn)-3],a=t===void 0?void 0:M(e,t),o=a===void 0?[[r,i,[!1,!1]]]:[[r,a,[!1,!0]],[a-ln,i,[!0,!1]]],s=[];a!==void 0&&s.push([a-ln-cn/2,a+cn/2]),n!==void 0&&s.push([M(e,n)-un,M(e,n)+un]);let c=Array.from({length:21},(e,t)=>t),l=c.filter(e=>e%F.every===0&&e<=F.last).map(t=>{let n=`${t}`,r=M(e,t);return er.map(e=>ar(n,r+e)).find(({corners:t})=>{let[n,i]=function(e,t){let n=e.map(([e,n])=>{let r=Math.atan2(n,e)/N-t;return r-360*Math.round(r/360)});return[t+Math.min(...n),t+Math.max(...n)]}(t,r);return i<e.start+dn&&s.every(([e,t])=>i<e||n>t)})??ar(n,r)});return{pieces:o.map(([t,n,r],i)=>({outline:or(P.from,P.to,t,n,r),slits:c.filter(i=>{let a=M(e,i);return a<t-(r[0]?2:0)&&a>n+(r[1]?2:0)}).map(t=>function(e,t){let[n,r,i]=t?[1.03,1.105,.012]:[1.045,1.09,.007],[[a,o],s]=[I(1,e),[[n,-i],[r,-i],[r,i],[n,i]]];return s.map(([e,t])=>[e*a-t*o,e*o+t*a])}(M(e,t),t%F.every===0)),loose:i===1})),...a!==void 0&&{red:or(P.from+.005,P.to-.005,a+3,a-12,[!1,!1])},numbers:l}}(e,t,n);for(let{outline:e,slits:t,loose:n}of u){let i=n?.008:0;r.sheet(e,t,.022+i,.05+i,`white`)}d&&r.sheet(d,[],.022,.03,`red`);for(let{glyphs:e}of f)for(let{outline:t,holes:n}of e)r.sheet(t,n,.05,.064,`shade`);return r.sheet(tr(an.radius),[],.05,.15,`amber`),r.sheet(tr(an.hole),[],.15,.152,`shade`),n!==void 0&&r.sheet(sr(M(e,n)),[],.05,.075,`blue`),r}var lr={phone:{screen:[390,844],at:[67.74,-.047,96.501],lookAt:[.169,-.047,0],fov:8,town:{x:[4,386],y:[51,699]}},desktop:{screen:[1280,800],at:[12.013,-39.019,59.59],lookAt:[.511,1.091,0],fov:8,town:{x:[8,1060],y:[8,792]}}},L=Math.PI/180,ur=500,dr=.02,ei=.05,ti=.18,ni=1.3,ri=.6,R=2.94,ii=26,ai=64,oi=60,si=8,ci=.07,li={at:[195,681],rim:183,start:-13,sweep:154},ui={at:[1172,520],rim:236,start:-74,sweep:104},di={at:[-121,-98],rim:111,start:-13,sweep:154};function z(e,t,n,r){let[i,a,o]=y(e,t,n),s=(r-e.at[2])/o;return[e.at[0]+i*s,e.at[1]+a*s,r]}function ea({at:e,lookAt:t,fov:n,screen:r},[i,a,o]){let s=[t[0]-e[0],t[1]-e[1],t[2]-e[2]];return 2*(((i-e[0])*s[0]+(a-e[1])*s[1]+(o-e[2])*s[2])/Math.hypot(...s))*Math.tan(n/2*L)/r[1]}function ta(e,[t,n],r){let[i,a]=w(e,[t,n,R]),[o,s]=z(e,i,Math.max(a,r+ii),R),c=e=>[e[0]+t-o,e[1]+n-s,e[2]];return{view:{...e,at:c(e.at),lookAt:c(e.lookAt)},moved:c}}var na=({at:[e,t,n],size:r,right:i},a,o)=>[e+Math.cos((i+90)*L)*a*r,t+Math.sin((i+90)*L)*a*r,n+o*r],ra=e=>na(e,Math.sin(j)*ri,Math.cos(j)*ri),ia=e=>B(e,0,.98);function aa(e,{mill:t,movers:n},r){let i=t=>w(e,t)[1],[a]=n.tram.routes;if(!a)throw Error(`the tram has no way`);return{mill:i([t.at[0],t.at[1],R]),tram:i(ia(de(a.path,0))),head:i(ra(r)),front:i(na(r,-on,0))}}var oa=(e,t)=>Math.atan(Math.tan(e/2*L)*t)/L*2;function sa({view:e,fan:t},n,r){let[i,a]=z(e,n,r,t.at[2]+ei*t.size),[o,s]=[i-t.at[0],a-t.at[1]],c=Math.atan2(s,o)/L-t.plan.right,l=Math.hypot(o,s)/t.size;return{second:function(e,t){let n=e.sweep/2,r=en(e,t);if(Math.abs(r)<=n)return k/2+r/e.sweep*k;let i=(Math.abs(r)-n)/(180-n);return k/2+k/2*Math.sign(r)*(1+i)}(t.plan,c),far:function(e,t,n){let r=Math.abs(en(e,t))-e.sweep/2;return r<=0?0:r<90?n*Math.sin(r*O):n}(t.plan,c,l)>ti?l+ni:l}}var B=({at:e,faces:t},n,r)=>[e[0]+n*Math.cos(t*L),e[1]+n*Math.sin(t*L),e[2]+r],ca=(e,t,n,r)=>B({at:e,faces:t},n,r);function la(e,t){let{bridge:n,crane:r,mill:i,signal:a}=e,[o,s]=n.hinge;return{tram:ia(t.tram),flour:B(t.flour,.36,.6000000000000001),boat:B(t.boat,.36,1.08),bridge:[o,s+.65,1.28],crane:ca(r.at,30,.62,.47),mill:[i.at[0],i.at[1],R],signal:ca(a.at,11,.7,1.06)}}function ua(e,{view:t,fan:n},r){let i=(e,n)=>{let[r,i]=w(t,e);return{x:r,y:i,reach:n}},a=ce(e,t,r),o=la(e,r),[s,c,l]=n.at,u=e=>i(o[e],a[e].reach);return{dial:i([s,c,l+ei*n.size],n.pixels),screw:i(ra({...n,right:n.plan.right}),44),parts:{tram:u(`tram`),flour:u(`flour`),boat:u(`boat`),bridge:u(`bridge`),crane:u(`crane`),mill:u(`mill`),signal:u(`signal`)}}}var da=.45*Math.PI/180,C=-.7,eo=e=>[da/e.z**2,da/e.z];function to(e,t,[n,r]){let[i,a]=[t.x/t.z,t.y/t.z],o=new c().set(1,0,-i,0,0,1,-a,0,0,0,0,0,0,0,0,1),s=new c().multiplyMatrices(e,o),l=s.elements,u=l[15]??1,d=-1.8*u/5.5,f=.9-d*C/u;for(let e=0;e<4;e++){let[t=0,i=0,,a=0]=l.slice(e*4,e*4+4);l[e*4]=t/n,l[e*4+1]=i/r,l[e*4+2]=f*a+(e===2?d:0)}return function(e,t){let n=(t,n,r=0)=>new x(t,n,r).applyMatrix4(e).multiplyScalar(.5),r=Math.hypot(t.x,t.y),[i,a]=[t.x/r,t.y/r],[o,s]=eo(t),c=n(0,0);return{matrix:e,along:n(i*o,a*o).sub(c),across:n(-a*s,i*s).sub(c),rise:n(t.x/t.z,t.y/t.z,1).z-c.z}}(s,t)}var no=.18,ro=2.6,io=.2,ao=.3,oo=[0,3,-3,6,-6,9,-9,12,-12,15,-15],so=[[24,2.3,.36,.07],[56,1.75,.3,-.06],[82,2,.32,.06],[-144,2.1,.34,-.07],[-118,1.6,.26,.05],[-4,2,.24,.06]],co=[-99,-99,99,99];function lo(e,[t,n,r,i]=co){let a=new lt,o=function(e){let t=e;return()=>(t=(t*0x41c64e6d+12345)%0x80000000)/0x80000000}(7),s=(e,t)=>e+(t-e)*o(),c=(e,t)=>{let n=e.map(([e,n],r)=>{let[i,a]=t[r]??[e,n],[o,c]=[e-i,n-a],l=Math.hypot(o,c),u=Math.min(.11,.4*l)*s(.75,1.15),d=l>1e-6?u/l:0;return[[e,n,0],[e+o*d*.5,n+c*d*.5,u*.75],[e+o*d*1.2,n+c*d*1.2,u*.95]]});for(let[e,t]of n.entries()){let r=n[e-1];r&&(a.quad(r[0],t[0],t[1],r[1],0),a.quad(r[1],t[1],t[2],r[2],0))}};return{cracks:so.flatMap(([o,l,u,d])=>{let{cos:f,sin:V,long:W}=oo.map(a=>{let s=(o+a+e)*Math.PI/180,[c,u]=[Math.cos(s),Math.sin(s)],d=Math.min((c>0?r:t)/c,(u>0?i:n)/u);return{cos:c,sin:u,long:Math.min(l,d-io)}}).reduce((e,t)=>t.long>e.long?t:e);if(W<ao)return[];let Y=u*Math.sqrt(W/l),Z=Math.max(4,Math.round(W/.13)),[_,b]=[[],[]],[y,v]=[[],[]];for(let e=0;e<=Z;e++){let t=e/Z,n=.1+t*W,r=d*Math.sin(Math.PI*t)+(e%2?.022:-.022)*(1-t),i=Y/2*(1-t)**.75*s(.8,1.2),a=e=>[n*f-(r+e)*V,n*V+(r+e)*f];_.push(a(i)),b.push(a(-i)),y.push(a(i+.06)),v.push(a(-i-.06))}let x=[..._,...b.slice(0,-1).reverse()];a.sheet([...y,...v.reverse()],[],-.05,-.05,`red`);for(let[e,t]of x.entries()){let n=x[(e+1)%x.length]??t;a.quad([...t,-.05],[...n,-.05],[...n,0],[...t,0],E.indexOf(`page`))}return c(_,b),c(b,_),[x]}),card:a}}var e=E.indexOf(`cream`),t=E.indexOf(`dark`),n=E.indexOf(`page`),r=E.indexOf(`blue`),ns=E.indexOf(`glass`),rs=E.indexOf(`ruled`),is=E.indexOf(`squared`),as=E.indexOf(`print`),os=E.indexOf(`tracing`),ss=`(vPaper == ${ns} || vPaper == ${os})`,U=e=>e.toFixed(5),cs=`
float asShare(float z) { return (z - ${U(C)}) / ${U(4.8-C)}; }
float asHeight(float share) { return ${U(C)} + share * ${U(4.8-C)}; }`,ls=`
attribute float thing;
attribute float paper;
uniform mat4 places[THINGS];
uniform int cards[THINGS];
uniform bool holes;
uniform vec3 lamps[THINGS];
uniform vec3 palette[32];
uniform mat4 shadowMatrix;
varying vec3 vAt;
varying vec3 vOwn;
flat varying int vPaper;
flat varying vec3 vCard;
/** Whether it is cut from the card of the movers, which has fibres in it. */
flat varying float vFibres;
/** The light of the lamp inside this thing. */
flat varying vec3 vLamp;
#ifdef ROUND
  varying vec3 vNormal;
#endif
void main() {
  int number = int(thing + 0.5);
  mat4 place = places[number];
  vec4 at = place * vec4(position, 1.0);
  vAt = at.xyz;
  vOwn = position;
  int whole = int(paper + 0.5);
  int cut = whole >= 16 ? 16 : 0;
  vPaper = whole - cut;
  vFibres = vPaper == ${e} ? 1.0 : 0.0;
  if (vPaper == ${e} || (vPaper == ${t} && !holes)) vPaper = cards[number];
  vPaper += cut;
  vCard = palette[vPaper];
  vLamp = lamps[number];
  #ifdef ROUND
    vNormal = mat3(place) * normal;
  #endif
  #ifdef SEEN_BY_SUN
    gl_Position = shadowMatrix * at;
  #else
    gl_Position = projectionMatrix * viewMatrix * at;
  #endif
}`,us=`
#ifdef TEARS
  uniform sampler2D tearMask;
  /** Where the crash is, how high the page lies there, and how far the tear is open. */
  uniform vec4 tear;
  uniform float tearReach;
  float torn(vec3 at) {
    if (tear.w <= 0.0 || at.z < tear.z - ${U(.05-.005)} || at.z > tear.z + 0.15) return 0.0;
    vec2 uv = (at.xy - tear.xy) / (tear.w * tearReach * 2.0) + 0.5;
    if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return 0.0;
    return textureLod(tearMask, uv, 0.0).r;
  }
#endif
#ifdef INSIDE
  /** The red below and the lips stay on the ground that tears: west, south, east and north. */
  uniform vec4 inside;
#endif
#ifdef ROUND
  /** What is lower than this is inside the thing that the screw is in. */
  uniform float sunk;
#endif
/** Drops what is torn away, and says how much of the paper is left in this pixel. */
float cutAway(vec3 at) {
  float left = 1.0;
  #ifdef TEARS
    float gone = torn(at);
    left = clamp((0.5 - gone) / max(fwidth(gone), 1e-3) + 0.5, 0.0, 1.0);
    if (left < 0.02) discard;
  #endif
  #ifdef ROUND
    if (at.z < sunk) discard;
  #endif
  #ifdef INSIDE
    if (at.x < inside.x || at.y < inside.y || at.x > inside.z || at.y > inside.w) discard;
  #endif
  return left;
}`,ds=`
varying vec3 vAt;
${cs}
${us}
void main() {
  cutAway(vAt);
  gl_FragColor = vec4(asShare(vAt.z), 0.0, 0.0, 1.0);
}`,ec=`
precision highp sampler2DShadow;
uniform sampler2DShadow shadowDepth;
uniform sampler2D shadowHeight;
uniform mat4 shadowMatrix;
uniform vec3 shadowAlong;
uniform vec3 shadowAcross;
uniform float shadowRise;
uniform vec2 shadowTexels;
uniform vec3 toSun;
/** How far on the page the sun's own width reaches for each metre up: away from it, and across. */
uniform vec2 sunReach;
uniform vec3 sunLight;
varying vec3 vAt;
varying vec3 vOwn;
flat varying int vPaper;
flat varying float vFibres;
flat varying vec3 vCard;
flat varying vec3 vLamp;
#ifdef ROUND
  varying vec3 vNormal;
#endif
${cs}
${us}

vec3 facing() {
  #ifdef ROUND
    vec3 n = normalize(vNormal);
  #else
    vec3 n = normalize(cross(dFdx(vAt), dFdy(vAt)));
  #endif
  return n;
}
vec3 inShadowMap(vec3 at) {
  vec4 p = shadowMatrix * vec4(at, 1.0);
  return p.xyz / p.w * 0.5 + 0.5;
}`,tc=`
${ec}
void main() {
  cutAway(vAt);
  vec3 n = facing();
  float facesSun = dot(n, toSun);
  float open = facesSun > 0.0 ? textureLod(shadowDepth, inShadowMap(vAt + n * 0.03), 0.0) : 0.0;
  vec3 light = vCard * sunLight * max(facesSun, 0.0) * open;
  if (${ss}) light += vLamp;
  gl_FragColor = vec4(light, asShare(vAt.z));
}`,nc=`
${ec}
void main() {
  cutAway(vAt);
  gl_FragColor = vec4(facing(), asShare(vAt.z));
}`,rc=`
uniform sampler2D shape;
uniform mat4 fromScreen;
uniform vec3 eye;
/** How many pictures wide and high a metre is. */
uniform vec2 metre;
varying vec2 vUv;
${cs}
vec3 placeAt(vec2 uv, float z) {
  vec4 far = fromScreen * vec4(uv * 2.0 - 1.0, 1.0, 1.0);
  vec3 ray = far.xyz / far.w - eye;
  return eye + ray * ((z - eye.z) / ray.z);
}
void main() {
  vec4 here = textureLod(shape, vUv, 0.0);
  float high = asHeight(here.a);
  vec3 at = placeAt(vUv, high);
  ivec2 cell = ivec2(gl_FragCoord.xy) & 3;
  float turn = float((cell.x * 5 + cell.y * 11 + (cell.x ^ cell.y) * 3) & 15) / 16.0;
  float shut = 0.0;
  for (int i = 0; i < 14; i++) {
    float ring = (float(i) + turn) / ${U(14)};
    float far = mix(0.04, 0.75, ring * ring);
    float angle = (float(i) + turn) * 2.399963;
    vec2 uv = vUv + vec2(cos(angle), sin(angle)) * far * metre;
    vec3 to = placeAt(uv, asHeight(textureLod(shape, uv, 0.0).a)) - at;
    float away = length(to);
    shut += max(dot(to, here.xyz) / (away + 0.012) - 0.12, 0.0) * (1.0 - smoothstep(far * 0.9, far * 2.6 + 0.05, away));
  }
  gl_FragColor = vec4(1.0 - min(shut * 2.1 / ${U(14)}, 0.92), here.a, 0.0, 1.0);
}`,ic=`
uniform sampler2D open;
varying vec2 vUv;
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  ivec2 last = textureSize(open, 0) - 1;
  float high = texelFetch(open, at, 0).g;
  vec2 all = vec2(0.0);
  for (int y = -1; y < 3; y++) for (int x = -1; x < 3; x++) {
    vec2 one = texelFetch(open, clamp(at + ivec2(x, y), ivec2(0), last), 0).rg;
    all += vec2(one.r, 1.0) * (abs(one.g - high) < 0.012 ? 1.0 : 0.02);
  }
  gl_FragColor = vec4(all.x / all.y, high, 0.0, 1.0);
}`,ac=`
varying vec2 vUv;
void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`,oc=(e,t)=>Array.from({length:e},(n,r)=>{let[i,a]=[Math.sqrt((r+.5)/e),r*2.399963];return`${t}(vec2(${U(i*Math.cos(a))}, ${U(i*Math.sin(a))}));`}),sc=`
${ec}
uniform vec3 skyLight;
uniform sampler2D near;
uniform sampler2D wide;
uniform sampler2D tooth;
uniform sampler2D open;
uniform vec2 screen;
uniform vec4 creases;
uniform vec3 eye;

// written out one by one, because Windows warns about looking at a shadow map in a loop
#define LOOK(disc) { \\
  vec2 go = disc * most; \\
  float blocker = asHeight(textureLod(shadowHeight, p.xy + shadowAlong.xy * go.x + shadowAcross.xy * go.y, 0.0).r); \\
  if (blocker - at.z > dot(climb, go) + 0.05) { up += blocker - at.z; found += 1.0; } \\
}
#define TAP(disc) { \\
  vec2 go = disc * soft; \\
  float rises = clamp(dot(climb, go), -0.25, 0.25); \\
  light += textureLod(shadowDepth, p + shadowAlong * go.x + shadowAcross * go.y + vec3(0.0, 0.0, rises * shadowRise), 0.0); \\
}

/** How much of the sun is seen from here. Its edge is as soft as the blocker is far, and never harder than a pixel. */
float sunAt(vec3 at, vec3 n) {
  vec3 p = inShadowMap(at + n * 0.014);
  p.z += shadowRise * 0.006;
  if (any(lessThan(p.xy, vec2(0.0))) || any(greaterThan(p.xy, vec2(1.0)))) return 1.0;

  // on a slanted card a step along the page is also a step up or down
  vec2 away = normalize(toSun.xy);
  vec2 climb = -vec2(dot(n.xy, away) * sunReach.x, dot(n.xy, vec2(-away.y, away.x)) * sunReach.y)
    * toSun.z / max(dot(n, toSun), 0.12);

  float most = max(${U(4.8)} - at.z, 0.0);
  float up = 0.0, found = 0.0;
  ${oc(8,`LOOK`).join(`
  `)}
  vec2 least = 1.1 / vec2(length(shadowAlong.xy * shadowTexels), length(shadowAcross.xy * shadowTexels));
  vec2 soft = max(vec2(found > 0.0 ? up / found : 0.0), least);
  float light = 0.0;
  ${oc(20,`TAP`).slice(-5).join(`
  `)}
  // most places lie wholly in the sun or wholly in the shade, and five taps tell
  if (found == 0.0 && light > ${U(4.999)}) return 1.0;
  if ((found == 0.0 || found == ${U(8)}) && light == 0.0) return 0.0;
  ${oc(20,`TAP`).slice(0,-5).join(`
  `)}
  return light / float(20);
}

/** The plan was folded to fit an envelope: each panel leans a little, and each fold catches the light. */
vec2 folds(vec2 at, out float line) {
  vec2 panels = (at - creases.yw) / creases.xz;
  vec2 side = mod(floor(panels), 2.0) * 2.0 - 1.0;
  vec2 far = (0.5 - abs(fract(panels) - 0.5)) * creases.xz;
  vec2 pixel = fwidth(at) * 0.75;
  vec2 lines = 1.0 - smoothstep(pixel, pixel * 2.2, far);
  line = max(lines.x, lines.y);
  return side * (0.018 + 0.06 * exp(-far / 0.26));
}

/** The lines of a writing pad, or of squared paper. A line is never thinner than a pixel, only paler. */
float lined(vec2 at, bool squared) {
  vec2 pixel = max(fwidth(at), vec2(1e-5));
  vec2 far = (0.5 - abs(fract(at / ${U(.095)}) - 0.5)) * ${U(.095)};
  vec2 wide = max(vec2(${U(.012)}), pixel);
  vec2 line = clamp((wide * 0.5 - far) / pixel + 0.5, 0.0, 1.0) * (${U(.012)} / wide);
  return squared ? max(line.x, line.y) : line.y;
}

/** How much sky this place sees, from the small picture, without a bright line along the edge of what stands before it. */
float skyAt(vec2 uv, float share) {
  vec2 size = vec2(textureSize(open, 0));
  vec2 at = uv * size - 0.5;
  vec2 part = fract(at);
  ivec2 first = ivec2(floor(at));
  vec2 all = vec2(0.0);
  for (int i = 0; i < 4; i++) {
    ivec2 step = ivec2(i & 1, i >> 1);
    vec2 one = texelFetch(open, clamp(first + step, ivec2(0), ivec2(size) - 1), 0).rg;
    vec2 near = mix(1.0 - part, part, vec2(step));
    all += vec2(one.r, 1.0) * (near.x * near.y + 1e-3) / (0.004 + abs(one.g - share));
  }
  return all.x / all.y;
}

vec3 onScreen(vec3 light) {
  // the brightest tones bend instead of breaking off, so sunlit paper keeps its tooth
  vec3 over = max(light - 0.8, 0.0);
  vec3 c = min(light, 0.8) + 0.2 * (1.0 - exp(-over / 0.2));
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

void main() {
  float left = cutAway(vAt);
  vec3 flatly = facing();
  vec3 n = flatly;
  vec3 paper = vCard;
  bool plain = vPaper < ${t} || vPaper == ${n} || vPaper == ${r} || (vPaper >= ${rs} && vPaper < ${os});
  float fold = 0.0;
  if (plain) {
    bool lies = abs(n.z) > 0.6;
    vec3 across = lies ? vec3(1.0, 0.0, 0.0) : normalize(vec3(-n.y, n.x, 0.0));
    vec3 upward = lies ? vec3(0.0, 1.0, 0.0) : vec3(0.0, 0.0, 1.0);
    vec2 sheet = lies ? vOwn.xy : vec2(dot(vOwn, across), vOwn.z);
    if (vPaper == ${rs} || vPaper == ${is}) paper *= mix(vec3(1.0), vec3(0.58, 0.69, 0.84), lined(sheet, vPaper == ${is}));
    vec3 card = texture(tooth, sheet * 0.8).rgb;
    paper *= mix(vec3(1.0), vec3(0.78, 0.7, 0.6), card.b * vFibres);
    vec2 bumps = card.rg * 2.0 - 1.0;
    if ((vPaper == ${n} || vPaper == ${as}) && lies) bumps += folds(vAt.xy, fold) / 0.09;
    n = normalize(n + (across * bumps.x + upward * bumps.y) * 0.09);
  }

  vec3 look = normalize(eye - vAt);
  // the cut edge of a sheet that lies on the page is thinner than a pixel when it is seen from its end, and would break into dashes
  if (vPaper == 16 || vPaper == ${n+16}) paper = mix(vec3(${D.page.map(U).join(`, `)}), paper, smoothstep(0.06, 0.34, abs(dot(flatly, look))));

  float facesSun = dot(flatly, toSun);
  float shaded = 0.0;
  vec3 through = vec3(0.0);
  if (facesSun > 0.0) shaded = sunAt(vAt, flatly);
  #ifndef ROUND
    // card is thin, so a sheet with the sun behind it glows a little
    else if (plain) through = vec3(1.0, 0.8, 0.54) * 0.34 * -facesSun * sunAt(vAt + toSun * 0.075, -flatly);
  #endif

  vec2 uv = gl_FragCoord.xy / screen;
  vec4 close = texture2D(near, uv);
  vec4 around = texture2D(wide, uv);
  // what stands higher all around takes sky away
  float hidden = clamp((asHeight(close.a) - vAt.z) * 0.7, 0.0, 0.32) + clamp((asHeight(around.a) - vAt.z) * 0.25, 0.0, 0.16);
  vec3 sky = skyLight * (0.55 + 0.45 * n.z) * (1.0 - hidden);
  vec3 bounce = around.rgb * (0.1 + 0.8 * (1.0 - n.z)) + close.rgb * 0.08;
  // red and amber things are folded and hollow, so they light themselves
  if (vPaper == 2 || vPaper == 3) bounce += paper * sunLight * (0.3 - 0.12 * n.z);
  if (vPaper == 1) bounce += paper * sunLight * 0.09;

  // paper throws light into its own corners, so they are warm and never black
  vec3 seen = pow(vec3(skyAt(uv, asShare(vAt.z))), vec3(0.85, 1.0, 1.15));
  // a lamp shines through the paper walls around it
  bounce += vLamp * (${ss} ? 0.0 : 0.16 * (1.0 - 0.7 * abs(n.z)));

  // the edge of a shadow is warm, because the sunlight that gets there last is red
  vec3 sun = max(dot(n, toSun), 0.0) * pow(vec3(shaded), vec3(0.88, 1.0, 1.12));
  vec3 light = paper * (sunLight * (sun + through) + (sky + bounce) * seen);
  if (${ss}) light += vLamp;
  #ifdef ROUND
    // the one polished thing: it mirrors a bright sky, a dark horizon and the page
    vec3 mirrored = reflect(-look, n);
    float up = mirrored.z;
    bool head = vOwn.z > ${U(.84)};
    vec3 room = mix(around.rgb * 1.25 + 0.12, head ? vec3(0.1, 0.05, 0.03) : vec3(0.42, 0.27, 0.17), smoothstep(-0.45, 0.02, up));
    room = mix(room, vec3(1.25, 1.2, 1.1), smoothstep(0.05, 0.5, up));
    // the head was turned on a lathe, so its light lies in two fans
    if (vOwn.z > ${U(1.03)}) {
      float turned = atan(vOwn.y, vOwn.x) - atan(toSun.y, toSun.x);
      float fans = pow(abs(cos(turned)), 5.0);
      float rings = 0.5 + 0.5 * sin(length(vOwn.xy) * 260.0);
      room = mix(vec3(0.62, 0.55, 0.5), vec3(1.45, 1.36, 1.2), fans) * (0.94 + 0.06 * rings);
    }
    float shine = pow(max(dot(mirrored, toSun), 0.0), 60.0) * shaded;
    light = paper * (sunLight * sun * 0.45 + room * mix(vec3(1.0), seen, 0.6)) + vec3(1.0, 0.8, 0.5) * shine * 1.8;
  #endif
  light *= 1.0 - fold * 0.16;
  float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  gl_FragColor = vec4(onScreen(light) + (grain - 0.5) / 255.0, left);
}`,cc=[.385,.365,.405],lc=[4.2,.35,5.94,.3],uc=[1.5,1.25],dc=6,el=1.5,tl=1,nl=(e,t)=>new s({uniforms:t,vertexShader:ac,fragmentShader:e,blending:0,depthTest:!1,depthWrite:!1}),rl=class{mesh;whole;torn;constructor(e,t,n,{round:r,tears:i,inside:a}){let o=e=>{let i=(i,o={})=>new s({uniforms:t,vertexShader:ls,fragmentShader:i,defines:{THINGS:n,...r&&{ROUND:``},...a&&{INSIDE:``},...e&&{TEARS:``},...o},side:2,blending:0,alphaToCoverage:e});return{sun:i(ds,{SEEN_BY_SUN:``}),glow:i(tc),shape:i(nc),paper:i(sc)}};this.whole=o(!1),this.torn=i?o(!0):this.whole,this.mesh=new l(e,this.whole.paper),this.mesh.matrixAutoUpdate=!1,this.mesh.frustumCulled=!1}},il=class{#e;#t=new le;#n=[];#r=new l(new p().setAttribute(`position`,new ts([-1,3,0,-1,-1,0,3,-1,0],3)));#i=new ae;#a=nl(`
uniform sampler2D picture;
uniform vec2 way;
varying vec2 vUv;
void main() {
  vec4 all = texture2D(picture, vUv) * 0.1633;
  all += (texture2D(picture, vUv + way * 1.4584) + texture2D(picture, vUv - way * 1.4584)) * 0.2773;
  all += (texture2D(picture, vUv + way * 3.4039) + texture2D(picture, vUv - way * 3.4039)) * 0.1167;
  all += (texture2D(picture, vUv + way * 5.3517) + texture2D(picture, vUv - way * 5.3517)) * 0.0244;
  gl_FragColor = all;
}`,{picture:{value:null},way:{value:new $}});#o;#s;#c;#l;#u;places;#d;uniforms;constructor(e,t,n){this.#e=e,this.places=Array.from({length:n},()=>new c),this.#d=this.places.map(()=>E.indexOf(`cream`));let r=new b(1,1,u);r.compareFunction=515,r.minFilter=r.magFilter=re,this.#l=new nt(1,1,{format:W,type:Z,minFilter:o,magFilter:o,depthTexture:r}),this.#u=[0,1,2,3].map(e=>new nt(1,1,{type:i,depthBuffer:e===0})),this.#c=[0,1,2].map(e=>new nt(1,1,{type:i,minFilter:o,magFilter:o,depthBuffer:e===0}));let a=e=>Array.from({length:16},(t,n)=>new x(...e(E[n]??`white`))),s=e=>({value:e});this.uniforms={places:s(this.places),cards:s(this.#d),holes:s(!0),lamps:s(this.places.map(()=>new x)),sunk:s(-99),palette:s([...a(e=>D[e]),...a(ct)]),shadowMatrix:s(new c),shadowAlong:s(new x),shadowAcross:s(new x),shadowRise:s(0),shadowTexels:s(new $),shadowDepth:s(r),shadowHeight:s(this.#l.texture),toSun:s(new x),sunReach:s(new $),sunLight:s(new x(1,1,1)),skyLight:s(new x(...cc)),near:s(this.#u[1]?.texture),wide:s(this.#u[3]?.texture),open:s(this.#c[2]?.texture),tooth:s(t),screen:s(new $),creases:s(new tt(...lc)),eye:s(new x),tearMask:s(null),tear:s(new tt),tearReach:s(1),inside:s(new tt)},this.#o=nl(rc,{shape:s(this.#c[0]?.texture),fromScreen:s(new c),eye:this.uniforms.eye,metre:s(new $)}),this.#s=nl(ic,{open:s(this.#c[1]?.texture)})}add(e,t={}){let n=new rl(e,this.uniforms,this.places.length,t);return this.#n.push(n),t.drawn&&n.mesh.layers.set(tl),this.#t.add(n.mesh),n.mesh}cut(e,t){this.#d[e]=E.indexOf(t)}async build(e){let{value:t}=this.uniforms.tear,n=[this.#a,this.#o,this.#s].map(t=>(this.#r.material=t,this.#e.compileAsync(this.#r,e)));for(let r of[0,1]){t.w=r;for(let t of[`sun`,`glow`,`shape`,`paper`])this.#f(t),n.push(this.#e.compileAsync(this.#t,e))}t.w=0,await Promise.all(n)}tryOut(e){let{value:t}=this.uniforms.tear;for(let n of[1,0])t.w=n,this.draw(e,new x(0,0,1),[1,1,1])}#f(e){let t=this.uniforms.tear.value.w>0;for(let n of this.#n)n.mesh.material=(t?n.torn:n.whole)[e]}resize(){let e=this.#e.getDrawingBufferSize(new $),t=this.#e.capabilities.maxTextureSize,n=(e,n)=>Math.min(Math.round(e*n),t);this.#l.setSize(n(e.x,uc[0]),n(e.y,uc[1])),this.uniforms.shadowTexels.value.set(this.#l.width,this.#l.height),this.uniforms.screen.value.copy(e);let r=dc*this.#e.getPixelRatio();for(let t of this.#u)t.setSize(Math.ceil(e.x/r),Math.ceil(e.y/r));let i=el*this.#e.getPixelRatio();for(let t of this.#c)t.setSize(Math.ceil(e.x/i),Math.ceil(e.y/i))}draw(e,t,n){let{uniforms:r}=this;e.updateMatrixWorld();let i=new c().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),a=to(i,t,uc);r.shadowMatrix.value.copy(a.matrix),r.shadowAlong.value.copy(a.along),r.shadowAcross.value.copy(a.across),r.shadowRise.value=a.rise,r.toSun.value.copy(t),r.sunReach.value.set(...eo(t)),r.eye.value.copy(e.position),r.sunLight.value.set(...n),this.#p(`sun`,this.#l,e,new _(0,0,0)),this.#p(`glow`,this.#u[0]??null,e,new _(.5,.5,.5)),this.#m(0,1,1),this.#m(1,3,2.6),this.#p(`shape`,this.#c[0]??null,e,new _(0,0,0)),this.#o.uniforms.fromScreen?.value.copy(i).invert();let o=.5/Math.tan(e.fov*Math.PI/360)/e.position.length();this.#o.uniforms.metre?.value.set(o/e.aspect,o),this.#h(this.#o,this.#c[1]),this.#h(this.#s,this.#c[2]),e.layers.enable(tl),this.#p(`paper`,null,e,new _(1,1,1)),e.layers.disable(tl)}#p(e,t,n,r){this.#f(e),this.#e.setRenderTarget(t),this.#e.setClearColor(r,.15),this.#e.clear(),this.#e.render(this.#t,n)}#m(e,t,n){let[r,i,a]=[this.#u[e],this.#u[2],this.#u[t]];if(r&&i&&a)for(let[e,t,o,s]of[[r,i,n/r.width,0],[i,a,0,n/r.height]])this.#a.uniforms.picture&&(this.#a.uniforms.picture.value=e.texture),this.#a.uniforms.way?.value.set(o,s),this.#h(this.#a,t)}#h(e,t){this.#r.material=e,this.#e.setRenderTarget(t??null),this.#e.render(this.#r,this.#i)}},m=Math.PI/180,al={tram:[`tram`],flour:[`flour`],boat:[`boat`],bridge:[`bridge`,`leaf`],crane:[`crane`,`jib`],mill:[`mill`,`sails`],signal:[`signal`,`arm`]},G=[`ground`,`houses`,`station`,`bakery`,`light`,`sack`,`crate`,...Object.values(al).flat()],ol={wide:.03,perSecond:9},sl=[new f(0,4*m,5*m),new f(-9*m,7*m,13*m)],cl=.22,ll={along:.19,up:ci-.27},K=(e,t,n,r=0,i=0,a=0)=>new c().compose(new x(e,t,n),new es().setFromEuler(new f(a*m,-i*m,r*m,`ZYX`)),new x(1,1,1)),q=({at:e,faces:t,lift:n,roll:r})=>K(...e,t,n,r),ul=({at:e,faces:t})=>K(e[0],e[1],ci,t),dl=e=>{let t=Math.min(e/cl,1);return 1+2.2*(t-1)**3+1.2*(t-1)**2},eu=(e,t,n)=>new c().makeTranslation(e).multiply(new c().makeRotationFromEuler(new f(t.x*n,t.y*n,t.z*n))).multiply(new c().makeTranslation(e.clone().negate()));function tu({end:e,moment:t,calm:n}){if(!e?.crash)return{};let{parts:r,at:i}=e.crash,a=n?1:dl(e.age);return Object.fromEntries(r.flatMap((e,n)=>{if(e!==`tram`&&e!==`flour`&&e!==`boat`)return[];let[,,r]=t[e].at;return[[e,eu(new x(...i,r+.1),sl[+!!n],a)]]}))}var nu=({crane:e})=>e.crate[2]<=0;function J(e,t){return t===`flour`&&e.mill.sack===1?[`flour`,`sack`]:t===(nu(e)?`boat`:`crane`)?[...al[t],`crate`]:al[t]}function ru({end:e,lit:t,moment:n}){let r=Object.fromEntries(G.map(e=>[e,`cream`]));if(t)for(let e of J(n,t))r[e]=`amber`;for(let[t,i]of e?.crash?.parts.entries()??[])for(let e of i===`crane`?[`crate`]:J(n,i))r[e]=t?`red`:`amber`;return nu(n)&&(r.crate=`cream`),r}var iu={top:1.04,radius:.25},au=.34,ou=4,su={carried:32,home:27},cu=.8,lu=3.4,uu=-99,h=([e,t,n],r,i,a=0)=>new c().compose(new x(e,t,n),new es().setFromEuler(new f(a,0,r,`ZYX`)),new x(i,i,i));function du(e,{view:t,fan:n},{screw:r,moment:i}){let a=n.plan.right*Math.PI/180,o=(e,n)=>n*ea(t,e)/2/iu.radius;if(r.on===`table`){let[e,t,r]=n.at;return{place:h([e,t,r+.08*n.size],a,ri*n.size,-j),sunk:uu}}if(r.on===`finger`){let e=z(t,r.x,r.y,lu);return{place:h(e,a,o(e,su.carried),-j),sunk:uu}}let[s,c,l]=la(e,i)[r.part],u=Math.max(o([s,c,l],su.home),cu);return{place:h([s,c,l-r.turned*(iu.top-au)*u],a-r.turned*ou*2*Math.PI,u),sunk:l}}var X=Math.PI/180,ed={station:`tram`,bakery:`flour`,light:`boat`},td={every:.5,on:.3,over:1.5};function nd({served:e,end:t,calm:n}){let r=n||!t||t.age>=td.over||t.age%td.every<td.on,i=n=>{let i=ed[n];return e[i]?`lit`:t?.missing===i&&r?`red`:`dark`};return{station:i(`station`),bakery:i(`bakery`),light:i(`light`)}}var rd=[1.5,2.05,2.6,3.15,3.7],id=[[.19,0],[-.03,.24],[-.21,.24],[.01,0],[-.21,-.24],[-.03,-.24]];function ad(e,t){let n=e.movers.flour.routes[t===`quay`?0:1];if(!n)throw Error(`the flour cart has no ${t} way`);return rd.map(e=>{let t=de(n.path,e),[r,i]=[Math.cos(t.faces*X),Math.sin(t.faces*X)];return{outline:id.map(([e,n])=>[t.at[0]+e*r-n*i,t.at[1]+e*i+n*r]),at:e}})}var g={angles:[-38,0,38],from:.42,to:.86,wide:.1,before:.1};function od(e,t){let n=new x(...e),r=new x(...t).sub(n).normalize(),i=new x(0,0,1).cross(r).normalize(),a=r.clone().cross(i),o=n.addScaledVector(r,g.before);return g.angles.map(e=>{let[t,n]=[Math.sin(e*X),Math.cos(e*X)],r=i.clone().multiplyScalar(t).addScaledVector(a,n),s=i.clone().multiplyScalar(n).addScaledVector(a,-t);return[[g.from,-.12],[g.to,-.5],[g.to,.5],[g.from,.12]].map(([e,t])=>{let n=o.clone().addScaledVector(r,e).addScaledVector(s,t*g.wide);return[n.x,n.y,n.z]})})}var sd=Math.PI/180,Q=1024,cd={dark:[0,0,0],lit:[1.15,.62,.18],red:[1.5,.07,.02]},ld=[...G,`screw`,`tear`,`scale`,`fan`],ud=e=>ld.indexOf(e),H=(e,t)=>{let n=e.getAttribute(`position`).count;return e.setAttribute(`thing`,new S(new Uint8Array(n).fill(ud(t)),1))},dd=class{#e;#t;#n;#r;#i;#a;#o;#s;#c;#l=``;#u=``;#d=``;constructor(e,t){this.#e=e,this.#t=t;let n=()=>new lt().geometry();this.#n=t.add(n()),this.#r=t.add(n().setAttribute(`normal`,new S(new Float32Array,3)),{round:!0});let r=Array.from({length:40},(e,t)=>[0,1,3,0,3,2].map(e=>t*2+e)).flat(),i=new p().setAttribute(`position`,new S(new Float32Array(246),3)).setAttribute(`paper`,new S(new Uint8Array(82).fill(E.indexOf(`amber`)),1)).setIndex(r);this.#a=t.add(H(i,`fan`)),this.#o=t.add(n()),this.#i=t.add(n(),{tears:!0}),this.#c=t.add(n(),{drawn:!0}),this.#s=t.add(H(lo(0).card.geometry(),`tear`),{inside:!0})}fill(e){let t=t=>{let n=e.get(t);if(!n)throw Error(`the models have no ${t}`);return H(n,t)};this.#n.geometry=rt(oe(G.filter(e=>e!==`ground`).map(t))),this.#r.geometry=t(`screw`),this.#i.geometry=rt(t(`ground`))}show(e,t){let n=function(e,t){let{moment:n}=t,{crane:r,sails:i,leaf:a,crate:o,arm:s,sack:l}=ie(e,n),{boat:u}=n,d={ground:new c,houses:new c,station:new c,bakery:new c,light:new c,mill:new c,crane:new c,signal:new c,bridge:new c,tram:ul(n.tram),flour:ul(n.flour),boat:K(...u.at,u.faces),sack:q(l).multiply(K(ll.along,0,ll.up)),crate:q(o),leaf:q(a),jib:q(r),sails:q(i),arm:q(s)};if(!t.calm)for(let e of t.strains){let r=2*Math.PI*ol.perSecond*t.seconds,i=K(ol.wide*Math.sin(r),ol.wide*Math.cos(r*1.31),0);for(let t of J(n,e))d[t].premultiply(i)}for(let[e,r]of Object.entries(tu(t)))for(let t of J(n,e))d[t].premultiply(r);return d}(this.#e,e),r=ru(e);for(let e of G)this.#f(e).copy(n[e]),this.#t.cut(ud(e),r[e]);for(let[t,n]of Object.entries(nd(e)))this.#t.uniforms.lamps.value[ud(t)]?.set(...cd[n]);this.#t.uniforms.holes.value=e.holes,this.#p(e,t),this.#m(e,t),this.#h(e,t),this.#g(e)}#f(e){let t=this.#t.places[ud(e)];if(!t)throw Error(`the light knows no ${e}`);return t}#p({seconds:e,marks:t},{fan:n}){let r=h(n.at,n.plan.right*sd,n.size);this.#f(`fan`).copy(r),this.#f(`scale`).copy(r);let i=this.#a.geometry.getAttribute(`position`);i.array.set(function(e,t){let n=new Float32Array(246);for(let r=0;r<=40;r++){let i=M(e,Math.min(r/2,t)),a=r%2?.105:.035;n.set([...I(nn,i),.05+(a-.05)*.2,...I(rn,i),a],r*6)}return n}(n.plan,e)),i.needsUpdate=!0;let a=JSON.stringify([t,n.plan]);a!==this.#u&&(this.#u=a,this.#o.geometry.dispose(),this.#o.geometry=H(cr(n.plan,t).geometry(),`scale`))}#m(e,t){let{place:n,sunk:r}=du(this.#e,t,e),{screw:i}=e,a=i.on===`part`?tu(e)[i.part]:void 0;this.#f(`screw`).copy(a?n.premultiply(a):n),this.#t.uniforms.sunk.value=r}#h({way:e,strains:t,moment:n},{view:r}){let i=la(this.#e,n),a=t.map(e=>i[e]),o=JSON.stringify([e,a,r.at]);if(o===this.#d)return;this.#d=o;let s=new lt;if(e)for(let{outline:t}of ad(this.#e,e))s.sheet(t,[],.036,.056,`shade`);for(let e of a)for(let[t,n,i,a]of od(e,r.at))t&&n&&i&&a&&s.quad(t,n,i,a,E.indexOf(`ink`));this.#c.geometry.dispose(),this.#c.geometry=H(s.geometry(),`houses`),this.#c.visible=s.papers.length>0}#g({end:e,moment:t,calm:n}){let{tear:r,tearMask:i,tearReach:a,inside:o}=this.#t.uniforms,s=e?.crash;if(this.#s.visible=s!==void 0,!e||!s){r.value.set(0,0,0,0);return}let{canal:c}=this.#e,[l,u]=s.at,[d,f]=c.x,[V]=s.parts,W=(V===`tram`||V===`flour`||V===`boat`?t[V]:void 0)?.faces??0,Y=V===`boat`;Y?o.value.set(d,-99,f,99):l<(d+f)/2?o.value.set(-99,-99,d,99):o.value.set(f,-99,99,99);let Z=JSON.stringify([s,W]);if(Z!==this.#l){this.#l=Z;let[e,t,n,r]=o.value.toArray(),{cracks:s,card:c}=lo(W,[e-l,t-u,n-l,r-u]);this.#s.geometry.dispose(),this.#s.geometry=H(c.geometry(),`tear`),i.value?.dispose(),i.value=function(e){let t=document.createElement(`canvas`);t.width=t.height=Q;let n=t.getContext(`2d`);if(!n)throw Error(`this browser cannot draw a picture`);n.fillRect(0,0,Q,Q),n.fillStyle=`#fff`;let r=e=>(e/ro/2+.5)*Q;for(let t of e){n.beginPath();for(let[e,i]of t)n.lineTo(r(e),Q-r(i));n.closePath(),n.fill()}let i=new ee(t);return i.generateMipmaps=!1,i.minFilter=re,i}(s),a.value=ro}let _=Y?c.water:0,b=function(e,t){return t?1:Math.min(.35+.65*e/no,1)}(e.age,n);r.value.set(l,u,_,b),this.#f(`tear`).compose(new x(l,u,_),new es,new x(b,b,1))}},ef=[2,1.5,1.2],tf=40,nf=22,rf=250,af=.85,of=class{#e=0;#t=-1/0;#n=[];#r;#i=!1;ratio(e){return Math.min(e,ef[this.#e]??1)}changesAt(e){let t=e-this.#t;if(this.#t=e,this.#i||t>rf||(this.#n.push(t),this.#n.length<tf))return!1;let n=this.#n.sort((e,t)=>e-t)[tf/2]??0;return this.#n=[],this.#r!==void 0&&n>this.#r*af?(this.#i=!0,this.#e--,!0):(this.#r=void 0,n<=nf||this.#e===ef.length-1?!1:(this.#r=n,this.#e++,!0))}};async function sf(e,t){let n=it(),r=e.getContext(`webgl2`,{alpha:!1,antialias:!0,powerPreference:`high-performance`});if(!r)throw Error(`this browser has no WebGL 2`);let i=new v({canvas:e,context:r});i.outputColorSpace=ne,i.toneMapping=0,i.autoClear=!1,i.debug.checkShaderErrors=!1;let o=new il(i,function(){let e=11,t=()=>(e=(e*0x41c64e6d+12345)%0x80000000)/0x80000000,n=new Float32Array(T*T);for(let[e,r]of[[16,1.4],[64,1],[128,.7]]){let i=Float32Array.from({length:e*e},t),a=(t,n)=>i[n%e*e+t%e]??0;for(let t=0;t<n.length;t++){let[i,o]=[t%T/T*e,Math.floor(t/T)/T*e],[s,c]=[Math.floor(i),Math.floor(o)],[l,u]=[i-s,o-c].map(e=>e*e*(3-2*e)),d=a(s,c)*(1-l)+a(s+1,c)*l,f=a(s,c+1)*(1-l)+a(s+1,c+1)*l;n[t]=(n[t]??0)+(d*(1-u)+f*u)*r}}let r=(e,t)=>n[t%T*T+e%T]??0,i=new Uint8Array(T*T*4);for(let e=0;e<T*T;e++){let[t,n]=[e%T,Math.floor(e/T)];i[e*4]=128+(r(t+1,n)-r(t,n))*160,i[e*4+1]=128+(r(t,n+1)-r(t,n))*160}for(let e=0;e<at;e++){let[e,n,r,a,o]=[t()*T,t()*T,t()*Math.PI,2+t()*5,90+t()*165];for(let t=0;t<a;t+=.5){let[a,s]=[Math.floor(e+t*Math.cos(r))%T,Math.floor(n+t*Math.sin(r))%T];i[((s+T)%T*T+(a+T)%T)*4+2]=o}}let o=new et(i,T,T,V);return o.wrapS=o.wrapT=a,o.minFilter=uo,o.magFilter=re,o.generateMipmaps=!0,o.anisotropy=4,o.needsUpdate=!0,o}(),ld.length),s=new dd(t,o),c=new d(8,1,10,400);c.up.set(0,0,1);let l=new of,u,f,W=(e,t)=>{i.setPixelRatio(l.ratio(devicePixelRatio)),i.setSize(e,t,!1),o.resize()},Y=(e,n)=>{u=function(e,t,n){let r=t<n,i=n<ur&&!r,a=r?lr.phone:i?e.views.sideways:lr.desktop,o=r?li:i?di:ui,s=Math.max(a.screen[0]/a.screen[1]/(t/n),1),c={...a,screen:[t,n],fov:oa(a.fov,s)},[l,u]=i?[t+o.at[0],n+o.at[1]]:o.at,d=i?c:a,f=z(d,l,u,dr),V=z(d,l+o.rim,u,dr),[W,Y]=[V[0]-f[0],V[1]-f[1]],Z={at:f,size:Math.hypot(W,Y)/on,right:Math.atan2(Y,W)/L},{view:_,moved:b}=ta(r?function(e,t,n){let{mill:r,tram:i,head:a,front:o}=aa(e,t,n),s=e.screen[1]-ai-ii-oi-si,c=Math.max((i-r+o-a)/s,1);return{...e,fov:oa(e.fov,c)}}(c,e,Z):c,e.mill.at,r?ai:0),y={...Z,at:b(f)},{at:v,size:x,right:S}=r?function(e,t,n){let{tram:r,head:i}=aa(e,t,n),[a,o]=w(e,n.at);return{...n,at:z(e,a,o+Math.max(r+oi-i,0),dr)}}(_,e,y):y,ee={right:S,start:o.start,sweep:o.sweep},[te]=w(_,v),[ne]=w(_,[v[0]+W,v[1]+Y,v[2]]);return{view:_,fan:{at:v,plan:ee,size:x,pixels:(ne-te)/on},onFan(e,t){let n=(M(ee,e)+S)*L,r=t*x;return w(_,[v[0]+Math.cos(n)*r,v[1]+Math.sin(n)*r,v[2]+ei*x])}}}(t,e,n);let{view:r}=u;c.fov=r.fov,c.aspect=e/n,c.position.set(...r.at),c.lookAt(...r.lookAt),c.updateProjectionMatrix(),W(e,n)};Y(e.clientWidth,e.clientHeight);let Z=o.build(c);return s.fill(await n),await Z,o.tryOut(c),{ink:`dark`,fit:Y,draw(t){l.changesAt(performance.now())&&W(e.clientWidth,e.clientHeight),f=t.moment,s.show(t,u),o.draw(c,function(e,t){let n=M(e,t)*O,r=Math.cos(j)/Math.tan(A),i=n-Math.asin(Math.sin(j)*Math.cos(n)/r)+e.right*O;return new x(-Math.cos(i)*Math.cos(A),-Math.sin(i)*Math.cos(A),Math.sin(A))}(u.fan.plan,t.seconds),function(e){let[t,n,r]=ut,i=e/k;return[t+(dt[0]-t)*i,n+(dt[1]-n)*i,r+(dt[2]-r)*i]}(t.seconds))},rest:()=>!0,places:()=>ua(t,u,f),onDial:(e,t)=>sa(u,e,t)}}export{sf as openLook};