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
// ---------- crown / sign ----------
function crown(){const g=new THREE.Group();box(1.2,.28,1.2,0xffc81c,.06,0,0,0,g);for(const x of[-.45,0,.45])box(.26,.5,.26,0xffd84a,.08,x,.35,0,g);box(.2,.2,.2,0xe8222e,.08,0,.3,.55,g);return g}
function sign(){const g=group(null);const tx=canvasTex(1024,560,x=>{x.fillStyle='#ffd21c';x.fillRect(0,0,1024,560);x.strokeStyle='#7a3b12';x.lineWidth=40;x.strokeRect(0,0,1024,560);x.fillStyle='#e8222e';x.textAlign='center';x.font='250px LG';x.fillText('BABY',512,270);x.fillStyle='#1238d8';x.fillText('MAYOR',512,500)});
 const m=new THREE.Mesh(new THREE.PlaneGeometry(15,8.2),new THREE.MeshBasicMaterial({map:tx}));m.position.set(0,16,0);g.add(m);box(15.6,8.8,.6,0x7a3b12,.1,0,16,-.4,g);for(const x of[-6,6])box(.9,12,.9,0x7a3b12,.1,x,6,-.5,g);
 for(let i=0;i<9;i++){const a=i/9*Math.PI*2;const s=box(.9,.9,.4,i%2?0xe8222e:0x1238d8,.2,Math.cos(a)*9.6,16+Math.sin(a)*5.4,0,g)}return g}
// ---------- SCENE: town ----------
const town=scene('#4aa8ff','#ffe6f4');city(town);
const signO=sign();signO.position.set(0,0,-26);town.add(signO);
const pram=stroller();town.add(pram);
const baby=avatar({shirt:0xffffff,pants:0xffffff,skin:0xffd7ae,hair:0xd8a030});baby.g.scale.setScalar(.72);town.add(baby.g);
const paciB=box(.34,.26,.2,0xff4fb0,.1,0,-.34,.74,baby.head);
const bCrown=crown();bCrown.position.set(0,.98,-.05);bCrown.scale.setScalar(.8);baby.head.add(bCrown);
const hero=avatar(HERO),teach=avatar(TEACH);town.add(hero.g,teach.g);
const hCrown=crown();hCrown.position.set(0,1.05,-.05);hero.head.add(hCrown);hCrown.visible=false;
const pac=new THREE.Group();{box(.9,.7,.5,0xff4fb0,.2,0,0,0,pac);const r=new THREE.Mesh(new THREE.TorusGeometry(.5,.12,8,16),M(0xffd21c));r.position.set(0,.2,.4);pac.add(r);
 const halo=new THREE.Mesh(new THREE.SphereGeometry(1.5,16,12),new THREE.MeshBasicMaterial({color:0xfff3a0,transparent:true,opacity:.35}));pac.add(halo);pac.userData.halo=halo}
town.add(pac);
const crowd=[];seed=41;
for(let i=0;i<22;i++){let o,a=null;if(i%4==0)o=car([0xf0c81c,0xe0281c,0x1c6ae0,0xf4f4f4][rnd()*4|0]);else if(i%7==1){o=dog();o.scale.setScalar(1.2)}else{a=avatar(looks());o=a.g}
 town.add(o);const side=rnd()<.5?-1:1;crowd.push({o,a,x:side*(7+rnd()*9),z:-14+rnd()*30,y0:rnd()*6,k:.8+rnd()*.35,ph:rnd()*9,r:rnd()-.5})}
