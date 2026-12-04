import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
await document.fonts.load('100px LG');
const T=window.TIMING, L=Object.fromEntries(T.lines.map(l=>[l.id,l]));
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), mix=(a,b,k)=>a+(b-a)*k;
const sm=k=>{k=cl(k);return k*k*(3-2*k)};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const renderer=new THREE.WebGLRenderer({canvas:document.getElementById('gl'),antialias:true,preserveDrawingBuffer:true});
renderer.setSize(1080,1920,false);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const mats={};const M=c=>mats[c]||(mats[c]=new THREE.MeshStandardMaterial({color:c,roughness:.55,metalness:0}));
const geos={};
function box(w,h,d,c,r=0,x=0,y=0,z=0,p){const k=[w,h,d,r].join();const g=geos[k]||(geos[k]=r?new RoundedBoxGeometry(w,h,d,3,r):new THREE.BoxGeometry(w,h,d));
 const m=new THREE.Mesh(g,typeof c==='object'?c:M(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p&&p.add(m);return m}
const group=(p,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);p&&p.add(g);return g};
function canvasTex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
// ---------- faces ----------
function faceTex(kind){return canvasTex(256,256,x=>{x.lineCap='round';x.strokeStyle=x.fillStyle='#14100e';x.lineWidth=11;
 const eye=(cx,r=19)=>{x.beginPath();x.ellipse(cx,102,r*.8,r,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(cx+5,94,6,0,7);x.fill();x.fillStyle='#14100e'};
 const l=(a,b,c,d)=>{x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()};
 const mouthO=(w,h,y=196)=>{x.beginPath();x.ellipse(128,y,w,h,0,0,7);x.fill();x.fillStyle='#e8506a';x.beginPath();x.ellipse(128,y+h*.45,w*.6,h*.35,0,0,7);x.fill()};
 if(kind==='smile'){eye(82);eye(174);x.beginPath();x.arc(128,170,38,.25,2.9);x.stroke()}
 if(kind==='worry'){eye(82);eye(174);l(56,68,104,52);l(200,68,152,52);x.beginPath();x.arc(128,218,30,3.7,5.7);x.stroke()}
 if(kind==='shock'){eye(82,25);eye(174,25);l(60,52,104,44);l(196,52,152,44);mouthO(28,34)}
 if(kind==='sneeze'){l(58,88,102,106);l(102,106,58,120);l(198,88,154,106);l(154,106,198,120);mouthO(44,42,200)}
 if(kind==='ah'){x.beginPath();x.arc(82,114,24,3.5,5.9);x.stroke();x.beginPath();x.arc(174,114,24,3.5,5.9);x.stroke();mouthO(24,28)}
 if(kind==='angry'){eye(82,16);eye(174,16);l(52,56,108,80);l(204,56,148,80);x.beginPath();x.arc(128,222,34,3.8,5.6);x.stroke()}
 if(kind==='shut'){l(52,70,108,92);l(204,70,148,92);eye(82,14);eye(174,14);x.lineWidth=18;x.beginPath();x.moveTo(78,198);x.quadraticCurveTo(128,178,178,198);x.stroke()}
 if(kind==='sleep'){x.beginPath();x.arc(82,96,24,.4,2.74);x.stroke();x.beginPath();x.arc(174,96,24,.4,2.74);x.stroke();mouthO(20,18,196)}
 if(kind==='yell'){eye(82,16);eye(174,16);l(52,56,108,80);l(204,56,148,80);mouthO(46,38,194)}
})}
const FACES=Object.fromEntries(['smile','worry','shock','sneeze','ah','angry','yell','shut','sleep'].map(k=>[k,new THREE.MeshBasicMaterial({map:faceTex(k),transparent:true})]));
// ---------- R6 avatar (feet at y=0, height ~5) ----------
function avatar(o={}){const skin=o.skin??0xd99a5b,shirt=o.shirt??0x1238d8,pants=o.pants??0x20232e;
 const g=new THREE.Group(),body=group(g);box(2,2,1,shirt,.16,0,3,0,body);o.stripe&&box(2.03,.28,1.03,o.stripe,.05,0,2.55,0,body);
 const limb=(x,y,c,c2)=>{const p=group(body,x,y,0);box(.96,2,.98,c,.16,0,-.85,0,p);c2&&box(.98,.55,1,c2,.12,0,-1.6,0,p);return p};
 const aL=limb(-1.5,3.85,shirt,skin),aR=limb(1.5,3.85,shirt,skin),lL=limb(-.5,1.85,pants),lR=limb(.5,1.85,pants);
 const head=group(body,0,4.72,0);box(1.38,1.34,1.3,skin,.36,0,0,0,head);
 const face=new THREE.Mesh(new THREE.PlaneGeometry(1.12,1.12),FACES.smile);face.position.set(0,0,.658);head.add(face);
 let nose=null;if(o.nose){nose=box(.34,.3,.24,0xe8222e,.11,0,-.1,.72,head)}
 const hair=o.hair??0x17110f;box(1.5,.46,1.42,hair,.2,0,.72,0,head);box(1.5,.8,.4,hair,.16,0,.4,-.58,head);
 if(o.bun){box(.8,.7,.8,hair,.34,0,1.15,-.3,head)}else for(let i=0;i<5;i++)box(.5,.34,.55,hair,.16,-.5+i*.25,.98+(i%2)*.1,(i%3-1)*.2,head);
 o.band&&box(1.56,.24,1.48,o.band,.08,0,.54,0,head);
 const a={g,body,head,face,nose,aL,aR,lL,lR,
  set(f){face.material=FACES[f]},
  pose(al=0,ar=0,ll=0,lr=0,spread=0){aL.rotation.set(al,0,-spread);aR.rotation.set(ar,0,spread);lL.rotation.set(ll,0,-spread*.15);lR.rotation.set(lr,0,spread*.15)},
  flail(t,ph=0,s=1){a.pose(Math.sin(t*5+ph)*.7*s-.4,Math.sin(t*5.6+ph+2)*.7*s-.4,Math.sin(t*4+ph)*.5*s,Math.sin(t*4.4+ph+3)*.5*s,1.5+Math.sin(t*3+ph)*.5*s)},
  rest(){a.pose();body.rotation.set(0,0,0);head.rotation.set(0,0,0)}};
 return a}
const HERO={shirt:0x1238d8,stripe:0xf0a81c,band:0xc81420,nose:true};
const TEACH={shirt:0x8a1fd0,hair:0xe4e4ee,bun:true,skin:0xe8b078};
const looks=()=>({shirt:[0xe8461c,0xf2f2f2,0x17b58a,0xe83b9c,0x7a35d8,0xf0b41c,0x2a8cf0][rnd()*7|0],pants:[0x20232e,0x1b4fd0,0x6b3b2a,0x333a55][rnd()*4|0],skin:[0xf0c090,0xd99a5b,0x8a5330,0xffd7ae][rnd()*4|0],hair:[0x17110f,0x4a2a14,0xd8a030][rnd()*3|0]});
// ---------- props ----------
function car(c){const g=new THREE.Group();box(4,1.3,7,c,.5,0,1.2,0,g);box(3.5,1.3,3.6,c,.55,0,2.3,-.3,g);box(3.6,.8,3,0xaee4ff,.2,0,2.35,-.3,g);for(const x of[-2,2])for(const z of[-2.3,2.3]){const w=box(.7,1.5,1.5,0x15151a,.6,x,.75,z,g)}return g}
function dog(){const g=new THREE.Group(),c=0x9a5a26;box(1.2,1.1,2.4,c,.3,0,1.4,0,g);box(1.1,1.1,1.1,c,.32,0,2.3,1.4,g);box(.6,.45,.6,0x6b3a16,.18,0,2.05,2.1,g);box(.2,.18,.15,0x111111,.06,0,2.2,2.42,g);for(const x of[-.28,.28])box(.17,.2,.1,0x111111,.05,x,2.55,1.97,g);for(const x of[-.62,.62])box(.25,.7,.4,0x5a2e10,.1,x,2.5,1.3,g);for(const x of[-.4,.4])for(const z of[-.8,.8])box(.35,1,.35,c,.1,x,.5,z,g);box(.22,.22,.9,c,.1,0,1.9,-1.5,g).rotation.x=.7;return g}
function desk(){const g=new THREE.Group();box(3.4,.3,2.2,0xe8a850,.1,0,2.2,0,g);for(const x of[-1.5,1.5])for(const z of[-.9,.9])box(.22,2.1,.22,0x2a2a33,0,x,1.05,z,g);box(1.1,.04,1.4,0xffffff,0,.2,2.37,0,g);box(.12,.1,1,0xf0c020,0,1,2.42,.1,g);return g}
function chair(){const g=new THREE.Group();box(2,.25,1.8,0xd8261c,.1,0,1.4,0,g);box(2,2.3,.25,0xd8261c,.1,0,2.6,-.85,g);for(const x of[-.8,.8])for(const z of[-.7,.7])box(.18,1.35,.18,0x2a2a33,0,x,.68,z,g);return g}
function flower(){const g=new THREE.Group();const s=new THREE.SphereGeometry(1,20,14);const pm=M(0xff4fb0);for(let i=0;i<7;i++){const a=i/7*Math.PI*2,m=new THREE.Mesh(s,pm);m.scale.set(.62,.62,.2);m.position.set(Math.cos(a)*.82,Math.sin(a)*.82,0);g.add(m)}const c=new THREE.Mesh(s,M(0xffd21c));c.scale.set(.58,.58,.38);g.add(c);box(.22,3.6,.22,0x1f9a3a,.1,0,-2.5,-.1,g);box(.9,.4,.15,0x2fbf4a,.07,.55,-2.6,-.1,g);return g}
function stroller(){const g=new THREE.Group();box(2.6,1.3,3,0x1ec8e0,.55,0,2.1,0,g);const h=box(2.7,1.6,1.3,0x1597b8,.6,0,3.2,-1.1,g);h.rotation.x=.3;box(2.4,.18,.18,0x333340,0,0,3.9,-2.1,g);for(const x of[-1.15,1.15]){box(.15,2,.15,0x333340,0,x,3,-1.8,g).rotation.x=-.4;for(const z of[-1,1])box(.4,1.2,1.2,0x15151a,.55,x,.6,z,g)}return g}
// ---------- sky / lights ----------
function skyTex(a,b){return canvasTex(4,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,w,h)})}
function scene(bgA,bgB){const s=new THREE.Scene();s.background=skyTex(bgA,bgB);s.add(new THREE.HemisphereLight(0xffffff,0x8a80a0,1.9));
 const d=new THREE.DirectionalLight(0xfff0d8,2.1);d.position.set(25,60,35);d.castShadow=true;d.shadow.mapSize.set(2048,2048);Object.assign(d.shadow.camera,{left:-45,right:45,top:45,bottom:-45,far:200});d.shadow.bias=-.0008;s.add(d,d.target);s.userData.sun=d;return s}
