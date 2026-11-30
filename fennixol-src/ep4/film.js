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
 if(kind==='yell'){eye(82,16);eye(174,16);l(52,56,108,80);l(204,56,148,80);mouthO(46,38,194)}
})}
const FACES=Object.fromEntries(['smile','worry','shock','sneeze','ah','angry','yell'].map(k=>[k,new THREE.MeshBasicMaterial({map:faceTex(k),transparent:true})]));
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
// ---------- SCENE 1: classroom ----------
const room=scene('#8ee6e0','#d8fbf4');const roomG=group(room);
{const fl=canvasTex(512,512,(x)=>{x.fillStyle='#f2c37a';x.fillRect(0,0,512,512);x.strokeStyle='#d39a52';x.lineWidth=6;for(let i=0;i<=512;i+=128){x.strokeRect(i,0,128,512);x.strokeRect(0,i,512,128)}});fl.wrapS=fl.wrapT=THREE.RepeatWrapping;fl.repeat.set(5,5);
 box(60,1,60,new THREE.MeshStandardMaterial({map:fl}),0,0,-.5,0,roomG);
 box(60,34,1,0x8fded6,0,0,17,-22,roomG);box(1,34,60,0x7acfc8,0,-24,17,0,roomG);box(1,34,60,0x7acfc8,0,24,17,0,roomG);box(60,1.2,.4,0xffffff,0,0,1,-21.4,roomG);
 const board=canvasTex(1024,560,x=>{x.fillStyle='#14713a';x.fillRect(0,0,1024,560);x.strokeStyle='#8a5a26';x.lineWidth=36;x.strokeRect(0,0,1024,560);x.fillStyle='#fff';x.textAlign='center';x.font='230px LG';x.fillText('EXAM',512,300);x.font='66px LG';x.fillText('NO TALKING. NO SNEEZING.',512,440)});
 const b=new THREE.Mesh(new THREE.PlaneGeometry(17,9.3),new THREE.MeshBasicMaterial({map:board}));b.position.set(0,11,-21.4);roomG.add(b);
 for(const x of[-18,18])box(6,8,.3,0xbfeaff,0,x,11,-21.4,roomG)}
const rHero=avatar(HERO),rTeach=avatar(TEACH);room.add(rHero.g,rTeach.g);
const heroDesk=desk(),heroChair=chair();room.add(heroDesk,heroChair);
const floaters=[];
{seed=5;const spots=[[-8,-9],[0,-10],[8,-9],[-8,-1],[8,-1],[-13,3],[13,3]];
 for(const [x,z] of spots){const d=desk(),c=chair(),a=avatar(looks());room.add(d,c,a.g);floaters.push({o:d,x,y:0,z,v:2+rnd()*2.4,r:rnd()-.5},{o:c,x,y:0,z:z+2.2,v:3+rnd()*2.4,r:rnd()-.5},{o:a.g,a,x,y:0,z:z+1.8,v:2.6+rnd()*2.4,r:(rnd()-.5)*.6,sit:true})}}
const papers=[];for(let i=0;i<90;i++){const p=box(.7,.04,.95,0xffffff,0);room.add(p);papers.push({p,d:V(rnd()-.5,rnd()*.9+.1,rnd()-.35).normalize(),s:5+rnd()*18,r:rnd()*9})}
function roomState(t,tl){ // tl: seconds since sneeze
 rHero.g.position.set(0,0,3);rHero.g.rotation.set(0,0,0);rHero.rest();
 heroDesk.position.set(0,0,5);heroChair.position.set(0,0,1.8);heroDesk.rotation.set(0,0,0);heroChair.rotation.set(0,0,0);
 rTeach.g.position.set(5.5,0,-15);rTeach.g.rotation.set(0,-.3,0);rTeach.rest();
 const lift=k=>{const u=Math.max(0,tl-k);return u<1?u*u:2*u-1};
 for(const f of floaters){const h=lift(.35)*f.v;f.o.position.set(f.x+Math.sin(t+f.v)*.3*cl(h),f.y+h,f.z);f.o.rotation.set(f.r*h*.35,0,f.r*h*.45);if(f.a){f.a.set(h>0.2?'shock':'smile');h>.2?f.a.flail(t,f.v*3):f.a.pose(-1.1,-1.1,-1.5,-1.5)}}
 for(const q of papers){const u=Math.max(0,tl),k=1-Math.exp(-u*2.2);q.p.position.set(0,6,4).addScaledVector(q.d,q.s*k);q.p.position.y+=u*.5;q.p.rotation.set(q.r*k+u*.8,q.r*u*.4,q.r*k);q.p.visible=tl>0&&(t<L.c.start-.18||q.p.position.z<2)}
 const hh=lift(.15)*1.6;rHero.g.position.y=hh;heroDesk.position.y=lift(.25)*2.6;heroDesk.rotation.z=lift(.25)*.18;heroChair.position.y=lift(.3)*1.5;heroChair.rotation.x=-lift(.3)*.2;
 rTeach.g.position.y=lift(.6)*2.6;rTeach.g.rotation.z=lift(.6)*.2}
