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
const town=scene('#4aa8ff','#ffe6f4');const cityG=city(town);
const hero=avatar(HERO),teach=avatar(TEACH),baby=avatar({shirt:0xffffff,pants:0xffffff,skin:0xffd7ae,hair:0xd8a030});baby.g.scale.setScalar(.72);town.add(hero.g,teach.g,baby.g);
const hCrown=crown();hCrown.position.set(0,1.05,-.05);hero.head.add(hCrown);
// tower + giant tissue
const TZ=-30,TH=30;const tower=group(town,0,0,TZ);box(7,TH,7,0x8a3ae0,.3,0,TH/2,0,tower);for(let y=3;y<TH-2;y+=4)for(const x of[-2,0,2])box(1.2,2,.2,0xffe9a0,.1,x,y,3.55,tower);box(8.4,1,8.4,0xffd21c,.2,0,TH+.4,0,tower);
function sheet(w,h){const geo=new THREE.PlaneGeometry(w,h,14,14),p=geo.attributes.position,b=p.array.slice();const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:0xffffff,emissive:0x555560,side:THREE.DoubleSide,roughness:.9}));m.castShadow=true;
 m.userData.wave=t=>{for(let i=0;i<p.count;i++){const x=b[i*3],y=b[i*3+1];p.setZ(i,Math.sin(x*1.1+t*7)*.35+Math.cos(y*1.3+t*5)*.3)}p.needsUpdate=true;geo.computeVertexNormals()};return m}
const tissue=sheet(7,7);town.add(tissue);const halfL=sheet(3.2,6),halfR=sheet(3.2,6);town.add(halfL,halfR);
// moon with face
const moon=group(town);const moonBall=new THREE.Mesh(new THREE.SphereGeometry(11,40,28),new THREE.MeshStandardMaterial({color:0xf4ecc8,emissive:0x77704a,roughness:1}));moon.add(moonBall);
const moonFace=new THREE.Mesh(new THREE.PlaneGeometry(13,13),FACES.ah);moonFace.position.z=11.4;moon.add(moonFace);
for(const[x,y,r]of[[-7,6,1.8],[7.5,4,1.3],[-6,-7,1.2],[6,-7,2]]){const c=new THREE.Mesh(new THREE.SphereGeometry(r,16,10),M(0xcfc49a));c.position.set(x,y,Math.sqrt(121-x*x-y*y)-r*.6);moon.add(c)}
const crowd=[];seed=41;
for(let i=0;i<30;i++){let o,a=null;if(i%4==0)o=car([0xf0c81c,0xe0281c,0x1c6ae0,0xf4f4f4][rnd()*4|0]);else if(i%7==1){o=dog();o.scale.setScalar(1.2)}else{a=avatar(looks());o=a.g}
 town.add(o);const side=rnd()<.5?-1:1;crowd.push({o,a,x:side*(6+rnd()*8),z:-18+rnd()*30,y0:rnd()*9,k:.7+rnd()*.5,ph:rnd()*9,r:rnd()-.5})}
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
const RED=/sneez|space|tissue|tower|ripped|moon|hard|mayor/i;
const words=[];for(const l of T.lines){const w=l.text.replace(/\.\.\./g,'… ').split(/\s+/).filter(Boolean);const wt=w.map(s=>s.length+2+(/[….!?,]$/.test(s)?3:0));const sum=wt.reduce((a,b)=>a+b);let c=l.start;w.forEach((s,i)=>{const d=(l.end-l.start)*wt[i]/sum;words.push({s:s.replace(/[….,]+$/,''),a:c,b:c+d});c+=d})}
function caption(t){const el=$('cap');let w=null;for(let i=0;i<words.length;i++){const q=words[i],n=words[i+1];if(t>=q.a&&t<Math.min(n?n.a:99,q.b+.25))w=q}
 if(!w){el.textContent='';return}el.textContent=w.s.toUpperCase();const u=t-w.a;el.style.transform=`scale(${u<.09?.7+u/.09*.42:1.12-cl((u-.09)/.07)*.12})`;el.style.color=RED.test(w.s)?'#ff2a3c':'#ffe81f';el.style.fontSize=(w.s.length>9?104:128)+'px'}