// ---------- city ----------
const winTex={};function wins(c){return winTex[c]||(winTex[c]=canvasTex(256,512,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);for(let r=0;r<8;r++){x.fillStyle='rgba(255,255,255,.55)';x.fillRect(0,r*64+56,w,5);for(let i=0;i<4;i++){x.fillStyle='#e9f7ff';x.fillRect(i*64+13,r*64+9,38,42);x.fillStyle='#8fd0ff';x.fillRect(i*64+17,r*64+13,30,34)}}}))}
function city(s){const g=group(s);seed=99;box(300,1,500,0x7ccf52,0,0,-.62,-120,g);box(22,.2,500,0x33343d,0,0,-.1,-120,g);
 for(const x of[-15,15])box(8,.4,500,0xd7d3cc,0,x,0,-120,g);
 for(let z=100;z>-340;z-=9){box(.35,.04,4.5,0xffffff,0,-5.5,.03,z,g);box(.35,.04,4.5,0xffffff,0,5.5,.03,z,g)}
 for(const x of[-.35,.35])box(.28,.04,500,0xffc81c,0,x,.03,-120,g);
 const cols=['#e63b2e','#2050e0','#f08a1c','#8a3ae0','#f2c21c','#1fb5c8','#e84a9a'];
 for(const sx of[-1,1])for(let z=60;z>-320;z-=17){const h=20+rnd()*30,c=cols[rnd()*7|0];const m=new THREE.MeshStandardMaterial({map:wins(c),roughness:.7});const t=wins(c);
  const geo=new THREE.BoxGeometry(14,h,14);const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++){uv.setY(i,uv.getY(i)*h/26)}t.wrapT=THREE.RepeatWrapping;
  const b=new THREE.Mesh(geo,m);b.position.set(sx*27,h/2,z);b.receiveShadow=true;g.add(b);box(15,1,15,0xeeeae2,0,sx*27,h+.5,z,g);
  const tr=group(g,sx*16.5,0,z+8);box(.8,3,.8,0x7a4a22,0,0,1.5,0,tr);box(3.2,2.4,3.2,0x2fa83a,.8,0,3.8,0,tr);box(2.2,1.8,2.2,0x3cc248,.6,0,5.4,0,tr)}
 for(let i=0;i<26;i++){const c=group(g,(rnd()-.5)*220,55+rnd()*60,-60-rnd()*260);for(let k=0;k<3;k++){const m=box(9-k,4,5,new THREE.MeshBasicMaterial({color:0xffffff}),2,k*5-5,(k==1)*2,0,c);m.castShadow=false}}
 return g}