// ---------- SCENE 2: school roof burst ----------
const roofS=scene('#1678f0','#a8e4ff');city(roofS);
const school=group(roofS,0,0,-6);box(18,12,12,0xc8452e,0,0,6,0,school);for(let i=0;i<5;i++)for(let j=0;j<2;j++)box(2,2.8,.3,0xbfeaff,0,-6.4+i*3.2,3.5+j*5,6.1,school);
{const sign=canvasTex(512,100,x=>{x.fillStyle='#fff';x.fillRect(0,0,512,100);x.fillStyle='#222';x.textAlign='center';x.font='76px LG';x.fillText('SCHOOL',256,78)});const m=new THREE.Mesh(new THREE.PlaneGeometry(9,1.75),new THREE.MeshBasicMaterial({map:sign}));m.position.set(0,6,6.3);school.add(m)}
const debris=[];seed=21;for(let i=0;i<70;i++){const d=box(1+rnd()*2.4,.5,1+rnd()*2.4,i%3?0x7a2a1c:0xe8e0d0,.1);roofS.add(d);debris.push({d,x:(rnd()-.5)*16,z:-6+(rnd()-.5)*10,vx:(rnd()-.5)*14,vy:8+rnd()*18,vz:(rnd()-.5)*12,r:rnd()*6})}
const shooters=[];{const mk=(a,x,dl,v)=>{roofS.add(a.g);shooters.push({a,x,dl,v,ph:rnd()*9})};mk(avatar(HERO),0,.0,19);mk(avatar(TEACH),4,.15,16.5);for(let i=0;i<7;i++)mk(avatar(looks()),(i-3)*2.4,.1+rnd()*.4,12+rnd()*7)}
// ---------- SCENE 3: town in the sky ----------
const skyS=scene('#0f6ae8','#bfeaff');city(skyS);
const sHero=avatar(HERO),sTeach=avatar(TEACH);skyS.add(sHero.g,sTeach.g);
const fl=[];seed=33;
for(let i=0;i<34;i++){let o,a=null;if(i%3==0){o=car([0xf0c81c,0xe0281c,0x1c6ae0,0xf4f4f4][rnd()*4|0])}else if(i%7==1){o=dog();o.scale.setScalar(1.2)}else{a=avatar(i%5==2?{...looks(),hair:0xd8d8e2,bun:true,shirt:0xb060c8}:looks());o=a.g}
 skyS.add(o);fl.push({o,a,x:(rnd()-.5)*34,y:24+rnd()*30,z:-8-rnd()*80,ph:rnd()*9,r:rnd()-.5})}