// ---------- particles ----------
const pGeo=new THREE.SphereGeometry(.09,8,6),pMat=new THREE.MeshBasicMaterial({color:0xfff3a0});
const burst=[];seed=77;for(let i=0;i<160;i++){const m=new THREE.Mesh(pGeo,pMat);burst.push({m,d:V(rnd()-.5,(rnd()-.5)*.8,rnd()*.8+.1).normalize(),s:5+rnd()*22,sz:.4+rnd()*1.8})}
function doBurst(origin,u,scale=1){for(const q of burst){if(q.m.parent!==town)town.add(q.m);const k=1-Math.exp(-u*3);q.m.position.copy(origin).addScaledVector(q.d,q.s*k*scale);q.m.position.y-=u*u*1.5;q.m.scale.setScalar(q.sz*scale*cl(1.6-u));q.m.visible=u>0&&u<1.5}}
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
const RED=/sneez|scream|baby|mayor|away|off|fast|floating/i;
const words=[];for(const l of T.lines){const w=l.text.replace(/\.\.\./g,'… ').split(/\s+/).filter(Boolean);const wt=w.map(s=>s.length+2+(/[….!?,]$/.test(s)?3:0));const sum=wt.reduce((a,b)=>a+b);let c=l.start;w.forEach((s,i)=>{const d=(l.end-l.start)*wt[i]/sum;words.push({s:s.replace(/[….,]+$/,''),a:c,b:c+d});c+=d})}
function caption(t){const el=$('cap');let w=null;for(let i=0;i<words.length;i++){const q=words[i],n=words[i+1];if(t>=q.a&&t<Math.min(n?n.a:99,q.b+.25))w=q}
 if(!w){el.textContent='';return}el.textContent=w.s.toUpperCase();const u=t-w.a;el.style.transform=`scale(${u<.09?.7+u/.09*.42:1.12-cl((u-.09)/.07)*.12})`;el.style.color=RED.test(w.s)?'#ff2a3c':'#ffe81f';el.style.fontSize=(w.s.length>9?104:128)+'px'}