// ---------- crown / sign ----------
function crown(){const g=new THREE.Group();box(1.2,.28,1.2,0xffc81c,.06,0,0,0,g);for(const x of[-.45,0,.45])box(.26,.5,.26,0xffd84a,.08,x,.35,0,g);box(.2,.2,.2,0xe8222e,.08,0,.3,.55,g);return g}
function sign(){const g=group(null);const tx=canvasTex(1024,560,x=>{x.fillStyle='#ffd21c';x.fillRect(0,0,1024,560);x.strokeStyle='#7a3b12';x.lineWidth=40;x.strokeRect(0,0,1024,560);x.fillStyle='#e8222e';x.textAlign='center';x.font='250px LG';x.fillText('BABY',512,270);x.fillStyle='#1238d8';x.fillText('MAYOR',512,500)});
 const m=new THREE.Mesh(new THREE.PlaneGeometry(15,8.2),new THREE.MeshBasicMaterial({map:tx}));m.position.set(0,16,0);g.add(m);box(15.6,8.8,.6,0x7a3b12,.1,0,16,-.4,g);for(const x of[-6,6])box(.9,12,.9,0x7a3b12,.1,x,6,-.5,g);
 for(let i=0;i<9;i++){const a=i/9*Math.PI*2;const s=box(.9,.9,.4,i%2?0xe8222e:0x1238d8,.2,Math.cos(a)*9.6,16+Math.sin(a)*5.4,0,g)}return g}