const giant=flower();skyS.add(giant);
// ---------- SCENE 4: baby ----------
const babyS=scene('#4aa8ff','#ffe6f4');city(babyS);const pram=stroller();pram.position.set(0,0,6);babyS.add(pram);
const baby=avatar({shirt:0xffffff,pants:0xffffff,skin:0xffd7ae,hair:0xd8a030});baby.g.scale.setScalar(.72);baby.g.position.set(0,-.35,6.5);babyS.add(baby.g);
const paci=box(.34,.26,.2,0xff4fb0,.1,0,-.34,.74,baby.head);
// ---------- snot/sparkle particles ----------
const pGeo=new THREE.SphereGeometry(.09,8,6),pMat=new THREE.MeshBasicMaterial({color:0xfff3a0});
const burst=[];seed=77;for(let i=0;i<160;i++){const m=new THREE.Mesh(pGeo,pMat);burst.push({m,d:V(rnd()-.5,(rnd()-.5)*.8,rnd()*.8+.1).normalize(),s:5+rnd()*22,sz:.4+rnd()*1.8})}
function doBurst(sc,origin,u,scale=1){for(const q of burst){if(q.m.parent!==sc)sc.add(q.m);const k=1-Math.exp(-u*3);q.m.position.copy(origin).addScaledVector(q.d,q.s*k*scale);q.m.position.y-=u*u*1.5;q.m.scale.setScalar(q.sz*scale*cl(1.6-u));q.m.visible=u>0&&u<1.5}}
// ---------- camera & overlays ----------
const cam=new THREE.PerspectiveCamera(48,1080/1920,.1,900);
function look(p,t,fov=48){cam.position.copy(p);cam.fov=fov;cam.updateProjectionMatrix();cam.lookAt(t)}
const lerpV=(a,b,k)=>a.clone().lerp(b,k);
const $=id=>document.getElementById(id);
function hud(label,val,frac,col){$('hud').style.display='block';$('hl').textContent=label;$('hv').textContent=val;$('hv').style.color=col;$('fill').style.width=(cl(frac)*100)+'%';$('fill').style.background=col}
function bubble(text,x,y,u,rot=-5){const b=$('bub');b.style.display='block';b.textContent=text;const s=u<.18?.4+u/.18*.8:1.2-cl((u-.18)/.1)*.2;b.style.left=x+'px';b.style.top=y+'px';b.style.transform=`translate(-50%,-50%) rotate(${rot}deg) scale(${s})`}
const lx=$('lines').getContext('2d');
function speedLines(a,up,t){if(a<=0)return;lx.strokeStyle=`rgba(255,255,255,${a})`;seed=(Math.floor(t*30)%97)*131+11;for(let i=0;i<46;i++){const x=rnd()<.5?rnd()*300:780+rnd()*300,y=rnd()*1920,h=120+rnd()*360;lx.lineWidth=3+rnd()*6;lx.beginPath();lx.moveTo(x,y);lx.lineTo(x,y+h);lx.stroke()}}
function flash(c,a){$('flash').style.background=c;$('flash').style.opacity=cl(a)}
// captions: one word at a time
const RED=/sneez|scream|fix|falling|baby|choo|fast|inch|roof/i;
const words=[];for(const l of T.lines){const w=l.text.replace(/\.\.\./g,'… ').split(/\s+/).filter(Boolean);const wt=w.map(s=>s.length+2+(/[….!?,]$/.test(s)?3:0));const sum=wt.reduce((a,b)=>a+b);let c=l.start;w.forEach((s,i)=>{const d=(l.end-l.start)*wt[i]/sum;words.push({s:s.replace(/[….,]+$/,''),a:c,b:c+d});c+=d})}
function caption(t){const el=$('cap');let w=null;for(let i=0;i<words.length;i++){const q=words[i],n=words[i+1];if(t>=q.a&&t<Math.min(n?n.a:99,q.b+.25))w=q}
 if(!w){el.textContent='';return}el.textContent=w.s.toUpperCase();const u=t-w.a;el.style.transform=`scale(${u<.09?.7+u/.09*.42:1.12-cl((u-.09)/.07)*.12})`;el.style.color=RED.test(w.s)?'#ff2a3c':'#ffe81f';el.style.fontSize=(w.s.length>9?104:128)+'px'}