// ---------- timeline ----------
const cutAt=id=>L[id].start-.18;
const S0=.28, GON=L.l.start+.35, LAND=GON+2.4, END=L.n.end+.55;
const up=t=>t<S0?0:t<GON?.55*(t-S0):.55*(GON-S0)*(1-sm((t-GON)/2.4));
window.renderFrame=function(t){
 for(const i of['hud','bub','end'])$(i).style.display='none';lx.clearRect(0,0,1080,1920);flash('#fff',0);for(const q of burst)q.m.visible=false;
 const seg=(a,b)=>cl((t-a)/(b-a));const sc=town;let shake=0;
 const U=up(t),off=t>=S0&&t<GON,u0=Math.max(0,t-S0);
 // baby + pram
 pram.position.set(0,U,6);pram.rotation.set(0,0,off?Math.sin(t*1.3)*.05:0);
 baby.rest();baby.g.position.set(0,U-.35,6.5);baby.g.rotation.set(0,0,off?Math.sin(t*1.3)*.05:0);
 baby.set(t<S0?'smile':t<S0+.5?'sneeze':(t>=L.k.end&&t<L.n.start+.2?'smile':t>=L.h.start&&t<L.k.end?'worry':'smile'));
 baby.pose(-1.2,-1.2,-1.5,-1.5,.3);
 if(t>cutAt('d')&&t<cutAt('f')){baby.pose(-1.2,-2.9,-1.5,-1.5,.3);baby.aR.rotation.z=.4}
 if(t>=L.m.start-.2){baby.pose(-1.2,-1.5,-1.5,-1.5,.3);baby.aR.rotation.set(-1.5,.6,.35)}
 if(t>=L.b.start&&t<cutAt('h'))baby.g.position.y+=Math.abs(Math.sin(t*9))*.18;
 paciB.visible=t<S0||t>=L.k.end-.25;
 // sneeze pop
 baby.head.rotation.x=t<S0?-.25:Math.max(0,.45-(t-S0)*.7);
 baby.g.updateMatrixWorld(true);const mouth=new THREE.Vector3();paciB.getWorldPosition(mouth);
 // teacher + hero
 teach.rest();teach.g.position.set(4.2,U*1.05+.3,5.5);teach.g.rotation.set(0,-.5,off?Math.sin(t*1.1)*.15:0);teach.set(t<L.f.start?'shock':'yell');if(off)teach.flail(t,4,.5);
 hero.rest();let hp=V(-3.4,U+.2,6.5);hero.g.rotation.set(0,.4,off?Math.sin(t*.9)*.12:0);hero.set(t<cutAt('c')?'shock':t<L.c.end?'yell':(t<L.k.start?'shock':'worry'));if(off)hero.flail(t,1,.5);
 // pacifier
 const pacP=V(mouth.x+.25*u0,mouth.y+1.15*u0+.6*u0*u0*.02,mouth.z+.35+.35*u0);
 let pacShow=t>=S0&&t<L.k.end-.25;pacP.x+=Math.sin(t*.8)*.6;
 const chase=seg(cutAt('j'),L.k.start-.1),grab=t>=L.k.start-.1;
 if(t>=cutAt('j')&&t<L.k.start-.1){const p=sm(chase);hp=lerpV(V(-3.4,U+.2,6.5),pacP.clone().add(V(-1.1,-2.2,.3)),p);hero.pose(-2.9,-2.9,.3*Math.sin(t*14),-.3*Math.sin(t*14),.5);hero.g.rotation.set(-1.2*p,.2,0);hero.set('yell')}
 if(grab&&t<L.k.end-.25){const p=sm(seg(L.k.start-.1,L.k.end-.25));const pp=pacP.clone();const tgt=mouth.clone().add(V(-.5,-1.8,1.3));hp=lerpV(pp.clone().add(V(-1.1,-2.2,.3)),tgt,p);pacP.copy(lerpV(pacP,mouth.clone().add(V(0,0,.5)),p));hero.pose(-2.9,-1.2,.2,-.2,.4);hero.g.rotation.set(-1.0*(1-p)-.3,.2,0);hero.set('yell')}
 if(t>=L.k.end-.25){hp.set(-3.4,U+.2,6.5);hero.rest();hero.set(t>=L.m.start?'shock':'smile')}
 hero.g.position.copy(hp);
 pac.position.copy(pacP);pac.rotation.set(t*3,t*2.4,0);pac.visible=pacShow;pac.userData.halo.visible=t>=cutAt('h')&&t<cutAt('j');
 hCrown.visible=t>=L.m.start+1.2;bCrown.visible=t<L.m.start+1.2;
 // crowd
 for(const q of crowd){const y=q.y0+U*q.k;q.o.position.set(q.x+Math.sin(t*.5+q.ph)*1.3,y,q.z);q.o.rotation.set(Math.sin(t*.6+q.ph)*.4*(off?1:.2),q.ph+(off?t*q.r*.5:0),Math.cos(t*.5+q.ph)*.5*(off?1:.2));if(q.a){q.a.rest();q.a.set(off?'shock':'smile');off&&q.a.flail(t*.6,q.ph)}}
 const B=V(0,U+3.3,6.5),H=hp.clone().add(V(0,4,0));
 // ---- camera / overlays per beat ----
 if(t<cutAt('c')){ // hook: sneeze -> wide float
  const k=sm(seg(.28,4.6));look(lerpV(V(1.2,U+4.4,12.5),V(6,U+9,26),k),lerpV(V(0,U+3.6,6.5),V(0,U+6,4),k),mix(40,52,k));
  if(t>S0&&t<S0+1.3){bubble('achoo!',540,560,t-S0,6);doBurst(mouth,t-S0,.3)}flash('#fff',t>S0?.85-(t-S0)*5:0);shake=t>S0?Math.max(0,.4-(t-S0)*.4):0;
  hud('GRAVITY',t<S0?'ON':'OFF',1,t<S0?'#2bff7a':'#ff2a3c')}
 else if(t<cutAt('d')){look(hp.clone().add(V(1.4,4.3,7)),hp.clone().add(V(0,4.4,0)),44);if(t>L.c.start+.5)bubble('WHO ARE YOU?!',540,520,t-L.c.start-.5);shake=t>L.c.start+.5?.2:0}
 else if(t<cutAt('e')){const k=sm(seg(cutAt('d'),cutAt('e')));look(V(mix(2.5,0,k),U+mix(5,10,k),mix(12,14,k)),lerpV(B,V(0,mix(16,17,k),-26),k),mix(42,50,k));hud('GRAVITY','OFF',1,'#ff2a3c')}
 else if(t<cutAt('f')){const u=t-cutAt('e');look(V(0,mix(13,16,sm(u/1.2)),mix(-4,3,sm(u/1.2))),V(0,16,-26),50);if(u>0&&u<1.1)flash('#fff',.8-u*3);shake=Math.max(0,.5-u*.4);const k=sm(u/.3);signO.scale.setScalar(1)}
 else if(t<cutAt('h')){const k=seg(cutAt('f'),cutAt('h'));look(B.clone().add(V(mix(2.2,-1.5,k),mix(1,.8,k),mix(7.5,6.2,k))),B.clone().add(V(0,.8,0)),44);
  if(t>L.f.start+.9&&t<L.f.start+2.3)bubble('A BABY?!',540,500,t-L.f.start-.9,5);
  if(t>=cutAt('g')){const w=Math.floor((t-L.g.start)*3.2);const on=w%2==1&&t<L.g.end;hud('GRAVITY',on?'ON':'OFF',1,on?'#2bff7a':'#ff2a3c');shake=.1}}
 else if(t<cutAt('i')){const k=sm(seg(cutAt('h'),cutAt('i')));look(pacP.clone().add(V(mix(1.5,3,k),mix(-.5,-3,k),mix(6,12,k))),lerpV(pacP,B,k*.7),44);hud('PACIFIER','GRAVITY KEY',1,'#ffc81c')}
 else if(t<cutAt('j')){const k=sm(seg(cutAt('i'),cutAt('j')));look(V(mix(6,2,k),U+5,mix(24,17,k)),lerpV(B.clone().add(V(0,3,0)),pacP,.5+k*.4),50);hud('PACIFIER','MISSING',.05,'#ff2a3c');if(t>L.i.start+.3)baby.set('worry')}
 else if(t<L.k.start-.1){const ph=seg(cutAt('j'),L.k.start);look(lerpV(hp.clone().add(V(4,-3,10)),pacP.clone().add(V(3,-1,8)),ph),lerpV(hp.clone().add(V(0,4,0)),pacP,ph),56);speedLines(.55,t);shake=.15;hud('HEIGHT',Math.round(hp.y*14)+' FT',cl(hp.y/40),'#ff2a3c')}
 else if(t<L.k.end-.25){const k=sm(seg(L.k.start,L.k.end-.25));look(lerpV(pacP.clone().add(V(2.5,.5,7)),mouth.clone().add(V(1.6,.4,4.4)),k),lerpV(pacP,mouth,k),mix(46,36,k));hud('PACIFIER','GOT IT!',1,'#2bff7a')}
 else if(t<cutAt('m')){const k=seg(L.k.end-.25,cutAt('m'));
  const g=sm(seg(GON,LAND));if(t>=L.k.end-.25){const f=cl(1-(t-(L.k.end-.25))*4);flash('#2bff7a',f*.7)}
  look(lerpV(V(3,U+5,15),V(8,U+10,26),sm(seg(GON,LAND))),V(0,U+4,6),mix(44,54,sm(seg(GON,LAND))));
  hud('GRAVITY',t>=GON?'ON':'OFF',1,t>=GON?'#2bff7a':'#ff2a3c');if(t>=GON&&t<GON+2)doBurst(V(0,U+4,6.5),t-GON,.5)}
 else if(t<cutAt('n')){const k=sm(seg(cutAt('m'),cutAt('n')));look(B.clone().add(V(mix(2.2,.8,k),mix(1,.6,k),mix(8,5.5,k))),B.clone().add(V(0,.7,0)),42);baby.set('smile');
  if(t>L.m.start+1.2){bubble('YOU!',540,520,t-L.m.start-1.2,6);flash('#fff',.5-(t-L.m.start-1.2)*3)}}
 else {const k=sm(seg(cutAt('n'),L.n.end));look(hp.clone().add(V(mix(1,-.5,k),mix(5,4.6,k),mix(9,5.6,k))),hp.clone().add(V(0,4.5,0)),42);hero.set('shock');if(t>L.n.start+.3)bubble('MAYOR?!',540,520,t-L.n.start-.3,-6);shake=.06}
 if(t>=END){$('end').style.display='block';$('end').style.opacity=cl((t-END)/.18);$('eb').style.transform=`scale(${1+Math.sin((t-END)*7)*.05})`;$('hud').style.display='none'}
 caption(t<END?t:-1);
 if(shake){cam.position.x+=Math.sin(t*97)*shake*.55;cam.position.y+=Math.sin(t*83+1)*shake*.55;cam.rotation.z+=Math.sin(t*61)*shake*.025}
 const sun=sc.userData.sun;sun.target.position.set(cam.position.x*.2,Math.max(0,cam.position.y-8),0);sun.position.copy(sun.target.position).add(V(25,60,35));
 renderer.render(sc,cam)}
window.ready=true;