// ---------- SCENE: town ----------
const town=scene('#4aa8ff','#ffe6f4');const cityG=city(town);
const hero=avatar(HERO),teach=avatar(TEACH),baby=avatar({shirt:0xffffff,pants:0xffffff,skin:0xffd7ae,hair:0xd8a030});baby.g.scale.setScalar(.72);town.add(hero.g,teach.g,baby.g);
const hCrown=crown();hCrown.position.set(0,1.05,-.05);hero.head.add(hCrown);
// ---------- episode props ----------
const town=scene('#3a8cf0','#ffd8f0');const cityG=city(town);
const hero=avatar(HERO),teach=avatar(TEACH),baby=avatar({shirt:0xffffff,pants:0xffffff,skin:0xffd7ae,hair:0xd8a030});baby.g.scale.setScalar(.72);town.add(hero.g,teach.g,baby.g);
const hCrown=crown();hCrown.position.set(0,1.05,-.05);hero.head.add(hCrown);
const TZ=-30,TH=30;const tower=group(town,0,0,TZ);box(9,TH,9,0x8a3ae0,.3,0,TH/2,0,tower);for(let y=3;y<TH-2;y+=4)for(const x of[-2.5,0,2.5])box(1.4,2,.2,0xffe9a0,.1,x,y,4.55,tower);box(11,1,11,0xffd21c,.2,0,TH+.4,0,tower);
function mkHouse(wall,roof){const g=new THREE.Group();box(7,4.6,6,wall,.25,0,2.3,0,g);const r=new THREE.Mesh(new THREE.ConeGeometry(5.6,2.8,4),M(roof));r.rotation.y=Math.PI/4;r.position.set(0,5.9,-.4);r.scale.set(1,1,.85);r.castShadow=true;g.add(r);
 box(1.4,2.4,.15,0x7a3b12,.05,0,1.2,3.02,g);for(const x of[-2.2,2.2]){box(1.5,1.5,.15,0xffffff,.05,x,2.7,3.02,g);box(1.2,1.2,.1,0x8fd0ff,0,x,2.7,3.1,g)}box(.8,2,.8,0x9a3a2a,.05,2,6.4,-1,g);
 box(7.6,.7,6.6,0x6b4a2a,.2,0,-.3,0,g);for(let i=0;i<7;i++)box(1.1,.7+(i%3)*.5,1.1,0x5a3a1c,.25,-2.8+i*.93,-.9,(i%2)*1.6-.8,g);return g}