// ---------- timeline ----------
const cutAt=id=>L[id].start-.18;
const CHOO=25.2, BABY=L.o.end-.45, END=L.o.end+.55;
window.renderFrame=function(t){
 for(const i of['hud','bub','end'])$(i).style.display='none';lx.clearRect(0,0,1080,1920);flash('#fff',0);
 let sc,shake=0;
 const seg=(a,b)=>cl((t-a)/(b-a));
 if(t<cutAt('b')){sc=room;const tl=t-.28;roomState(t,tl*.55);rHero.set(t<.28?'ah':t<1.25?'sneeze':'shock');
  const snap=t<.28?-t*.8:Math.max(0,1-(t-.28)*1.6)*.45;rHero.head.rotation.x=snap;rHero.pose(-.5,-.5,0,0,.2+cl(tl)*.9);heroDesk.position.z=5+cl(tl*4)*3.5;
  const y=rHero.g.position.y;look(lerpV(V(0,5.2,10.2),V(1.6,5.4,13),sm(seg(.28,2.3))),V(0,4.6+y*.8,3),44);
  shake=t>.28?Math.max(0,1-(t-.28)/1.1)*.5:.04;doBurst(room,V(0,4.4+y,4),t-.28,.55);
  if(t>.28&&t<1.5)bubble('ACHOOOO!!',540,520,t-.28,-7);flash('#fff',t>.28?.85-(t-.28)*5:0);
  hud('SNEEZE METER',t<.28?'99%':'BOOM!',1,'#ff2a3c')}
 else if(t<cutAt('c')){sc=room;roomState(t,(t-.28)*.75);rHero.set('shock');rHero.flail(t,1,.6);const k=seg(cutAt('b'),cutAt('c'));
  look(V(mix(-7,5,sm(k)),mix(6,9,k),25),V(0,mix(5,10,k),-5),56);doBurst(room,V(0,0,0),9)
  if(t>L.b.start+1.2)rTeach.set('yell');else rTeach.set('shock');rTeach.flail(t,4)}
 else if(t<cutAt('e')){sc=room;roomState(t,3.3+(t-cutAt('c'))*.12);rHero.set(t<cutAt('d')?'worry':'shock');rHero.flail(t,2,.35);const y=rHero.g.position.y;
  const k=seg(cutAt('c'),cutAt('e'));look(V(mix(1.5,-1.2,k),y+5.2,mix(14,10.5,sm(k))),V(0,y+4.7,3),44);
  if(t<cutAt('d')){const p=sm(seg(L.c.start,L.c.end));hud('SNEEZE POWER',Math.round(mix(100,1000,p))+'%',p,'#c34bff');shake=p*.12}
  else{hud('GRAVITY','OFF',1,'#ff2a3c');shake=.1}}
 else if(t<cutAt('f')){sc=roofS;const u=t-cutAt('e')-.35;
  for(const q of debris){const v=Math.max(0,u);q.d.position.set(q.x+q.vx*v,12.4+q.vy*v-3*v*v,q.z+q.vz*v);q.d.rotation.set(q.r*v,q.r*v*.7,0)}
  for(const s of shooters){const v=Math.max(0,u-s.dl);s.a.g.position.set(s.x*(1+v*.5),6+s.v*v,-6+v*3);s.a.g.visible=v>0;s.a.g.rotation.z=Math.sin(v*3+s.ph)*.5;s.a.set('shock');s.a.flail(t,s.ph)}
  const k=sm(seg(cutAt('e')+.5,cutAt('f')));look(V(15,9,34),V(0,mix(11,27,k),-6),58);shake=u>0?Math.max(0,1-u)*.9+.05:.15*seg(cutAt('e'),cutAt('e')+.35);
  if(u>0)flash('#fff',.7-u*4);if(u>0&&u<1.1)bubble('CRASH!!',540,500,u,6);speedLines(u>.3?.35:0,true,t)}
 else if(t<cutAt('l')){sc=skyS;
  for(const q of fl){q.o.visible=true;q.o.position.set(q.x+Math.sin(t*.5+q.ph)*1.5,q.y+Math.sin(t*.9+q.ph)*1.2,q.z);q.o.rotation.set(Math.sin(t*.6+q.ph)*.4,q.ph+t*q.r*.5,Math.cos(t*.5+q.ph)*.5);if(q.a){q.a.set('shock');q.a.flail(t*.6,q.ph)}}
  const hy=34+Math.sin(t*1.4)*.5,ty=34+Math.sin(t*1.2+2)*.5;
  sHero.g.position.set(-2.1,hy,4);sHero.g.rotation.set(0,.25,Math.sin(t*.8)*.08);sHero.rest();sHero.set('worry');sHero.pose(-.3,-.3,.2,-.2,.55);
  sTeach.g.position.set(3.2,ty,2);sTeach.g.rotation.set(0,-.5,-.1);sTeach.rest();sTeach.set('angry');sTeach.pose(-.2,-.2,.1,-.3,.5);giant.visible=false;
  const H=V(-2.1,hy+4.5,4),Tc=V(3.2,ty+4.5,2);
  if(t<cutAt('g')){const k=sm(seg(cutAt('f'),cutAt('g')));look(V(mix(8,-6,k),mix(50,44,k),mix(30,34,k)),V(0,mix(34,36,k),-18),62);hud('GRAVITY','OFF',1,'#ff2a3c')}
  else if(t<cutAt('h')){sTeach.set(t>L.g.start?'yell':'angry');sTeach.pose(-2.3,-1.5,.2,-.2,.5+Math.sin(t*22)*.12);const k=seg(cutAt('g'),cutAt('h'));look(Tc.clone().add(V(-3.4,.2,mix(10,7.6,sm(k)*1.6))),Tc.clone().add(V(0,-.3,0)),44);
   const u=t-(L.g.start+(L.g.end-L.g.start)*.62);if(u>0){bubble('FIX IT!!',540,430,u);shake=Math.max(0,.45-u*.35)}}
  else if(t<cutAt('i')){const k=sm(seg(cutAt('h'),cutAt('i')));look(V(mix(1.5,-.5,k),hy+5.5,mix(22,19,k)),V(.4,hy+3.6,3),50);sHero.set(t>L.h.start+2?'shock':'worry');
   const second=t>L.h.start+(L.h.end-L.h.start)*.58;hud(second?'GRAVITY SWITCH':'GRAVITY',second?'SNEEZE x2':'OFF',1,second?'#2bff7a':'#ff2a3c')}
  else if(t<cutAt('j')){sHero.set('smile');sHero.pose(-.1,-.1,.15,-.15,.9+Math.sin(t*5)*.08);sHero.head.rotation.z=.18;look(H.clone().add(V(1,.1,8.2)),H.clone().add(V(0,-.25,0)),44);hud('SNEEZE METER','0%',.03,'#2bff7a')}
  else if(t<cutAt('k')){const p=seg(L.j.start+.5,L.j.start+1.35);giant.visible=true;giant.scale.setScalar(1);giant.position.set(mix(7,-.95,sm(p)),hy+mix(4.6,3.95,p),mix(4,5.3,sm(p)));giant.rotation.set(0,-.35,Math.sin(t*18)*.12*p);
   sTeach.g.position.set(mix(6,2.4,sm(p)),hy,3);sTeach.set('yell');sTeach.pose(-.2,-1.6,0,0,.3);sHero.set(p<.8?'worry':'ah');
   look(V(.8,hy+5.2,mix(20,16,sm(seg(cutAt('j'),cutAt('k'))))),V(-.3,hy+3.9,4),48);const m=sm(seg(L.j.start+1.2,L.j.end+.1));hud('SNEEZE METER',Math.round(m*64)+'%',m*.64,'#ffc81c');shake=p>.9?.08:0}
  else if(t<CHOO){const k=seg(cutAt('k'),CHOO);sHero.set('ah');sHero.head.rotation.x=-.35*sm(k)+Math.sin(t*34)*.025*k;sHero.nose.scale.setScalar(1+k*.65+Math.sin(t*26)*.07*k);
   look(H.clone().add(V(.9,-.1,mix(7.5,4.1,sm(k)))),H.clone().add(V(0,0,0)),44);giant.visible=true;giant.scale.setScalar(.6);giant.position.set(-.55,hy+2.7,5.6);giant.rotation.set(-.4,-.3,Math.sin(t*20)*.1);
   const m=mix(.64,.99,k);hud('SNEEZE METER',Math.round(m*100)+'%',m,'#ff2a3c');shake=k*.18;flash('#ff1030',k*k*.28*(1+Math.sin(t*16)))}
  else{const u=t-CHOO;sHero.nose.scale.setScalar(1);sHero.set('sneeze');sHero.head.rotation.x=Math.max(0,.6-u*.7);look(H.clone().add(V(2,.6,8.5+sm(u)*5)),H.clone(),48);shake=Math.max(0,.8-u*.8);
   doBurst(skyS,H.clone().add(V(0,-.4,1)),u,.6);flash('#fff',.9-u*4.5);bubble('CHOOOOO!!!',540,500,u,-8);sTeach.set('shock');sTeach.g.position.z=2-u*5;sTeach.g.rotation.z=u*2}
  doBurstOff(skyS,t)}
 else if(t<cutAt('n')){sc=skyS;giant.visible=false;sHero.nose.scale.setScalar(1);const fallStart=L.l.start+1.1;const f=Math.max(0,t-fallStart),drop=f<1?f*f*3:3+(f-1)*9;
  for(const [i,q] of fl.entries()){q.o.position.set(q.x*.8,q.y-drop*(1+(i%4)*.07),q.z);q.o.rotation.set(Math.sin(t*2+q.ph)*.3*cl(f),q.ph,Math.cos(t*2+q.ph)*.3*cl(f));if(q.a){q.a.set('shock');f>0?q.a.pose(-2.9,-2.9,.3*Math.sin(t*14+q.ph),-.3*Math.sin(t*14+q.ph),.5):q.a.flail(t*.3,q.ph,.3)}}
  const hy=40-drop;for(const [a,x,z] of [[sHero,-2,6],[sTeach,2.2,5]]){a.g.position.set(x,hy+(a===sTeach?.5:0),z);a.g.rotation.set(0,a===sHero?.2:-.3,Math.sin(t*3+x)*.1*cl(f));a.rest();a.set(f>0?'sneeze':'shock');f>0?a.pose(-2.9+Math.sin(t*19+x)*.25,-2.9-Math.sin(t*19)*.25,Math.sin(t*15)*.4,-Math.sin(t*15)*.4,.55):a.pose(-.3,-.3,0,0,.8)}
  if(t<fallStart){const k=seg(cutAt('l'),fallStart);look(V(0,hy+13,17),V(0,hy+1.5,3),56);for(const a of[sHero,sTeach])a.head.rotation.x=t>L.l.start+.7?.5:0;hud('GRAVITY','ON',1,'#2bff7a')}
  else{if(t<cutAt('m')){look(V(1,hy+19,16),V(0,hy-3,0),62)}else{const k=seg(cutAt('m'),cutAt('n'));look(V(mix(3,-3,k),hy+3.5,19),V(0,hy+3.8,4),52)}
   const alt=Math.max(40,Math.round(5280*(1-sm(seg(fallStart,cutAt('n')))*.99)));hud('HEIGHT',alt.toLocaleString('en-US')+' FT',alt/5280,'#ff2a3c');speedLines(cl(f*1.4)*.6,false,t);shake=cl(f)*.22}
  doBurstOff(skyS,t)}
 else if(t<cutAt('o')||t>=BABY){sc=skyS;giant.visible=false;const up=Math.max(0,t-BABY-.1);const k=sm(seg(cutAt('n'),cutAt('o')));
  const y=t<BABY?mix(1.3,.28,Math.pow(seg(cutAt('n'),cutAt('n')+1.7),.45)):.28+up*up*16+up*3;
  for(const [i,q] of fl.entries()){q.o.position.set(q.x*.45,y+1+(i%5)*.8+up*(i%3),-6-(i*1.7));q.o.rotation.set(0,q.ph,Math.sin(q.ph)*.4+up*q.r);if(q.a){q.a.set('shock');q.a.pose(-2.6,-2.6,.3,-.3,.8)}}
  for(const [a,x] of [[sHero,-1.9],[sTeach,2.1]]){a.rest();a.g.position.set(x,y+1.15,6);a.g.rotation.set(1.3,0,x*.06+up*x*.2);a.set(t>=BABY&&up>.3?'shock':'sneeze');a.head.rotation.x=-1.15;a.pose(-2.7,-2.7,.15,-.15,.5)}
  if(t<BABY){look(V(mix(3.5,1.5,k),mix(4.2,3,k),mix(29,24.5,k)),V(0,2,8),48);sHero.set('shock');sTeach.set('shock');hud('HEIGHT','1 INCH',.02,'#ff2a3c')}
  else{look(V(7,3,21),V(0,3+y*.75,5),54);hud('GRAVITY','OFF',1,'#ff2a3c');speedLines(cl(up)*.5,true,t);shake=Math.max(0,.4-up*.3)}
  doBurstOff(skyS,t)}
 else{sc=babyS;const sn=L.o.start+(L.o.end-L.o.start)*.55;const u=t-sn;baby.rest();baby.set(u<-.35?'smile':u<0?'ah':'sneeze');baby.head.rotation.x=u<0?-.3*cl((u+.35)/.35):Math.max(0,.45-u);baby.pose(-1.2,-1.2,-1.5,-1.5,.3);paci.visible=u<0;
  const k=sm(seg(cutAt('o'),BABY));look(lerpV(V(4,8,20),V(1.2,4.6,13.2),k),V(0,3.1,6.4),42);if(u>0){doBurst(babyS,V(0,2.9,7.3),u,.25);bubble('achoo!',640,620,u,8);shake=Math.max(0,.2-u*.4)}}
 if(t>=END){$('end').style.display='block';$('end').style.opacity=cl((t-END)/.18);$('eb').style.transform=`scale(${1+Math.sin((t-END)*7)*.05})`;$('hud').style.display='none'}
 caption(t<END?t:-1);
 if(shake){cam.position.x+=Math.sin(t*97)*shake*.55;cam.position.y+=Math.sin(t*83+1)*shake*.55;cam.rotation.z+=Math.sin(t*61)*shake*.025}
 const sun=sc.userData.sun;sun.target.position.set(cam.position.x*.2,Math.max(0,cam.position.y-8),0);sun.position.copy(sun.target.position).add(V(25,60,35));
 renderer.render(sc,cam)}
function doBurstOff(sc,t){if(t<CHOO||t>CHOO+1.5)for(const q of burst)q.m.visible=false}
window.ready=true;
