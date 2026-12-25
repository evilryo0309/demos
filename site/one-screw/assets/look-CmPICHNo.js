import{$,A as se,B,D as ce,E as i,G as a,H as o,J as s,M as c,N as l,O as u,R,S,T,X as e,a as h,c as g,d as ee,et as _,f,i as y,k,l as te,m as ne,nt as x,o as re,q,s as C,t as ie,tt as w,y as ae,z}from"./GLTFLoader-DXoo5t55.js";import{r as oe}from"./moment-rlj870oy.js";var t=new URL(`bakery-BVAEkTeY.webp`,import.meta.url).href,n=new URL(`harbour-light-DRwJlCn2.webp`,import.meta.url).href,r=new URL(`paint-CBm2R34j.webp`,import.meta.url).href,le=new URL(`sea-DSwG1w29.webp`,import.meta.url).href,ue=new URL(`station-BpUYNfdn.webp`,import.meta.url).href,de=new URL(`still-D2NFJgyd.webp`,import.meta.url).href,et=new URL(`veil-BR7frErz.webp`,import.meta.url).href,tt=new URL(`wet-ofTDrm1H.webp`,import.meta.url).href,nt=new URL(`field-houses-BsWZGcik.webp`,import.meta.url).href,rt=new URL(`field-BNAA2CZd.webp`,import.meta.url).href,it=new URL(`bakery-BKgJe-9H.webp`,import.meta.url).href,at=new URL(`harbour-light-7iCuaNws.webp`,import.meta.url).href,ot=new URL(`paint-7LpQkXmt.webp`,import.meta.url).href,st=new URL(`sea-B2x3N1s3.webp`,import.meta.url).href,ct=new URL(`station-Cs8sObkK.webp`,import.meta.url).href,lt=new URL(`still-DMRf7tEm.webp`,import.meta.url).href,ut=new URL(`veil-BiMeoa4A.webp`,import.meta.url).href,dt=new URL(`wet-DSnQvtQw.webp`,import.meta.url).href,en=new URL(`pools-AuokXklw.webp`,import.meta.url).href,tn=new URL(`round-DUgdqjG1.webp`,import.meta.url).href,nn=new URL(`bakery-Cblli_s0.webp`,import.meta.url).href,rn=new URL(`harbour-light-Df84B-u3.webp`,import.meta.url).href,an=new URL(`paint-CcROU-qZ.webp`,import.meta.url).href,on=new URL(`sea-Des2Xb_j.webp`,import.meta.url).href,sn=new URL(`station-DIzQcd3h.webp`,import.meta.url).href,cn=new URL(`still-2Cacd-MJ.webp`,import.meta.url).href,ln=new URL(`veil-D-AKR2q0.webp`,import.meta.url).href,un=new URL(`wet-DH91tB4k.webp`,import.meta.url).href,dn=new URL(`town-B0g_CES0.glb`,import.meta.url).href,er=Object.assign({"./assets/desktop/bakery.webp":t,"./assets/desktop/harbour-light.webp":n,"./assets/desktop/paint.webp":r,"./assets/desktop/sea.webp":le,"./assets/desktop/station.webp":ue,"./assets/desktop/still.webp":de,"./assets/desktop/veil.webp":et,"./assets/desktop/wet.webp":tt,"./assets/field-houses.webp":nt,"./assets/field.webp":rt,"./assets/phone/bakery.webp":it,"./assets/phone/harbour-light.webp":at,"./assets/phone/paint.webp":ot,"./assets/phone/sea.webp":st,"./assets/phone/station.webp":ct,"./assets/phone/still.webp":lt,"./assets/phone/veil.webp":ut,"./assets/phone/wet.webp":dt,"./assets/pools.webp":en,"./assets/round.webp":tn,"./assets/sideways/bakery.webp":nn,"./assets/sideways/harbour-light.webp":rn,"./assets/sideways/paint.webp":an,"./assets/sideways/sea.webp":on,"./assets/sideways/station.webp":sn,"./assets/sideways/still.webp":cn,"./assets/sideways/veil.webp":ln,"./assets/sideways/wet.webp":un}),tr=[`still`,`paint`,`wet`,`sea`,`veil`,`bakery`,`station`,`harbour-light`],nr=[`pools`,`field`,`field-houses`,`round`],rr=new e;async function ir(e){let t=er[`./assets/${e}.webp`];if(!t)throw Error(`there is no picture ${e}`);let n=await rr.loadAsync(t);return n.minFilter=k,n.generateMipmaps=!1,n}async function ar(e,t=``){let n=await Promise.all(e.map(async e=>[e,await ir(t+e)]));return Object.fromEntries(n)}var or=e=>ar(tr,`${e}/`);async function sr(){let[e,{scene:t}]=await Promise.all([ar(nr),new ie().setMeshoptDecoder(y).loadAsync(dn)]);t.updateMatrixWorld();let n=e=>{let n=t.getObjectByName(e);if(!n?.isMesh)throw Error(`there is no ${e} in the town`);return n};return{pictures:e,still:n(`still`),pieces:n(`pieces`),feet:n(`feet`),ripple:function(e){let t=Array.from({length:14},(e,t)=>{let n=t*2.399963,r=1+t%5;return{x:Math.round(Math.cos(n)*r),y:Math.round(Math.sin(n)*r),at:t*1.7}}).filter(({x:e,y:t})=>e||t),n=new Uint8Array(32768);for(let r=0;r<e;r++)for(let i=0;i<e;i++){let[a,o]=[0,0];for(let{x:n,y:s,at:c}of t){let l=Math.cos((n*i+s*r)/e*2*Math.PI+c)/t.length,u=Math.hypot(n,s);a+=l*n/u,o+=l*s/u}n.set([128+a*300,128+o*300],(r*e+i)*2)}let r=new ae(n,e,e,o);return r.wrapS=r.wrapT=a,r.magFilter=k,r.minFilter=se,r.generateMipmaps=!0,r.needsUpdate=!0,r}(128)}}var D=Math.PI/180,O=([e,t,n])=>new _(e,n,-t);function cr({at:e,faces:t,lift:n,roll:r,length:i=1},a=new c){let o=new B().setFromEuler(new S(r*D,t*D,n*D,`YZX`));return a.compose(O(e),o,new _(i,1,1))}function lr({at:e,faces:t,lift:n},{x:r,y:i}){let[a,o]=[Math.cos(t*D),Math.sin(t*D)],s=Math.cos(n*D),c=(e,t)=>[e*s*a-t*o,e*s*o+t*a],[l,u]=c(r[0],i[0]);return{corner:[e[0]+l,e[1]+u],along:c(r[1]-r[0],0),across:c(0,i[1]-i[0])}}var ur=.075,b=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],dr=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],A=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n];function ei(e,{middle:t,right:n,up:r},i,a){let o=g(e,i,a),s=dr(n,r),c=A(e.at,t,-1),l=A(c,o,-b(c,s)/b(o,s)),[u,R]=[b(l,n)/b(n,n),b(l,r)/b(r,r)],S=Math.atan2(u,R)/(2*Math.PI);return{second:(S<0?S+1:S)*20,far:Math.hypot(u,R)}}function ti(e,{middle:t,right:n}){let[r,i]=C(e,t),[a,o]=C(e,A(t,n));return{x:r,y:i,reach:Math.hypot(a-r,o-i)}}function ni({middle:e,right:t,up:n,scale:r},i,a=new c){let[o,s]=[O(t).normalize(),O(n).normalize()],l=new _().crossVectors(o,s),u=i/20*2*Math.PI,R=o.clone().multiplyScalar(Math.sin(u)).addScaledVector(s,Math.cos(u)),S=new _().crossVectors(l,R);return a.makeBasis(R,l,S.negate()).scale(new _(r,r,r)).setPosition(O(e).addScaledVector(l,ur*r))}var ri=Math.PI/180;function j(e,t){return t>e?`phone`:t<500?`sideways`:`desktop`}var M={light:{half:.5,gamma:2.2,exposure:1.4,knee:.5,brightestLamp:4},feet:[`mill`,`signal`,`bridge`],pieces:[`tram`,`flour`,`sack`,`boat`,`crate`,`leaf`,`chain left`,`chain right`,`crane`,`rope`,`hook`,`sails`,`arm`,`hand`,`thread`,`screw`],halos:[{piece:`tram`,at:[1.03,0,.36],size:.75,rgb:[1,.558,.176],strength:1.5},{piece:`tram`,at:[-1.03,0,.36],size:.3,rgb:[1,.035,.018],strength:.8},{piece:`flour`,at:[.36,0,.79],size:.95,rgb:[1,.055,.36],strength:.9},{piece:`flour`,at:[.85,0,.36],size:.5,rgb:[1,.055,.36],strength:1.1},{piece:`boat`,at:[.4,0,1.17],size:.42,rgb:[.8,.95,1],strength:1},{piece:`boat`,at:[.36,.3,.6],size:.26,rgb:[1,.035,.018],strength:.9},{piece:`boat`,at:[.36,-.3,.6],size:.26,rgb:[.05,1,.35],strength:.8},{piece:`leaf`,at:[.75,-.62,0],size:.95,rgb:[.05,.85,.72],strength:.16},{piece:`crane`,at:[0,0,2.56],size:.34,rgb:[1,.035,.018],strength:.9},{piece:`crane`,at:[2.5839,0,2.22],size:.5,rgb:[1,.824,.664],strength:.9},{piece:`sails`,at:[0,.82,.17],size:.62,rgb:[1,.474,.116],strength:.13},{piece:`sails`,at:[0,-.17,.82],size:.62,rgb:[1,.474,.116],strength:.13},{piece:`sails`,at:[0,-.82,-.17],size:.62,rgb:[1,.474,.116],strength:.13},{piece:`sails`,at:[0,.17,-.82],size:.62,rgb:[1,.474,.116],strength:.13},{piece:`sails`,at:[.12,0,0],size:.35,rgb:[1,.397,.064],strength:.6},{piece:`arm`,at:[.62,0,0],size:.85,rgb:[1,.055,.36],strength:.42}],beams:[{piece:`tram`,at:[1.02,0,.36],to:[2.0188,0,.3101],shape:[1.9,.07,.42],rgb:[1,.7,.36],strength:.26},{piece:`flour`,at:[.84,0,.36],to:[1.8382,0,.3001],shape:[1.6,.06,.38],rgb:[1,.25,.5],strength:.3},{piece:`crane`,at:[2.5839,0,2.21],to:[2.5839,0,1.21],shape:[2.51,.045,.62],rgb:[1,.92,.78],strength:.34}],pools:{tram:{x:[-2.6,5.4],y:[-4,4]},flour:{x:[-2.6,4.4],y:[-3.5,3.5]},boat:{x:[-3,3],y:[-3,3]},crane:{x:[-2.6,4.4],y:[-3.5,3.5]},arm:{x:[-2.4,3.6],y:[-3,3]},crate:{x:[-.8,.8],y:[-.8,.8]}},field:{x:[-7.2,5.8],y:[-4,3.9]},views:{phone:{houses:{bakery:[.2656,.1915,.7539,.69],station:[.2562,.1955,.7539,.69],"harbour light":[0,.1995,.7406,.69]},screen:[390,844],plate:[640,1e3],at:[51.89,2.6,58.53],lookAt:[1.08,-.06,0],fov:13,dial:{middle:[10.08,1.8,1.843],right:[-.0326,1.6956,0],up:[-.9967,-.0191,1.372],scale:1.462},screw:{at:[10.39,-1.88,1.139],faces:28.6,size:1.35}},sideways:{houses:{bakery:[.1202,.2646,.6894,.7615],station:[.1287,.1854,.6862,.7875],"harbour light":[.0846,.401,.6862,.8979]},screen:[844,390],plate:[940,480],at:[9.75,-17.22,18.68],lookAt:[.98,1.58,0],fov:20,dial:{middle:[8.77,1.59,1.807],right:[1.6658,.0873,0],up:[-.0437,.8329,1.4446],scale:1.438},screw:{at:[7.1,-1.5,1.28],faces:28.6,size:1.5}},desktop:{houses:{bakery:[.1716,.3257,.6884,.7292],station:[.18,.2847,.6884,.8056],"harbour light":[.1733,.4771,.6884,.9431]},screen:[1280,800],plate:[1900,960],at:[5.36,-16.51,14.27],lookAt:[.78,1.87,0],fov:28,dial:{middle:[7.57,1.11,1.5355],right:[1.4466,-.1828,0],up:[.0858,.6791,1.2874],scale:1.257},screw:{at:[6.41,-3.16,.904],faces:28.6,size:1.1}}}};function ii(e,t){let{screen:n,at:r,lookAt:i,fov:a,plate:o,dial:s,screw:c,houses:l}=M.views[t];return{view:{...e.views[t],screen:n,at:r,lookAt:i,fov:a},plate:o,dial:s,post:c,houses:l}}var ai=.62,N=30,oi=2.399963;function si([e,t],n){let r=1+2.2*Math.exp(-n*7),i=1-Math.exp(-(n+.06)*6),a=[e,t,ai],o={place:a,rgb:[1,.7,.34],strength:14*r,off:2.6},s=[{...o,size:[.42,.13],turn:.35,streak:!0},{...o,size:[.28,.13],turn:.35+Math.PI/2,streak:!0},{place:a,size:[.28,.28],turn:0,streak:!1,rgb:[1,.57,.18],strength:3*r}];for(let n=0;n<N;n++){let r=n*7%N/N,a=Math.sqrt(1-r*r),o=(.35+.65*(n*11%N)/N)*i;s.push({place:[e+Math.cos(n*oi)*a*o,t+Math.sin(n*oi)*a*o,ai+r*o-.2*i*i],size:[.05,.05],turn:0,streak:!1,rgb:[1,.55,.16],strength:9})}return{flash:r,glows:s}}var P={blending:5,blendSrc:201,blendDst:203,transparent:!0,depthWrite:!1},ci={...P,blendDst:205},F=([e=0,t=0,n=0])=>[e,n,-t];function I(e,t){let n=new u,r=new z(2,2);n.index=r.index,n.setAttribute(`position`,r.getAttribute(`position`)),n.instanceCount=e;for(let[r,i]of Object.entries(t))n.setAttribute(r,new ce(new Float32Array(e*i),i));return n}function L(e,t,n,r){let i=e.getAttribute(t);i.array.set(r,n*i.itemSize),i.needsUpdate=!0}var d=e=>I(e,{centre:4,tint:4,shape:4});function p(e,t,n,{place:r,size:i,turn:a,streak:o,rgb:s,strength:c,off:l=.12}){L(e,`centre`,t,[...F(r),n]),L(e,`tint`,t,[...s.map(e=>e*c),l]),L(e,`shape`,t,[...i,a,+!!o])}var E=[`bakery`,`station`,`harbour light`],li={station:`tram`,bakery:`flour`,"harbour light":`boat`},V=.18,ui={seconds:.5,bright:.9},di=.5;function ea({served:e,end:t,calm:n}){let r=r=>{let i=li[r];return e[i]?1:t?.missing===i?n?di:V+(ui.bright-V)*Math.max(0,Math.sin(2*Math.PI*t.age/ui.seconds)):V};return{bakery:r(`bakery`),station:r(`station`),"harbour light":r(`harbour light`)}}var H={high:.16,seconds:.22,leans:6},U={wide:.022,perSecond:9},ta=[`tram`,`flour`,`boat`];function na({mill:e,crane:t},n){let r=e.sack===1,i=t.crate[2]<=0;switch(n){case`tram`:return[`tram`];case`flour`:return r?[`flour`,`sack`]:[`flour`];case`boat`:return i?[`boat`,`crate`]:[`boat`];case`bridge`:return[`leaf`,`chain left`,`chain right`];case`crane`:return i?[`crane`,`rope`,`hook`]:[`crane`,`rope`,`hook`,`crate`];case`mill`:return r?[`sails`]:[`sails`,`sack`];case`signal`:return[`arm`]}}function ra(e,{moment:t,seconds:n,strains:r,end:i,calm:a}){let o=te(e,t),s=(e,[n,r,i])=>{for(let a of na(t,e)){let[e,t,s]=o[a].at;o[a]={...o[a],at:[e+n,t+r,s+i]}}};if(!a)for(let e of r){let t=2*Math.PI*U.perSecond*n;s(e,[U.wide*Math.sin(t),U.wide*Math.cos(t*1.31),0])}return i?.crash?.parts.forEach((e,t)=>{if(!ta.includes(e))return;let n=Math.min(i.age/H.seconds,1);s(e,[0,0,n<1?H.high*Math.sin(n*Math.PI):0]),o[e]={...o[e],roll:H.leans*n*(t?-1:1)}}),o}var ia=.62,W=new _(0,-1,0),aa=5,oa={carried:34,home:28},sa=.42,G=.5,K=(e,t,n,r=1)=>new c().compose(e,t,new _(n,n*r,n)),{half:ca,gamma:la,exposure:ua,knee:v,brightestLamp:da}=M.light,J=e=>e.toFixed(5),Y=`
uniform vec2 screen;
uniform vec2 plate;

/** Where this pixel lies on the pictures that were baked from the game's camera. */
vec2 onPlate() {
  return 0.5 + (gl_FragCoord.xy / screen - 0.5) * plate;
}

vec3 lightOf(vec3 code) {
  // smoothing of edges reads a corner's light a little outside its triangle, where it can fall below nothing
  vec3 p = pow(max(code, 0.0), vec3(${J(la)}));
  return ${J(ca)} * p / max(1.0 - p, 0.08);
}

vec3 shoulder(vec3 x) {
  const float room = ${J(1-v)};
  return mix(x, ${J(v)} + room * (1.0 - exp((${J(v)} - x) / (room * 1.7))), step(${J(v)}, x));
}

/** looks/night-lanterns/develop.py does the same to the drawn picture. */
vec3 developed(vec3 rgb) {
  rgb = max(rgb, 0.0) * ${J(ua)};
  float dark = exp(-dot(rgb, vec3(0.2126, 0.7152, 0.0722)) * 14.0);
  rgb = rgb * (1.0 + dark * vec3(-0.08, 0.0, 0.12)) + dark * vec3(0.0, 0.0006, 0.0030);
  vec2 off = abs(gl_FragCoord.xy / screen * 2.0 - 1.0);
  rgb *= 1.0 - 0.13 * dot(off * off * off, vec2(1.0));
  float top = max(max(rgb.r, rgb.g), max(rgb.b, 1e-5));
  rgb = 0.72 * rgb * (shoulder(vec3(top)).r / top) + 0.28 * shoulder(rgb);
  rgb = mix(rgb * 12.92, 1.055 * pow(max(rgb, 1e-5), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, rgb));
  float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  return rgb + (grain - 0.5) / 255.0;
}
`,X=`
/** Where it crashed, on the ground, and how much of the light is gone. */
uniform vec3 hush;

float hushed(vec3 at) {
  // the dial and the screw stand further out than the town
  float town = step(-0.34, at.y) * step(at.x, 6.1);
  return 1.0 - hush.z * town * smoothstep(1.3, 3.8, distance(vec2(at.x, -at.z), hush.xy));
}
`,eo=`
uniform vec4 spark;
uniform vec4 cold;

uniform sampler2D plan;
uniform vec4 field;

vec4 thrownOn(vec3 at, vec3 normal) {
  vec2 under = vec2(at.x, -at.z) + vec2(normal.x, -normal.z) * 0.30;
  vec4 seen = texture2D(plan, (under - field.xy) / field.zw);
  float high = max(at.y, 0.0);
  // the quay's edge keeps the light of the street off its own wall
  float falls = exp(-high * 1.3 + min(at.y, 0.0) * 9.0 * (1.0 - abs(normal.y))) * mix(0.75, 1.0, abs(normal.y));
  return vec4(seen.rgb * falls, mix(1.0, seen.a, exp(-high * 5.0) * max(normal.y, 0.0)));
}

vec3 bulb(vec4 lamp, vec3 rgb, float fades, vec3 at, vec3 normal) {
  vec3 way = lamp.xyz - at;
  float far2 = dot(way, way);
  return rgb * lamp.w * max(dot(normal, way * inversesqrt(far2 + 1e-4)), 0.0) / (far2 + 0.05) * exp(-far2 * fades);
}

/** The flash of a crash, and the cold light of the screw. */
vec3 suddenOn(vec3 at, vec3 normal) {
  return bulb(spark, vec3(1.0, 0.70, 0.36), 0.0, at, normal) + bulb(cold, vec3(0.42, 0.68, 1.0), 1.2, at, normal);
}
`,to=`
varying vec3 at;
varying vec3 up;
void main() {
  vec4 place = modelMatrix * vec4(position, 1.0);
  at = place.xyz;
  up = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * place;
}
`,no=`
/** What still water and wet stone give back at the angle of this camera. */
const float WATER = 0.14;
const float WET_STONE = 0.05;
/** The sea past the edge of the baked picture. */
const vec3 FAR_SEA = vec3(0.0016, 0.0050, 0.0170);
varying vec3 at;
varying vec3 up;
uniform sampler2D still;
uniform sampler2D paint;
uniform sampler2D wet;
uniform sampler2D sea;
uniform sampler2D veil;
uniform sampler2D houseLight[${E.length}];
uniform vec4 houseRect[${E.length}];
uniform float burns[${E.length}];
uniform sampler2D mirror;
uniform sampler2D ripple;
uniform float seconds;
uniform float seaShift;
/** The camera's way over the ground, as three.js counts x and z. */
uniform vec2 ahead;
${Y}
${X}
${eo}

vec3 houseAt(sampler2D light, vec4 rect, vec2 uv, float burn) {
  vec2 own = (vec2(uv.x, 1.0 - uv.y) - rect.xy) / (rect.zw - rect.xy);
  // the picture ends where the light is nearly gone, and a beam's last glimmer must not end in a straight line
  vec2 inside = smoothstep(0.0, 0.08, own) * smoothstep(0.0, 0.08, 1.0 - own);
  return lightOf(texture2D(light, vec2(own.x, 1.0 - own.y)).rgb) * (inside.x * inside.y * burn);
}

void main() {
  vec2 uv = gl_FragCoord.xy / screen;
  vec2 baked = onPlate();
  vec4 skin = texture2D(wet, baked);
  // sideways a wave bends what it mirrors by the same part of a metre in every window
  vec2 bends = vec2(screen.y / screen.x, 1.0);
  vec2 right = vec2(-ahead.y, ahead.x);
  vec2 edge = min(baked, 1.0 - baked);
  float onPicture = smoothstep(0.0, 0.05, min(edge.x, edge.y));
  vec3 houses = houseAt(houseLight[0], houseRect[0], baked, burns[0])
    + houseAt(houseLight[1], houseRect[1], baked, burns[1])
    + houseAt(houseLight[2], houseRect[2], baked, burns[2]);

  if (skin.a < 0.5) {
    // long across the view and short along it, as small waves look from here
    vec2 on = vec2(dot(at.xz, right) * 0.75, dot(at.xz, ahead) * 1.5);
    vec2 wave = (texture2D(ripple, on * 0.31 + seconds * vec2(0.010, 0.017)).rg - 0.5) * 0.4
      + (texture2D(ripple, on * 1.7 - seconds * vec2(0.021, 0.013)).rg - 0.5) * 0.9
      + (texture2D(ripple, on * 4.7 + seconds * vec2(0.031, 0.022)).rg - 0.5) * 1.3;
    vec2 bent = wave * vec2(0.0065, 0.026) * bends;
    vec3 water = lightOf(texture2D(sea, baked + bent * plate).rgb) + lightOf(texture2D(veil, baked).rgb) + houses;
    water = mix(FAR_SEA, water, onPicture);
    vec4 seen = texture2D(mirror, uv + bent + vec2(0.0, seaShift));
    gl_FragColor = vec4(developed(mix(water, seen.rgb * 0.48, seen.a * 0.8)), 1.0);
    return;
  }

  vec3 light = mix(FAR_SEA, lightOf(texture2D(still, baked).rgb) + houses, onPicture) * hushed(at);
  vec3 paints = texture2D(paint, baked).rgb;
  vec4 thrown = thrownOn(at, up);
  light = light * thrown.a + paints * paints * (thrown.rgb + suddenOn(at, up));
  if (up.y > 0.9 && abs(at.y) < 0.05) {
    // a puddle mirrors sharply, and a wet stone only smears what stands behind it
    float puddle = smoothstep(0.25, 0.75, skin.r);
    vec2 tilt = skin.gb * 2.0 - 1.0;
    vec2 leans = vec2(tilt.x * right.x - tilt.y * right.y, tilt.y * ahead.y - tilt.x * ahead.x);
    vec4 seen = texture2D(mirror, uv + leans * vec2(0.014, 0.09) * bends, mix(4.2, 0.0, puddle));
    light = light * (1.0 - seen.a * mix(0.05, 0.45, puddle)) + seen.rgb * mix(WET_STONE, WATER, puddle);
  }
  gl_FragColor = vec4(developed(light), 1.0);
}
`,Z=M.pieces.length+1,ro=`
attribute vec4 _paint;
attribute vec4 _light;
attribute vec4 _kind;
uniform mat4 pieces[${Z}];
uniform float flip;
varying vec3 at;
varying vec3 up;
varying vec4 paint;
varying vec4 own;
varying vec3 kind;
/** From the middle of the screw to here, and the way the screw points. Nothing for every other piece. */
varying vec3 fromAxis;
varying vec3 axis;
void main() {
  int piece = int(_kind.x * 255.0 + 0.5);
  vec4 place = pieces[piece] * modelMatrix * vec4(position, 1.0);
  at = place.xyz;
  fromAxis = (${[`screw`,`thread`].map(e=>`piece == ${M.pieces.indexOf(e)}`).join(` || `)}) ? at - pieces[piece][3].xyz : vec3(0.0);
  axis = pieces[piece][1].xyz;
  up = mat3(pieces[piece]) * mat3(modelMatrix) * normal;
  place.y *= flip;
  paint = _paint;
  own = _light;
  kind = _kind.yzw;
  gl_Position = projectionMatrix * viewMatrix * place;
}
`,io=`
varying vec3 at;
varying vec3 up;
varying vec4 paint;
varying vec4 own;
varying vec3 kind;
varying vec3 fromAxis;
varying vec3 axis;
uniform sampler2D lamplight;
uniform sampler2D houseField;
uniform sampler2D around;
uniform vec4 lampField;
uniform float burns[${E.length}];
${Y}
${X}
${eo}

/** A side that faces a lamp gets less than the ground under it. */
const float OTHERS = 0.6;
const vec3 SKY = vec3(0.020, 0.075, 0.250);
/** What all the lamps together send up from the streets, to things that hang too high for any one of them. */
const vec3 STREETS = vec3(0.34, 0.17, 0.10);
const vec3 MOONLIGHT = vec3(0.052, 0.076, 0.115);
const vec3 MOON = normalize(vec3(-0.62, 0.72, -0.52));

vec3 reflected(vec3 way) {
  vec2 uv = vec2(0.5 + atan(way.z, way.x) / 6.2831853, 1.0 - acos(clamp(way.y, -1.0, 1.0)) / 3.14159265);
  return lightOf(texture2D(around, uv).rgb);
}

/** Steel from a lathe, under a strip lamp at its left, a lit town at its right and a black sky over it. */
vec3 steel(vec3 n, vec3 eye, vec3 between) {
  vec3 up = normalize(axis);
  float high = dot(fromAxis, up);
  // fine rings round the axis draw the light on the flat out into a bow tie
  vec3 lamp = cross(up, normalize(cross(eye, up) + 0.5 * between));
  float along = dot(normalize(cross(up, fromAxis)), normalize(lamp));
  float top = 0.26 + 1.15 * pow(along * along, 4.0);
  // a thread is a stack of thin discs, but shines like the rod that it was cut from
  vec3 faces = high < 0.0 ? normalize(fromAxis - up * high) : n;
  float across = dot(faces, normalize(cross(eye, up)));
  float strip = exp(-pow((across + 0.52) / 0.20, 2.0)) + 0.28 * exp(-pow((across - 0.30) / 0.16, 2.0));
  vec3 town = vec3(1.0, 0.45, 0.12) * 0.34 * exp(-pow((across - 0.78) / 0.16, 2.0));
  float over = dot(n, up);
  vec3 sides = (vec3(0.05 + strip) + town) * smoothstep(-0.9, 0.6, over);
  return mix(sides, vec3(top), high < 0.0 ? 0.0 : smoothstep(0.80, 0.95, over));
}

void main() {
  vec3 colour = paint.rgb * paint.rgb;
  float shines = kind.x * kind.x * ${J(da)};
  vec3 light = colour * shines;
#ifdef MIRRORED
  // the boat's keel, and a screw that is drawn close to the eye
  if (at.y < -0.36 || at.y > 4.5) discard;
  // what hangs high would lie on the stones as brightly as a thing that stands there
  light *= mix(1.0, 2.4, kind.z) * exp(-max(at.y - 1.3, 0.0) * 1.8);
#endif
  if (kind.z < 0.5) {
#ifdef MIRRORED
    vec3 n = normalize(up);
#else
    vec3 n = normalize(gl_FrontFacing ? up : -up);
#endif
    vec2 on = (vec2(at.x, -at.z) + vec2(n.x, -n.z) * 0.25 - lampField.xy) / lampField.zw;
    vec3 houses = texture2D(houseField, on).rgb;
    vec3 near = lightOf(texture2D(lamplight, on).rgb);
    near += vec3(1.0, 0.46, 0.13) * dot(lightOf(houses), vec3(burns[0], burns[1], burns[2]));
    near *= exp(-max(at.y - 0.5, 0.0) * 0.9) * (0.62 + 0.38 * n.y);
    vec3 falls = lightOf(own.rgb) + near + SKY * own.a * (0.6 + 0.4 * n.y) + MOONLIGHT * max(dot(n, MOON), 0.0) * own.a;
    falls += STREETS * smoothstep(0.7, 1.8, at.y) * (0.75 - 0.25 * n.y);
    falls += suddenOn(at, n);
#ifndef MIRRORED
    vec4 thrown = thrownOn(at, n);
    falls += thrown.rgb * thrown.a * OTHERS;
    near += thrown.rgb * thrown.a * OTHERS;
#endif
    vec3 eye = normalize(at - cameraPosition);
    float edge = pow(1.0 - max(dot(n, -eye), 0.0), 5.0);
    vec3 seen = reflected(reflect(eye, n));
    // bare metal shines with the lamps that hang on it, most of all where it leans back to the eye
    vec3 between = normalize(vec3(0.0, 1.0, 0.0) - eye);
    vec3 shine = vec3(0.12 + 1.1 * pow(max(dot(n, between), 0.0), 8.0));
    if (dot(fromAxis, fromAxis) > 0.0) {
      shine = steel(n, eye, between);
      seen *= 0.4;
      near = vec3(0.0);
    }
    light += colour * lightOf(own.rgb) * paint.a * shine;
    // worn metal takes the light of the lamps round it, and not only their picture
    light += colour * near * paint.a * 1.8;
    light += colour * falls * (1.0 - paint.a) + seen * mix(vec3(kind.y * (0.04 + 0.5 * edge)), colour, paint.a);
  }
  light *= hushed(at);
#ifdef MIRRORED
  gl_FragColor = vec4(light, 1.0);
#else
  gl_FragColor = vec4(developed(light), 1.0);
#endif
}
`,ao=`
attribute vec4 centre;
attribute vec4 tint;
attribute vec4 shape;
uniform mat4 pieces[${Z}];
varying vec2 uv2;
varying vec3 rgb;
varying float streak;
${X}
void main() {
  vec4 place = pieces[int(centre.w + 0.5)] * vec4(centre.xyz, 1.0);
  rgb = tint.rgb * hushed(place.xyz);
  place.xyz += normalize(cameraPosition - place.xyz) * tint.a;
  vec4 seen = viewMatrix * place;
  float c = cos(shape.z);
  float s = sin(shape.z);
  vec2 off = position.xy * shape.xy;
  seen.xy += vec2(off.x * c - off.y * s, off.x * s + off.y * c);
  uv2 = position.xy;
  streak = shape.w;
  gl_Position = projectionMatrix * seen;
}
`,oo=`
varying vec2 uv2;
varying vec3 rgb;
varying float streak;
${Y}
void main() {
  float r = length(uv2);
  float soft = max(1.0 - r, 0.0);
  float amount = soft * soft * soft * (0.45 + 0.012 / (r * r + 0.02));
  float along = max(1.0 - abs(uv2.x), 0.0);
  // a ray is a thin blade: broad at its root and sharp at its end
  amount = mix(amount, exp(-uv2.y * uv2.y * 26.0 / (along * along + 0.004)) * along * along, streak);
  vec3 light = developed(rgb * amount) - developed(vec3(0.0));
  gl_FragColor = vec4(light, 1.0);
}
`,so=`
attribute vec4 start;
attribute vec4 way;
attribute vec4 shape;
attribute vec3 tint;
uniform mat4 pieces[${Z}];
varying vec3 at;
varying vec3 out2;
varying vec4 rgbAlong;
${X}
void main() {
  mat4 piece = pieces[int(start.w + 0.5)];
  vec3 x = way.xyz;
  vec3 y = normalize(cross(vec3(0.0, abs(x.y) > 0.9 ? 0.0 : 1.0, abs(x.y) > 0.9 ? 1.0 : 0.0), x));
  vec3 z = cross(x, y);
  float wide = mix(shape.y, shape.z, position.x);
  vec3 round2 = y * position.y + z * position.z;
  vec4 place = piece * vec4(start.xyz + x * position.x * shape.x + round2 * wide, 1.0);
  at = place.xyz;
  out2 = mat3(piece) * round2;
  rgbAlong = vec4(tint * way.w * hushed(at), position.x);
  gl_Position = projectionMatrix * viewMatrix * place;
}
`,co=`
varying vec3 at;
varying vec3 out2;
varying vec4 rgbAlong;
${Y}
void main() {
  float u = rgbAlong.w;
  float middle = pow(abs(dot(normalize(out2), normalize(cameraPosition - at))), 2.6);
  float fade = pow(max(1.0 - u, 0.0), 2.4) / (1.0 + 3.0 * u) * smoothstep(0.0, 0.03, u);
  gl_FragColor = vec4(developed(rgbAlong.rgb * (middle * fade)) - developed(vec3(0.0)), 1.0);
}
`,lo=`
varying vec2 on;
void main() {
  on = position.xy;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,uo=`