// ---------- timeline ----------
const cutAt=id=>L[id].start-.12;
const BACK=L.g.start+1.0, GON=L.h.start+.15, LAND=GON+.75, MOON=cutAt('i'), END=T.total-1.0;
// world lift: already floating on frame 0
const up=t=>t<GON?2.2+.75*Math.min(t,BACK):mix(2.2+.75*BACK,0,sm((t-GON)/(LAND-GON))**1);
window.renderFrame=function(t){
 for(const i of['hud','bub','end'])$(i).style.display='none';lx.clearRect(0,0,1080,1920);flash('#fff',0);for(const q of burst)q.m.visible=false;
 const seg=(a,b)=>cl((t-a)/(b-a));let shake=0;const U=up(t),off=t<GON+.3;
 const space=sm(seg(0,GON))*(1-sm(seg(GON,LAND)));
 hero.rest();teach.rest();baby.rest();
 let hp=V(0,U+.5,6);hero.g.rotation.set(0,.1,0);
 if(off)hero.flail(t,1,.45);
 hero.set(t<.55?'sneeze':t<cutAt('c')?'shock':'worry');
 hero.head.rotation.x=t<.6?.35*(1-t/.6):0;
 // tissue on tower, flutters
 const top=V(0,TH+5.5+Math.sin(t*3)*.3,TZ+1);
 tissue.position.copy(top);tissue.rotation.set(Math.sin(t*2)*.15,Math.sin(t*1.7)*.25,.1);tissue.userData.wave(t);
 // flight to tower
 const grabP=top.clone().add(V(-1.6,-4.6,2.2));
 if(t>=cutAt('e')&&t<cutAt('g')){const p=sm(seg(cutAt('e'),L.f.start+.15));hp=lerpV(V(0,U+.5,6),grabP,p);const fly=p<1;hero.rest();hero.pose(-2.9,-2.9,fly?.35*Math.sin(t*15):.1,fly?-.35*Math.sin(t*15):-.1,.45);hero.g.rotation.set(-.55*(1-p)-.1,Math.PI*.82*(1)+0,0);hero.g.rotation.y=Math.PI-.35;hero.set(fly?'yell':'smile')}
 const RIP=L.f.start+.85,r=Math.max(0,t-RIP);
 tissue.visible=t<RIP;halfL.visible=halfR.visible=t>=RIP&&t<MOON;
 halfL.position.copy(top).add(V(-1.8-r*3,r*1.2-r*r*.4,0));halfR.position.copy(top).add(V(1.8+r*3.4,r*2,0));halfL.rotation.set(r*2,r,.3+r);halfR.rotation.set(-r*1.6,-r,-.3-r*1.4);halfL.userData.wave(t);halfR.userData.wave(t+2);
 if(t>=RIP&&t<cutAt('g'))hero.set('shock');
 if(t>=cutAt('g')){hp=V(0,U+9,-4);hero.rest();hero.g.rotation.set(0,0,0);hero.flail(t,2,.35);hero.set(t<BACK-.45?'ah':t<BACK+.6?'sneeze':'worry');hero.head.rotation.x=t<BACK?-.35*seg(cutAt('g'),BACK):.3*(1-seg(BACK,BACK+.5));
  if(t>=BACK)hp.z-=Math.min(1,(t-BACK)*1.4)*4}
 if(t>=GON){const g=seg(GON,LAND);hp=V(0,mix(U+9,.2,sm(g)*g),2);hero.rest();if(g<1){hero.flail(t*2,0,.7);hero.set('yell')}else{const w=t-LAND;hero.set('worry');hero.pose(-.3,-.3,-.15,.15,.7);hero.body.position.y=-Math.max(0,.9-w*1.6);hero.g.rotation.set(0,.1,0)}}
 if(t<LAND)hero.body.position.y=0;
 if(t>=MOON){hp=V(0,.2,2);hero.rest();hero.g.rotation.set(0,Math.PI,0);hero.pose(-.2,-2.7,0,0,.2);hero.set('shock')}
 hero.g.position.copy(hp);hCrown.visible=true;
 // side characters
 teach.g.position.set(4.6,t<GON?U*1.04:U,2);teach.g.rotation.set(0,-.5,off?Math.sin(t*1.1)*.25:0);teach.set(off?'shock':'angry');off&&teach.flail(t,4,.55);
 baby.g.position.set(-4.4,t<GON?U*1.12+1:U,3);baby.g.rotation.set(0,.5,off?Math.sin(t*2)*.4:0);baby.set(off?'smile':'shock');off&&baby.flail(t,2,.4);
 teach.g.visible=baby.g.visible=t<cutAt('e')||t>=GON;
 for(const q of crowd){const y=t<GON?q.y0+U*q.k:mix(q.y0+up(GON-.01)*q.k,0,cl((t-GON)/(.55+q.k*.2))**2);const f=off&&y>.3;q.o.position.set(q.x+Math.sin(t*.5+q.ph)*1.3,y,q.z);q.o.rotation.set(f?Math.sin(t*.9+q.ph)*.5:0,q.ph+Math.min(t,GON)*q.r*.9,f?Math.cos(t*.7+q.ph)*.6:0);if(q.a){q.a.rest();q.a.set(f?'shock':'worry');f&&q.a.flail(t*.8,q.ph)}}
 // moon
 const mk=sm(seg(MOON,MOON+.7));moon.visible=t>=MOON;moon.position.set(mix(12,0,mk),mix(75,40,mk),-62);moonFace.material=FACES[t<L.i.end-.2?'ah':'sneeze'];moon.scale.setScalar(1+.08*Math.sin(t*9)*seg(MOON+.9,END)+.15*seg(L.i.end-.2,T.total));
 tower.visible=t<MOON;if(t>=MOON){teach.g.visible=baby.g.visible=false}
 for(const q of crowd)q.o.visible=!(t>=cutAt('d')&&t<cutAt('e')&&q.z>-14);if(t>=cutAt('d')&&t<cutAt('e'))teach.g.visible=baby.g.visible=false;
 // sky darkens toward space
 town.backgroundIntensity=t>=MOON?.35:1-.65*space;
 const H=hp.clone().add(V(0,4,0));
 const left=Math.max(0,Math.ceil(cutAt('g')+3-t));
 if(t<cutAt('b')){const k=sm(seg(.35,cutAt('b')));look(lerpV(V(1.2,hp.y+4.8,17.5),V(4.5,hp.y+6,25),k),V(0,hp.y+mix(4,3.6,k),6),mix(44,52,k));
  doBurst(hp.clone().add(V(0,3.4,-1.2)),t+.3,.6);flash('#fff',t<.12?.18-t*1.5:0);shake=Math.max(.05,.55-t*.5);if(t<1.5){bubble('ACHOO!',540,470,t+.15,-6)}
  if(t>.9)hud('GRAVITY','OFF',1,'#ff2a3c')}
 else if(t<cutAt('c')){const k=seg(cutAt('b'),cutAt('c'));look(V(mix(-10,-7,k),U+mix(-3,1,k),mix(28,23,k)),V(0,U+6,-4),58);speedLines(.5,t);shake=.12;hud('SPACE IN',Math.round(mix(900,720,k))+' FT',mix(.75,.6,k),'#ff2a3c')}
 else if(t<cutAt('d')){const k=sm(seg(cutAt('c'),cutAt('d')));look(top.clone().add(V(mix(9,3,k),mix(-3,0,k),mix(30,19,k))),top.clone().add(V(0,-.8,0)),44);hud('GIANT TISSUE','ONLY HOPE',1,'#ffc81c')}
 else if(t<cutAt('e')){const k=sm(seg(cutAt('d'),cutAt('e')));look(V(mix(-14,-8,k),mix(8,14,k),mix(16,10,k)),V(0,mix(22,31,k),TZ),54);shake=.08;hud('SPACE IN',Math.round(mix(600,480,k))+' FT',mix(.5,.4,k),'#ff2a3c');if(t>L.d.start+.6)bubble('SO HIGH!',540,540,t-L.d.start-.6,5)}
 else if(t<cutAt('f')){const k=sm(seg(cutAt('e'),cutAt('f')));look(hp.clone().add(V(mix(7,4,k),mix(1,0,k),mix(14,13,k))),hp.clone().add(V(0,4,-3)),56);speedLines(.6,t);shake=.16;hud('SECONDS LEFT',String(Math.max(3,Math.ceil(8-(t-cutAt('e'))*3))),mix(.6,.25,k),'#ff2a3c')}
 else if(t<cutAt('g')){const k=sm(seg(cutAt('f'),cutAt('g')));look(top.clone().add(V(mix(5,2,k),mix(0,1,k),mix(17,20,k))),top.clone().add(V(0,-1.5,0)),46);
  if(t<RIP){hud('TISSUE','GOT IT!',1,'#2bff7a')}else{flash('#ff1430',.55-(t-RIP)*3);shake=Math.max(.05,.55-(t-RIP));bubble('RIIIP!',540,520,t-RIP,-8);hud('TISSUE','RIPPED',.05,'#ff2a3c')}}
 else if(t<cutAt('h')){const k=sm(seg(cutAt('g'),BACK));look(lerpV(H.clone().add(V(3.5,1.5,13)),H.clone().add(V(.8,.5,7.5)),k).add(V(0,0,t>BACK?(t-BACK)*5:0)),H.clone().add(V(0,.2,0)),44);
  hud('SECONDS LEFT',t<BACK?'1':'...',.08,'#ff2a3c');if(t<BACK){bubble('AH... AH...',540,500,t-cutAt('g'),4);shake=.25*k}else{bubble('CHOOO!',540,500,t-BACK,-8);doBurst(H.clone().add(V(0,.5,1)),t-BACK,.4);flash('#fff',.75-(t-BACK)*3.5);shake=Math.max(0,.7-(t-BACK))}}
 else if(t<MOON){const g=sm(seg(GON,LAND));look(V(mix(7,5,g),hp.y+mix(9,6,g),mix(24,19,g)),V(0,hp.y+mix(2,3,g),2),52);
  hud('GRAVITY',t<GON?'...':'MAX!',1,'#2bff7a');if(t>=GON&&t<LAND){speedLines(.7,t)}if(t>=LAND){const w=t-LAND;shake=Math.max(0,1.3-w*2);flash('#fff',.8-w*4);doBurst(V(0,.8,3),w,.5);bubble('SPLAT!',540,520,w,7)}}
 else {const k=sm(seg(MOON,T.total));look(V(mix(2.5,.5,k),mix(3,2.4,k),mix(21,17,k)),V(0,mix(19,24,k),-30),mix(66,54,k));shake=.05+.35*seg(L.i.end-.2,T.total);
  if(t>L.i.start+.9)bubble('AH... AH...',540,430,t-L.i.start-.9,-5);flash('#fff',Math.max(0,(t-(T.total-.15))*2))}
 if(t<1.6){$('hook').style.display='block';const u=t;$('hook').style.transform=`rotate(-3deg) scale(${u<.14?1.15-u:1.01})`}else $('hook').style.display='none';
 if(t>=END){$('end').style.display='block'}
 caption(t);
 if(shake){cam.position.x+=Math.sin(t*97)*shake*.55;cam.position.y+=Math.sin(t*83+1)*shake*.55;cam.rotation.z+=Math.sin(t*61)*shake*.025}
 const sun=town.userData.sun;sun.target.position.set(cam.position.x*.2,Math.max(0,cam.position.y-8),0);sun.position.copy(sun.target.position).add(V(25,60,35));
 renderer.render(town,cam)}
window.ready=true;