const house=mkHouse(0xf0c81c,0xd8261c);town.add(house);
const others=[];seed=23;for(let i=0;i<12;i++){const o=mkHouse([0x2a8cf0,0xe83b9c,0x17b58a,0xf2f2f2,0xf08a1c][i%5],[0x7a35d8,0xd8261c,0x20232e][i%3]);o.scale.setScalar(.65);town.add(o);const s=i%2?1:-1;others.push({o,x:s*(10+rnd()*11),y:3+rnd()*30,z:-34+rnd()*30,k:.6+rnd()*.8,ph:rnd()*9,r:rnd()-.5})}
// moon with face
const moon=group(town);const moonBall=new THREE.Mesh(new THREE.SphereGeometry(11,40,28),new THREE.MeshStandardMaterial({color:0xf4ecc8,emissive:0x77704a,roughness:1}));moon.add(moonBall);
const moonFace=new THREE.Mesh(new THREE.PlaneGeometry(13,13),FACES.ah);moonFace.position.z=11.4;moon.add(moonFace);
for(const[x,y,r]of[[-7,6,1.8],[7.5,4,1.3],[-8,-4,1.2],[7,-6,2]]){const c=new THREE.Mesh(new THREE.SphereGeometry(r,16,10),M(0xcfc49a));c.position.set(x,y,Math.sqrt(121-x*x-y*y)-r*.6);moon.add(c)}
// giant medicine bottle
function label(lines,w,h){return canvasTex(512,384,x=>{x.fillStyle='#fff';x.fillRect(0,0,512,384);x.strokeStyle='#e8222e';x.lineWidth=24;x.strokeRect(0,0,512,384);x.textAlign='center';lines.forEach(([s,c,y,sz])=>{x.fillStyle=c;x.font=sz+'px LG';x.fillText(s,256,y)})})}
const bottle=group(town);box(6,8,4,0xa8481c,1,0,4,0,bottle);box(2.8,1.4,2.8,0xa8481c,.3,0,8.6,0,bottle);box(3.4,1.2,3.4,0xf2f2f2,.3,0,9.8,0,bottle);
const lab=new THREE.Mesh(new THREE.PlaneGeometry(5.2,4.2),new THREE.MeshBasicMaterial({map:label([['SLEEPY','#7a35d8',140,112],['MOON','#1238d8',250,100],['MEDICINE','#e8222e',340,84]])}));lab.position.set(0,4.1,2.03);bottle.add(lab);
// the label is smudged until the twist
const smudge=new THREE.Mesh(new THREE.PlaneGeometry(4.7,1.2),new THREE.MeshBasicMaterial({color:0x35d46a}));smudge.position.set(0,5.4,2.06);smudge.rotation.z=.07;bottle.add(smudge);
// spoon (bowl points to -z)
const spoon=group(town);const silver=new THREE.MeshStandardMaterial({color:0xdfe6f2,metalness:.35,roughness:.3,emissive:0x333844});
box(.8,.45,7.5,silver,.2,0,0,.6,spoon);const bowl=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),silver);bowl.scale.set(1.7,.6,2.1);bowl.position.set(0,0,-4.4);bowl.castShadow=true;spoon.add(bowl);
const spoonFood=new THREE.Mesh(new THREE.SphereGeometry(1,20,14),new THREE.MeshStandardMaterial({color:0x35e06a,emissive:0x127a30,roughness:.25}));spoonFood.scale.set(1.35,.75,1.7);spoonFood.position.set(0,.45,-4.4);spoon.add(spoonFood);
const wings=group(spoon,0,0,-1.6);box(9,.22,1.7,0xe8222e,.1,0,0,0,wings);for(const x of[-4.3,4.3])box(.5,.24,1.75,0xffffff,.1,x,.01,0,wings);box(3,.2,.9,0xe8222e,.08,0,0,5.6,wings);box(.2,1.4,.9,0xe8222e,.08,0,.7,5.6,wings);
const zzz=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(512,512,x=>{x.fillStyle='#fff';x.strokeStyle='#4a1ac0';x.lineWidth=18;x.lineJoin='round';for(const[s,a,b]of[[110,40,470],[160,160,330],[230,290,200]]){x.font=s+'px LG';x.strokeText('Z',a,b);x.fillText('Z',a,b)}}),depthTest:false}));zzz.scale.set(1,1,1);const zw=group(town);zw.add(zzz);zzz.scale.set(12,12,1);
// ---------- particles ----------
const pGeo=new THREE.SphereGeometry(.09,8,6),pMat=new THREE.MeshBasicMaterial({color:0xfff3a0});
const burst=[];seed=77;for(let i=0;i<160;i++){const m=new THREE.Mesh(pGeo,pMat);town.add(m);burst.push({m,d:V(rnd()-.5,(rnd()-.5)*.8,rnd()*.8+.1).normalize(),s:5+rnd()*22,sz:.4+rnd()*1.8})}
function doBurst(origin,u,scale=1){for(const q of burst){const k=1-Math.exp(-u*3);q.m.position.copy(origin).addScaledVector(q.d,q.s*k*scale);q.m.position.y-=u*u*1.5;q.m.scale.setScalar(q.sz*scale*cl(1.6-u));q.m.visible=u>0&&u<1.5}}
// ---------- camera & overlays ----------
const cam=new THREE.PerspectiveCamera(48,1080/1920,.1,900);
function look(p,t,fov=48){cam.position.copy(p);cam.fov=fov;cam.updateProjectionMatrix();cam.lookAt(t)}
const lerpV=(a,b,k)=>a.clone().lerp(b,k);
const $=id=>document.getElementById(id);
function hud(label,val,frac,col){$('hud').style.display='block';$('hl').textContent=label;$('hv').textContent=val;$('hv').style.color=col;$('fill').style.width=(cl(frac)*100)+'%';$('fill').style.background=col}
function bubble(text,x,y,u,rot=-5){const b=$('bub');b.style.display='block';b.textContent=text;const s=u<.18?.4+u/.18*.8:1.2-cl((u-.18)/.1)*.2;b.style.left=x+'px';b.style.top=y+'px';b.style.transform=`translate(-50%,-50%) rotate(${rot}deg) scale(${s})`}
const lx=$('lines').getContext('2d');
function speedLines(a,t){if(a<=0)return;lx.strokeStyle=`rgba(255,255,255,${a})`;seed=(Math.floor(t*30)%97)*131+11;for(let i=0;i<46;i++){const x=rnd()<.5?rnd()*300:780+rnd()*300,y=rnd()*1920,h=120+rnd()*360;lx.lineWidth=3+rnd()*6;lx.beginPath();lx.moveTo(x,y);lx.lineTo(x,y+h);lx.stroke()}}
function flash(c,a){$('flash').style.background=c;$('flash').style.opacity=cl(a)}
const RED=/sneez|space|moon|falling|sleepy|mouth/i;
const words=[];for(const l of T.lines){const w=l.text.replace(/\.\.\./g,'… ').split(/\s+/).filter(Boolean);const wt=w.map(s=>s.length+2+(/[….!?,]$/.test(s)?3:0));const sum=wt.reduce((a,b)=>a+b);let c=l.start;w.forEach((s,i)=>{const d=(l.end-l.start)*wt[i]/sum;words.push({s:s.replace(/[….,]+$/,''),a:c,b:c+d});c+=d})}
function caption(t){const el=$('cap');let w=null;for(let i=0;i<words.length;i++){const q=words[i],n=words[i+1];if(t>=q.a&&t<Math.min(n?n.a:99,q.b+.25))w=q}
 if(!w){el.textContent='';return}el.textContent=w.s.toUpperCase();const u=t-w.a;el.style.transform=`scale(${u<.09?.7+u/.09*.42:1.12-cl((u-.09)/.07)*.12})`;el.style.color=RED.test(w.s)?'#ff2a3c':'#ffe81f';el.style.fontSize=(w.s.length>9?104:128)+'px'}