varying vec2 on;
uniform sampler2D still;
uniform float seconds;
uniform vec2 marks;
${Y}
vec2 wayTo(float mark) {
  float a = mark / ${J(20)} * 6.2831853;
  return vec2(sin(a), cos(a));
}

/** Four rays, the long two a little turned, as the spark in the town has them. */
float star(vec2 p) {
  const float TURN = 0.35;
  vec2 q = abs(mat2(cos(TURN), -sin(TURN), sin(TURN), cos(TURN)) * p);
  float ray = max(0.24 * max(1.0 - q.x / 0.78, 0.0) - q.y, 0.24 * max(1.0 - q.y / 0.62, 0.0) - q.x);
  return smoothstep(-0.02, 0.05, ray);
}

void main() {
  float far = length(on);
  float turn = fract(atan(on.x, on.y) / 6.2831853);
  vec3 light = lightOf(texture2D(still, onPlate()).rgb);
  vec3 glass = mix(vec3(0.62, 0.115, 0.004), vec3(1.42, 0.62, 0.075), 1.0 - smoothstep(0.0, 1.22, far * 1.16));
  float ink = clamp(light.r / glass.r, 0.0, 1.0);
  float band = step(0.80, far) * step(far, 0.985) * step(turn, seconds / ${J(20)});
  vec3 done = mix(light, vec3(0.60, 0.030, 0.003) * ink, band);
  float seen = band;
  if (marks.x >= 0.0) {
    // the star of the crash on a red lamp, in a dark collar that parts it from the red band
    vec2 from = (on - ${J(1)} * wayTo(marks.x)) / ${J(.182)};
    float out2 = length(from);
    float soft = fwidth(out2);
    float glow = 0.75 * exp(-max(out2 - 1.0, 0.0) * 4.5) * (1.0 - smoothstep(1.5, 2.0, out2));
    done = mix(done, vec3(1.5, 0.05, 0.025), glow);
    seen = max(seen, glow);
    float lamp = 1.0 - smoothstep(0.80 - soft, 0.80 + soft, out2);
    vec3 red = vec3(1.7, 0.045, 0.030) * (1.15 - 0.5 * out2 * out2);
    red = mix(red, vec3(3.0, 2.4, 1.6), star(from));
    float collar = 1.0 - smoothstep(1.0 - soft, 1.0 + soft, out2);
    done = mix(done, mix(vec3(0.006, 0.004, 0.008), red, lamp), collar);
    seen = max(seen, collar);
  }
  if (marks.y >= 0.0) {
    float bead = 1.0 - smoothstep(0.052, 0.062, distance(on, 1.045 * wayTo(marks.y)));
    done = mix(done, vec3(0.7, 1.5, 2.6), bead);
    seen = max(seen, bead);
  }
  if (seen < 0.01) discard;
  gl_FragColor = vec4(developed(done), seen);
}
`,es=`
attribute vec2 corner;
attribute vec4 sides;
attribute vec4 tile;
uniform vec4 field;
varying vec2 uv2;
varying vec2 power;
void main() {
  vec2 share = position.xy * 0.5 + 0.5;
  vec2 on = corner + sides.xy * share.x + sides.zw * share.y;
  uv2 = (tile.xy + share) / vec2(3.0, 2.0);
  power = tile.zw;
  gl_Position = vec4((on - field.xy) / field.zw * 2.0 - 1.0, 0.0, 1.0);
}
`,ts=`
varying vec2 uv2;
varying vec2 power;
uniform sampler2D pools;
${Y}
void main() {
  vec4 seen = texture2D(pools, uv2);
  gl_FragColor = vec4(lightOf(seen.rgb) * power.x, mix(1.0, seen.a, power.y));
}
`,ns=`
attribute vec4 _kind;
uniform mat4 pieces[${Z}];
uniform float chosen[${Z+M.feet.length}];
void main() {
  int which = int(_kind.x * 255.0 + 0.5);
  vec4 place = pieces[min(which, ${Z-1})] * modelMatrix * vec4(position, 1.0);
  gl_Position = chosen[which] > 0.5 ? projectionMatrix * viewMatrix * place : vec4(2.0, 2.0, 2.0, 1.0);
}
`,rs=`
void main() {
  gl_FragColor = vec4(1.0);
}
`,is=`
varying vec2 uv2;
void main() {
  uv2 = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,as=`
varying vec2 uv2;
uniform sampler2D chosenMask;
uniform vec2 screen;
uniform float pixel;
void main() {
  float here = texture2D(chosenMask, uv2).r;
  float near = 0.0;
  float wide = 0.0;
  for (int i = 0; i < 12; i++) {
    float a = float(i) * 0.5235988;
    vec2 way = vec2(cos(a), sin(a)) * pixel / screen;
    near = max(near, texture2D(chosenMask, uv2 + way * 2.2).r);
    wide += texture2D(chosenMask, uv2 + way * 6.5).r / 12.0;
  }
  float edge = (1.0 - here) * (near * 0.95 + wide * 0.55) + here * 0.10;
  gl_FragColor = vec4(vec3(0.72, 0.88, 1.0) * min(edge, 1.0), 1.0);
}
`,os=`
attribute vec4 centre;
attribute vec2 kind;
uniform vec2 screen;
uniform float pixel;
varying vec2 on;
varying float strain;
varying float wide;
void main() {
  on = position.xy * 1.5;
  strain = kind.x;
  wide = kind.y;
  // on the same pixels, but nearer than every roof and further off than the screw in the hand, see CLOSE in screw.ts
  vec3 seen = (viewMatrix * vec4(centre.xyz, 1.0)).xyz;
  gl_Position = projectionMatrix * vec4(seen * 0.65, 1.0);
  // the strokes stand over the hole and not on it
  vec2 off = on * wide * 0.5 + vec2(0.0, strain * wide * 0.62);
  gl_Position.xy += off * pixel * 2.0 / screen * gl_Position.w;
}
`,ss=`
varying vec2 on;
varying float strain;
varying float wide;

float stroke(vec2 p, float turn) {
  vec2 way = vec2(sin(turn), cos(turn));
  vec2 from = p - way * 0.18 + vec2(0.0, 0.55);
  return distance(from, way * clamp(dot(from, way), 0.25, 0.95));
}

void main() {
  float soft = 1.6 / wide;
  vec4 sign;
  if (strain > 0.5) {
    float far = min(stroke(on, 0.0), min(stroke(on, 0.62), stroke(on, -0.62)));
    float core = 1.0 - smoothstep(0.075, 0.075 + soft, far);
    float rim = 1.0 - smoothstep(0.15, 0.15 + soft * 2.0, far);
    sign = vec4(mix(vec3(0.05, 0.03, 0.05), vec3(1.0, 0.86, 0.52), core), rim * mix(0.75, 1.0, core));
  } else {
    float far = length(on);
    float ring = smoothstep(0.62 - soft, 0.62, far) * (1.0 - smoothstep(0.96, 0.96 + soft, far));
    float glow = exp(-max(far - 0.96, 0.0) * 5.5) * 0.45;
    float dark = 1.0 - smoothstep(0.64, 0.64 + soft, far);
    vec3 rgb = mix(vec3(0.35, 0.62, 1.0), vec3(0.93, 0.98, 1.0), ring);
    sign = vec4(mix(rgb, vec3(0.01, 0.02, 0.06), dark), max(max(ring, dark * 0.92), glow * step(0.96, far)));
  }
  sign.a *= 1.0 - smoothstep(1.35, 1.5, max(abs(on.x), abs(on.y)));
  if (sign.a < 0.004) discard;
  gl_FragColor = sign;
}
`,cs=`
varying vec2 on;
void main() {
  on = uv * 2.0 - 1.0;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,ls=`
varying vec2 on;
void main() {
  vec2 p = vec2(on.x, abs(on.y));
  // an arrow head of two strokes that meet at the front
  vec2 way = normalize(vec2(-0.62, 0.78));
  vec2 from = p - vec2(0.34, 0.0);
  float far = distance(from, way * clamp(dot(from, way), 0.0, 0.62));
  float core = 1.0 - smoothstep(0.085, 0.14, far);
  float glow = exp(-far * 7.0) * (1.0 - smoothstep(0.75, 1.0, length(on)));
  gl_FragColor = vec4(vec3(1.0, 0.24, 0.62) * (core * 0.95 + glow * 0.5) + vec3(0.25) * core, 1.0);
}
`,us=`
varying vec2 on;
uniform float power;
void main() {
  float far = abs(length(on) - 0.74);
  float core = 1.0 - smoothstep(0.022, 0.036, far);
  float glow = exp(-far * 13.0) * (1.0 - smoothstep(0.86, 1.0, length(on)));
  vec3 light = vec3(1.0, 0.115, 0.075) * core + vec3(0.85, 0.05, 0.03) * glow * 0.55;
  gl_FragColor = vec4(light, core * 0.94) * power;
}
`,ds={usual:20,lit:28},ec=44,tc=[1.35,1.95,2.55,3.15,3.75];function nc(e,{moment:t,holes:n,lit:r,strains:i}){let a=h(e,t),o=n?Object.keys(a):[];return[...i.map(e=>({kind:`strain`,at:a[e],size:ec})),...o.map(e=>({kind:`hole`,at:a[e],size:e===r?ds.lit:ds.usual}))]}var Q=M.pieces,rc=M.feet,ic={x:[-9,8],y:[-6,6],pixels:[544,384]},ac=[`tram`,`flour`,`boat`,`crane`,`arm`,`crate`],oc=-.35,sc=1+.364,cc=.62,lc=1.75,uc={by:.55,seconds:.25},m=e=>Q.indexOf(e),dc=Q.length,el=(e,t)=>new w(e[0],t[0],e[1]-e[0],t[1]-t[0]),tl=class{#e;#t;#n=new q;#r=new q;#i=new q;#a=new q;#o=new ne;#s=new x(...ic.pixels,{type:i,depthBuffer:!1});#c=new x(8,8,{type:i,generateMipmaps:!0,minFilter:se,magFilter:k});#l=new x(8,8,{depthBuffer:!1,samples:4});#u=[...Q,`the town`].map(()=>new c);#d={screen:{value:new $},plate:{value:new $(1,1)},pixel:{value:1},ahead:{value:new $},pieces:{value:this.#u},plan:{value:this.#s.texture},field:{value:el(ic.x,ic.y)},burns:{value:E.map(()=>0)},seconds:{value:0},marks:{value:new $(-1,-1)},hush:{value:new _},spark:{value:new w},cold:{value:new w},seaShift:{value:0},chosen:{value:[...Q,`the town`,...rc].map(()=>0)},chosenMask:{value:this.#l.texture},power:{value:1},still:{value:null},paint:{value:null},wet:{value:null},sea:{value:null},veil:{value:null},houseLight:{value:[]},houseRect:{value:E.map(()=>new w)}};#f=I(ac.length,{corner:2,sides:4,tile:4});#p=I(14,{centre:4,kind:2});#m;#h;#g;#_=new T;#v;#y;#b;#x;constructor(e,t,n){this.#t=e,this.#e=n;let{pictures:r,ripple:i}=t,a=(e,t,{uniforms:n={},...r}={})=>new s({vertexShader:e,fragmentShader:t,uniforms:{...this.#d,...n},...r}),o=a(to,no,{uniforms:{mirror:{value:this.#c.texture},ripple:{value:i}}}),c=new l(new z(400,400).rotateX(-Math.PI/2),o);c.position.y=oc,t.still.material=o;let u=e=>a(ro,io,{defines:e?{MIRRORED:``}:{},side:+!!e,uniforms:{flip:{value:e?-1:1},lamplight:{value:r.field},houseField:{value:r[`field-houses`]},around:{value:r.round},lampField:{value:el(M.field.x,M.field.y)}}}),R=({geometry:e,matrixWorld:t},n)=>{let r=new l(e,n);return r.matrix.copy(t),r.matrixAutoUpdate=!1,r};t.pieces.material=u(!1),this.#r.add(R(t.pieces,u(!0)));let S=a(ns,rs,{side:2,depthTest:!1});this.#a.add(R(t.pieces,S),R(t.feet,S));let $=(e,t,n)=>new l(e,a(t,n,{side:2,...P})),h=e=>$(e,ao,oo);this.#h=h(d(si([0,0],0).glows.length)),this.#g=h(d(1)),this.#m=new l(new z(2*sc,2*sc),a(lo,uo,{transparent:!0,depthWrite:!1})),this.#m.matrixAutoUpdate=!1;let g=a(cs,ls,P),ee=new z(cc,cc).rotateX(-Math.PI/2),y=t=>{let n=function(e,t){let n=e.movers.flour.routes[t===`quay`?0:1];if(!n)throw Error(`the flour cart has no ${t} way`);return tc.map(e=>oe(n.path,e))}(e,t).map(({at:[e,t],faces:n})=>{let r=new l(ee,g);return r.position.copy(O([e,t,.03])),r.rotation.y=n*Math.PI/180,r});return new T().add(...n)};this.#y={quay:y(`quay`),west:y(`west`)};let k=new z(2*lc,2*lc).rotateX(-Math.PI/2);for(let[e,t]of[[.85,!0],[.22,!1]])this.#_.add(new l(k,a(cs,us,{...ci,depthTest:t,uniforms:{power:{value:e}}})));this.#v=new l(new z(2,2),a(is,as,{...P,depthTest:!1}));let te=new l(this.#p,a(os,ss,{transparent:!0,depthWrite:!1})),ne=function(e,t){let[n,r]=[12,28],i=[],a=[];for(let e=0;e<=n;e++)for(let t=0;t<=r;t++){let o=t/r*2*Math.PI;i.push(e/n,Math.cos(o),Math.sin(o));let s=e*(r+1)+t;e<n&&t<r&&a.push(s,s+1,s+r+1,s+1,s+r+2,s+r+1)}let o=I(e.length,{start:4,way:4,shape:4,tint:3});return o.setAttribute(`position`,new f(new Float32Array(i),3)),o.setIndex(a),e.forEach(({piece:e,at:n,to:r,shape:i,rgb:a,strength:s},c)=>{let[l,u]=[new _(...F(n)),new _(...F(r))];L(o,`start`,c,[...l.toArray(),t(e)]),L(o,`way`,c,[...u.sub(l).normalize().toArray(),s]),L(o,`shape`,c,[...i,0]),L(o,`tint`,c,a)}),o}(M.beams,m),x=[c,t.still,t.pieces,this.#m,this.#y.quay,this.#y.west,this.#_,$(ne,so,co),h(function(){let e=d(M.halos.length);return M.halos.forEach(({piece:t,at:n,size:r,rgb:i,strength:a},o)=>{let s=t===`leaf`?(e=>.12+e)(r):void 0,c={place:n,size:[r,r],turn:0,streak:!1,rgb:i,strength:a,off:s};p(e,o,m(t),c)}),e}()),this.#h,this.#v,te,this.#g];x.forEach((e,t)=>{e.traverse(e=>{e.renderOrder=t})}),this.#n.add(...x),this.#i.add(new l(this.#f,a(es,ts,{uniforms:{pools:{value:r.pools}},depthTest:!1,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:204})));for(let e of[this.#n,this.#r,this.#i,this.#a])e.traverse(e=>{e.frustumCulled=!1})}stand(e,t){this.#x=e;let n=this.#d;for(let e of[`still`,`paint`,`wet`,`sea`,`veil`])n[e].value=t[e];n.houseLight.value=E.map(e=>t[e===`harbour light`?`harbour-light`:e]),E.forEach((t,r)=>{n.houseRect.value[r]?.set(...e.houses[t])});let{at:r,lookAt:i}=e.view;n.ahead.value.set(i[0]-r[0],r[1]-i[1]).normalize();let{dial:a}=e,[o,s]=[O(a.right),O(a.up)],c=o.clone().cross(s).normalize();this.#m.matrix.makeBasis(o,s,c).setPosition(O(a.middle))}fit(e,t){this.#b=e;let n=this.#d,r=this.#e.getDrawingBufferSize(n.screen.value),[i,a]=[Math.ceil(r.x/2),Math.ceil(r.y/2)];this.#c.setSize(i,a),this.#l.setSize(i,a),n.plate.value.set(...t),n.pixel.value=r.y/e.screen[1]*Math.max(e.screen[1]/this.#x.view.screen[1],1);let[,o]=C(e,[0,0,0]),[,s]=C(e,[0,0,2*oc]);n.seaShift.value=(s-o)/e.screen[1]}show(e){let{moment:t,seconds:n,marks:r,screw:i,lit:a,way:o,end:s,calm:c}=e,l=ra(this.#t,e),u=h(this.#t,t),{head:R,thread:S}=function(e,t,n,r){if(n.on===`table`){let e=new B().setFromAxisAngle(W,-t.faces*Math.PI/180),n=K(O(t.at),e,t.size);return{head:n,thread:n}}let i=O(e.at),a=O(e.lookAt).sub(i),o=n.on===`finger`?O(g(e,n.x,n.y)).setLength(a.length()*G):O(r(n.part)).sub(i).multiplyScalar(G);a.normalize();let s=2*Math.tan(e.fov*Math.PI/360)*o.dot(a)/e.screen[1],c=a.addScaledVector(W,.7).normalize(),l=n.on===`finger`?0:n.turned,u=(n.on===`finger`?oa.carried*s:Math.max(oa.home*s,sa*G))/ia,R=new B().setFromUnitVectors(W,c).multiply(new B().setFromAxisAngle(W,l*aa*2*Math.PI)),S=Math.max(1-l,.001),T=o.add(i).addScaledVector(c,-.94*S*u);return{head:K(T,R,u),thread:K(T,R,u,S)}}(this.#b,this.#x.post,i,e=>u[e]);Q.forEach((e,t)=>{let r=this.#u[t];e===`hand`?ni(this.#x.dial,n,r):e===`screw`?r.copy(R):e===`thread`?r.copy(S):cr(l[e],r)});let T=this.#d;T.seconds.value=n,T.marks.value.set(r.crash??-1,r.screw??-1);let $=ea(e);T.burns.value=E.map(e=>$[e]),this.#S(i,i.on===`part`?u[i.part]:void 0),this.#C(e),this.#y.quay.visible=o===`quay`,this.#y.west.visible=o===`west`,this.#v.visible=a!==void 0,this.#w(e),this.#E(s?.crash?.at,c?1.5:s?.age??0),this.#T(l)}draw(e){let t=this.#e,n=(e,n,r,i=0)=>{t.setRenderTarget(e),t.setClearColor(0,i),t.render(n,r)};n(this.#s,this.#i,this.#o,1),n(this.#c,this.#r,e),this.#v.visible&&n(this.#l,this.#a,e),n(null,this.#n,e,1)}warm(e){for(let e of[this.#y.quay,this.#y.west,this.#_,this.#h,this.#v])e.visible=!0;this.draw(e)}#S(e,t){let n=this.#u[m(`screw`)]?.getMaxScaleOnAxis()??1,r=(e.on===`table`?1.15:1)*n;p(this.#g.geometry,0,m(`screw`),{place:[0,0,e.on===`table`?-.7:0],off:e.on===`table`?.12:-n,size:[r,r],turn:0,streak:!1,rgb:[.45,.7,1],strength:e.on===`table`?.08:.7});let i=this.#d.cold.value;if(!t){i.set(0,0,0,0);return}let a=O(t);a.add(O(this.#b.at).sub(a).setLength(.45)),i.set(a.x,a.y,a.z,.28)}#C({moment:e,lit:t}){let n=t?na(e,t):[];this.#d.chosen.value=[...Q,`the town`,...rc].map((e,r)=>Number(r>dc?e===t:n.includes(e)))}#w(e){let t=nc(this.#t,e);this.#p.instanceCount=t.length,t.forEach(({kind:e,at:t,size:n},r)=>{L(this.#p,`centre`,r,[...O(t).toArray(),0]),L(this.#p,`kind`,r,[+(e===`strain`),n])})}#T(e){ac.forEach((t,n)=>{let r=e[t],{corner:i,along:a,across:o}=lr(r,M.pools[t]);L(this.#f,`corner`,n,i),L(this.#f,`sides`,n,[...a,...o]);let s=t===`crate`?Math.exp(-Math.max(r.at[2],0)*2.2):1;L(this.#f,`tile`,n,[n%3,+(n<3),s,s])})}#E(e,t){this.#h.visible=this.#_.visible=!!e;let{hush:n,spark:r}=this.#d;if(!e){n.value.set(0,0,0),r.value.set(0,0,0,0);return}let{flash:i,glows:a}=si(e,t);r.value.set(...O([...e,.75]).toArray(),i),n.value.set(...e,uc.by*Math.min(t/uc.seconds,1)),this.#_.position.copy(O([...e,.04])),a.forEach((e,t)=>{p(this.#h.geometry,t,dc,e)})}},nl=2,rl=48;async function il(e,t){let n=()=>[e.clientWidth,e.clientHeight],r=j(...n()),i=Promise.all([sr(),or(r)]),a=new ee({canvas:e,antialias:!0,powerPreference:`high-performance`}),o=new R(22,1,4,300),[s,c]=await i,l={[r]:c},u=new Set,S=new tl(t,s,a),T=ii(t,r),$,h;S.stand(T,c);let g=async e=>{u.has(e)||(u.add(e),l[e]=await or(e).finally(()=>u.delete(e)),j(...n())===e&&_(...n()),h&&f.draw(h))};function _(e,n){let i=j(e,n),s=l[i];s?i!==r&&(r=i,T=ii(t,r),S.stand(T,s)):g(i),$=function(e,t,n,r){let[i,a]=e.screen,o=Math.max(i/a/(n/r),1),s=Math.atan(Math.tan(e.fov/2*ri)*o)/ri*2;return{view:{...e,screen:[n,r],fov:s},plate:[o*a*(n/r)/t[0],o*a/t[1]]}}(T.view,T.plate,e,n);let{view:c,plate:u}=$;a.setPixelRatio(Math.min(devicePixelRatio,nl)),a.setSize(e,n,!1),o.fov=c.fov,o.aspect=e/n,o.position.copy(O(c.at)),o.lookAt(O(c.lookAt)),o.updateProjectionMatrix(),o.updateMatrixWorld(),S.fit(c,u)}let f={ink:`light`,fit:_,draw(e){h=e,S.show(e),S.draw(o)},rest:()=>u.size===0,places(){if(!h)throw Error(`nothing is drawn yet`);let{view:e}=$,[n,r]=C(e,T.post.at);return{dial:ti(e,T.dial),screw:{x:n,y:r,reach:rl},parts:re(t,e,h.moment)}},onDial:(e,t)=>ei($.view,T.dial,e,t)};return _(...n()),S.warm(o),f}export{il as openLook};