// ---------- timeline ----------
const cutAt=id=>L[id].start-.1;
const GULP=L.h.start+.35, END=T.total-1.0;
const MOONP=V(0,56,-62);
window.renderFrame=function(t){
 for(const i of['hud','bub','end'])$(i).style.display='none';lx.clearRect(0,0,1080,1920);flash('#fff',0);for(const q of burst)q.m.visible=false;
 const seg=(a,b)=>cl((t-a)/(b-a));let shake=0;
 const cur=['j','i','h','g','f','e','d','c','b'].find(k=>t>=cutAt(k))||'a';
 hero.rest();teach.rest();baby.rest();hCrown.visible=true;
 moon.position.copy(MOONP);moon.scale.setScalar(1);moon.rotation.set(0,0,Math.sin(t*1.4)*.04);zw.visible=false;
 // flying house (rider on the roof)
 const hy=t<cutAt('e')?19+t*2.4:19;
 house.position.set(Math.sin(t*1.7)*.5,hy,0);house.rotation.set(Math.sin(t*2.3)*.09,.5+t*.12,Math.sin(t*1.9)*.12);
 house.visible=cur==='a'||cur==='b';
 for(const q of others){q.o.position.set(q.x+Math.sin(t+q.ph)*1.2,q.y+t*q.k*3.2,q.z);q.o.rotation.set(Math.sin(t*.9+q.ph)*.35,q.ph+t*q.r,Math.cos(t*.7+q.ph)*.4);q.o.visible=cur==='a'||cur==='b'||cur==='c'}
 teach.g.visible=baby.g.visible=cur==='j';
 let hp=V(0,0,0);
 const TOP=V(0,TH+1,TZ);
 const bottleOn=cur==='d'||cur==='e';tower.visible=cur!=='j'&&cur!=='i';bottle.visible=cur==='d'||cur==='e'||cur==='i';
 bottle.position.copy(TOP).add(V(2,0,0));bottle.rotation.set(0,0,0);bottle.scale.setScalar(1);
 spoon.visible=false;wings.visible=false;smudge.visible=cur!=='i';
 const mouth=()=>V(moon.position.x,moon.position.y-3.5*moon.scale.y,moon.position.z+11.6*moon.scale.z);
 const ride=(p,yaw,pitch=0,roll=0)=>{spoon.visible=true;spoon.position.copy(p);spoon.rotation.set(pitch,yaw,roll,'YXZ');
  hero.g.rotation.set(pitch,yaw+Math.PI,-roll,'YXZ');const off=V(0,-1.1,1.6).applyEuler(spoon.rotation);hero.g.position.copy(p).add(off);hero.pose(-1.1,-1.1,-1.45,-1.45,.15)};
 if(cur==='a'||cur==='b'){
  hp=house.localToWorld(V(0,0,0));house.updateMatrixWorld();hp=house.localToWorld(V(0,4.9,1.2));
  hero.g.position.copy(hp);hero.g.rotation.set(Math.sin(t*3)*.12,.05,Math.sin(t*4)*.18);hero.pose(-2.3+Math.sin(t*13)*.5,-2.3+Math.cos(t*12)*.5,.25,-.25,.7);hero.set(t<1.4?'yell':'shock');
  moonFace.material=FACES[t<.8?'sneeze':t<cutAt('b')?'smile':'worry'];moon.scale.setScalar(1+Math.max(0,.35-t*.5))}
 else if(cur==='c'){moonFace.material=FACES.ah;const k=seg(cutAt('c'),cutAt('d'));moon.scale.setScalar(1+.12*k+.04*Math.sin(t*22));hero.g.visible=false}
 else if(cur==='d'){moonFace.material=FACES.ah;hero.g.position.copy(TOP).add(V(-2.4,0,1.5));hero.g.rotation.set(0,.35,0);hero.pose(-.3,-2.5,0,0,.25);hero.set('smile');
  spoon.visible=true;spoon.position.copy(TOP).add(V(-.4,.5,3.2));spoon.rotation.set(0,Math.PI/2,0)}
 else if(cur==='e'){const k=sm(seg(cutAt('e'),cutAt('f')));const p=lerpV(TOP.clone().add(V(0,3,4)),V(3,50,-30),k);p.y+=Math.sin(k*Math.PI)*7;ride(p,.12*(1-k),.3*(1-k));hero.set('yell');moonFace.material=FACES.ah}
 else if(cur==='f'){const u=t-cutAt('f');const p=mouth().add(V(5.2-Math.min(1,u*2)*.8,-1.5+Math.sin(t*6)*.3,9));if(u>.9){const b=Math.sin(cl((u-.9)/.6)*Math.PI);p.x+=b*3;p.z+=b*3}ride(p,.55,0,Math.sin(t*7)*.08);hero.set(u<.9?'smile':'shock');moonFace.material=FACES.shut;moon.rotation.y=-.14*Math.sin(u*9)*cl(2-u)}
 else if(cur==='g'){const k=seg(cutAt('g'),cutAt('h'));const a=k*Math.PI*2;const c=mouth().add(V(0,-1,11));const p=c.clone().add(V(Math.sin(a)*6.5,Math.sin(a*2)*2.4,Math.cos(a)*3-3));
  ride(p,Math.atan2(-Math.cos(a)*6.5,Math.sin(a)*3)*.6,Math.sin(a*2)*.25,Math.sin(a)*.5);wings.visible=true;hero.set('yell');moonFace.material=FACES[k<.4?'shut':k<.75?'smile':'ah']}
 else if(cur==='h'){const u=t-cutAt('h');const k=sm(seg(cutAt('h'),GULP));if(t<GULP){ride(lerpV(mouth().add(V(1,-1,9)),mouth().add(V(0,0,4.2)),k),0);wings.visible=true;moonFace.material=FACES.yell}
  else{const w=sm(seg(GULP,GULP+.5));ride(mouth().add(V(4.5*w,-4*w,4.2+5*w)),.5*w);spoonFood.visible=false;moonFace.material=FACES.smile;moon.scale.setScalar(1+.1*Math.sin((t-GULP)*20)*cl(1-(t-GULP)*1.6))}
  hero.set(t<GULP?'yell':'smile')}
 else if(cur==='i'){const u=t-cutAt('i');moonFace.material=FACES[u<.55?'worry':'sleep'];moon.rotation.z=.28*sm(seg(cutAt('i')+.5,cutAt('j')));zw.visible=u>.55;zw.position.set(6+Math.sin(t*3),61+u*1.5,-46);zzz.scale.setScalar(8+1.5*Math.sin(t*6));
  ride(mouth().add(V(-4.2,-6,8)),-.55,0,.05);hero.set('shock');bottle.position.set(5.2,42.5,-42);bottle.rotation.set(0,-.1,-.14+Math.sin(t*4)*.05);bottle.scale.setScalar(.8);tower.visible=false}
 else {const k=seg(cutAt('j'),T.total);moonFace.material=FACES.sleep;moon.position.set(Math.sin(t*5)*.5,mix(66,25,k*k*.6+k*.4),mix(-80,-34,k));moon.scale.setScalar(mix(1,1.18,k));moon.rotation.z=.28-.2*k;
  hero.g.position.set(1.6,.2,12);hero.g.rotation.set(0,Math.PI-.25,0);hero.pose(-2.6+Math.sin(t*14)*.4,-2.6+Math.cos(t*13)*.4,0,0,.55);hero.set('yell');
  teach.g.position.set(-4,.2,4);teach.g.rotation.set(0,.1,0);teach.set('shock');teach.pose(-2.8,-2.8,Math.sin(t*16)*.7,-Math.sin(t*16)*.7,.4);
  baby.g.position.set(5,.2,-3);baby.g.rotation.set(0,-.2,0);baby.set('shock');baby.pose(-2.8,-2.8,0,0,.8)}
 if(cur!=='c')hero.g.visible=true;
 if(cur!=='h'&&cur!=='i')spoonFood.visible=true;if(cur==='i')spoonFood.visible=false;
 town.backgroundIntensity=cur==='j'?.55:cur==='a'||cur==='d'?1:.75;
 const sec=n=>String(Math.max(1,Math.ceil(n)));
 const left=10-10*seg(L.c.start,GULP);
 if(cur==='a'){const k=sm(seg(.3,cutAt('b')));const by=hy-19;look(V(mix(1.5,-2.5,k),22+by,mix(33,29,k)),V(0,28+by*.8,-10),mix(62,58,k));
  doBurst(mouth().add(V(0,0,1)),t+.25,1.5);flash('#fff',t<.12?.2-t*1.6:0);shake=Math.max(.12,.8-t*.8);if(t<.9)bubble('ACHOOO!',540,270,t+.15,-6);else hud('SPACE','INCOMING',seg(0,cutAt('c')),'#ff2a3c');speedLines(.45,t)}
 else if(cur==='b'){const k=sm(seg(cutAt('b'),cutAt('c')));look(house.position.clone().add(V(mix(-15,-9,k),mix(11,8,k),mix(22,18,k))),house.position.clone().add(V(0,2.5,0)),52);speedLines(.7,t);shake=.18;hud('ALTITUDE',Math.round(mix(800,4000,k))+' FT',mix(.35,.9,k),'#ff2a3c')}
 else if(cur==='c'){const k=sm(seg(cutAt('c'),cutAt('d')));look(V(mix(7,2,k),52,mix(10,-6,k)),V(0,55,-62),50);shake=.1+.2*k;hud('NEXT SNEEZE',sec(left)+' SEC',left/10,'#ff2a3c');bubble('AH... AH...',540,1180,t-cutAt('c'),-4)}
 else if(cur==='d'){const k=sm(seg(cutAt('d'),cutAt('e')));look(TOP.clone().add(V(mix(-7,1,k),mix(1,4,k),mix(30,22,k))),TOP.clone().add(V(0,mix(5,4,k),0)),48);hud('NEXT SNEEZE',sec(left)+' SEC',left/10,'#ff2a3c');if(t>L.d.start+1)bubble('ONLY HOPE!',540,540,t-L.d.start-1,5)}
 else if(cur==='e'){const k=sm(seg(cutAt('e'),cutAt('f')));look(spoon.position.clone().add(V(mix(11,6,k),mix(2,3,k),mix(15,19,k))),spoon.position.clone().add(V(-1,1.5,-5)),56);speedLines(.65,t);shake=.15;hud('NEXT SNEEZE',sec(left)+' SEC',left/10,'#ff2a3c')}
 else if(cur==='f'){const k=sm(seg(cutAt('f'),cutAt('g')));look(V(mix(9,5,k),50,mix(-8,-13,k)),V(1,52,-55),52);const u=t-cutAt('f');if(u>.9){flash('#ff1430',.45-(u-.9)*2.5);shake=Math.max(.08,.6-(u-.9));bubble('NOPE!',540,1180,u-.9,-8)}hud('NEXT SNEEZE',sec(left)+' SEC',left/10,'#ff2a3c')}
 else if(cur==='g'){const k=seg(cutAt('g'),cutAt('h'));look(V(mix(-4,3,sm(k)),50,mix(4,-4,sm(k))),V(0,51,-52),54);speedLines(.35,t);shake=.07+.15*k;hud('NEXT SNEEZE',sec(left)+' SEC',left/10,'#ff2a3c');if(t>L.g.start+.8)bubble('NEEEOWW!',540,1180,t-L.g.start-.8,6)}
 else if(cur==='h'){const u=t-GULP;look(V(mix(14,8,seg(cutAt('h'),cutAt('i'))),52,-18),V(0,52,-52),50);if(u<0){speedLines(.6,t);hud('NEXT SNEEZE','1 SEC',.06,'#ff2a3c')}else{flash('#2bff7a',.5-u*2.2);shake=Math.max(0,.5-u);doBurst(mouth().add(V(0,0,1)),u,.8);bubble('GULP!',540,1180,u,-7);hud('SNEEZE','CANCELED',1,'#2bff7a')}}
 else if(cur==='i'){const u=t-cutAt('i');const k=sm(seg(cutAt('i'),cutAt('j')));look(V(mix(3,1,k),52,mix(14,6,k)),V(.5,52,-52),50);if(u<.55)bubble('HUH?',540,1180,u,5);else{flash('#5a2ad8',.35-(u-.55)*1.5);hud('MOON','ASLEEP',1,'#b98cff')}}
 else{const k=sm(seg(cutAt('j'),T.total));look(V(mix(-2,.5,k),mix(3.5,2.6,k),mix(34,29,k)),V(0,mix(21,19,k),-20),mix(64,60,k));shake=.1+.6*k;speedLines(.55*k,t);hud('MOON IMPACT',sec(5-5*k)+' SEC',1-k*.9,'#ff2a3c');flash('#ff1430',.12*Math.max(0,Math.sin(t*14))*k);if(t>T.total-.12)flash('#fff',(t-(T.total-.12))*6)}
 if(t<1.5){$('hook').style.display='block';$('hook').style.transform=`rotate(-3deg) scale(${t<.14?1.15-t:1.01})`}else $('hook').style.display='none';
 if(t>=END)$('end').style.display='block';
 caption(t);
 if(shake){cam.position.x+=Math.sin(t*97)*shake*.55;cam.position.y+=Math.sin(t*83+1)*shake*.55;cam.rotation.z+=Math.sin(t*61)*shake*.025}
 const sun=town.userData.sun;sun.target.position.set(cam.position.x*.2,Math.max(0,cam.position.y-8),0);sun.position.copy(sun.target.position).add(V(25,60,35));
 renderer.render(town,cam)}
window.ready=true;
