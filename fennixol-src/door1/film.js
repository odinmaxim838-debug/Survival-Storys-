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
 if(kind==='greed'){x.font='90px sans-serif';x.textAlign='center';x.fillStyle='#0a8a30';x.fillText('$',82,132);x.fillText('$',174,132);x.fillStyle='#14100e';mouthO(44,32,196)}
 if(kind==='yell'){eye(82,16);eye(174,16);l(52,56,108,80);l(204,56,148,80);mouthO(46,38,194)}
})}
const FACES=Object.fromEntries(['smile','worry','shock','sneeze','ah','angry','yell','greed'].map(k=>[k,new THREE.MeshBasicMaterial({map:faceTex(k),transparent:true})]));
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
// ---------- stage ----------
const town=scene('#3a7cf0','#ffd0ee');city(town);
const hero=avatar(HERO),pal=avatar({shirt:0x17b58a,pants:0x333a55,skin:0x8a5330,hair:0x17110f,band:0xffc81c});town.add(hero.g,pal.g);
const DX=[-5.6,0,5.6],COL=[0xe8222e,0x1c5cf0,0xffc414];
function numTex(n){return canvasTex(256,256,x=>{x.fillStyle='#fff';x.beginPath();x.arc(128,128,118,0,7);x.fill();x.lineWidth=18;x.strokeStyle='#111';x.stroke();x.fillStyle='#111';x.font='170px LG';x.textAlign='center';x.fillText(n,128,188)})}
function portalTex(a,b){return canvasTex(256,512,(x,w,h)=>{const g=x.createRadialGradient(128,256,10,128,256,300);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,w,h)})}
const doors=DX.map((dx,i)=>{const g=group(town,dx,0,0);for(const x of[-2.55,2.55])box(.55,10.4,1.2,0x2a2440,.15,x,5.2,0,g);box(5.65,.7,1.25,0x2a2440,.15,0,10.55,0,g);
 const inside=new THREE.Mesh(new THREE.PlaneGeometry(4.6,10.2),new THREE.MeshBasicMaterial({map:[portalTex('#ff8a30','#3a0008'),portalTex('#2a1070','#000005'),portalTex('#ffffd0','#e09000')][i]}));inside.position.set(0,5.1,-.45);g.add(inside);
 const pivot=group(g,-2.28,0,.2);const leaf=group(pivot,2.28,0,0);box(4.5,10.1,.45,COL[i],.18,0,5.1,0,leaf);for(const y of[2.7,7.4])box(3.2,3.4,.12,new THREE.MeshStandardMaterial({color:COL[i],roughness:.3,emissive:COL[i],emissiveIntensity:.22}),.06,0,y,.25,leaf);
 box(.45,.45,.45,0xf4f4f4,.2,1.65,5,.45,leaf);
 const num=new THREE.Mesh(new THREE.PlaneGeometry(2.4,2.4),new THREE.MeshBasicMaterial({map:numTex(i+1),transparent:true}));num.position.set(0,12.4,.3);g.add(num);
 return{g,pivot,inside,open(k){pivot.rotation.y=-k*1.9;inside.visible=k>.02}}});
// giant angry baby behind red
const baby=avatar({shirt:0xffffff,pants:0xffffff,skin:0xffd7ae,hair:0xd8a030});town.add(baby.g);
// black hole
const hole=group(town,0,5.2,-.25);const core=new THREE.Mesh(new THREE.CircleGeometry(1.25,40),new THREE.MeshBasicMaterial({color:0x000000}));core.position.z=.12;hole.add(core);
const rings=[0xb04cff,0x4cc8ff,0xff4cd8].map((c,i)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(1.45+i*.32,.13,8,50,4.6),new THREE.MeshBasicMaterial({color:c}));m.position.z=.1-i*.02;hole.add(m);return m});
const junk=[];seed=31;for(let i=0;i<46;i++){const m=box(.35+rnd()*.5,.35+rnd()*.5,.35+rnd()*.5,[0xf08a1c,0x2fbf4a,0xf4f4f4,0xe83b9c][i%4],.08,0,0,0,town);junk.push({m,a:rnd()*6.28,r:5+rnd()*9,z:2+rnd()*14,ph:rnd()})}
// delete cubes
const bits=[];seed=53;for(let i=0;i<70;i++){const m=box(.45,.45,.45,[0x17b58a,0x333a55,0x8a5330,0xffffff][i%4],.04,0,0,0,town);bits.push({m,d:V(rnd()-.5,rnd()*.9-.2,rnd()*.7+.1).normalize(),s:4+rnd()*11,sp:rnd()*12})}
// money
function billTex(bite){return canvasTex(256,128,x=>{x.fillStyle='#35c860';x.fillRect(0,0,256,128);x.strokeStyle='#0c6a2c';x.lineWidth=12;x.strokeRect(6,6,244,116);x.fillStyle='#0c6a2c';x.textAlign='center';if(!bite){x.font='90px LG';x.fillText('$',128,96)}else{x.fillStyle='#111';x.fillRect(30,58,196,56);x.fillStyle='#fff';for(let i=0;i<7;i++){const a=30+i*28;x.beginPath();x.moveTo(a,58);x.lineTo(a+14,86);x.lineTo(a+28,58);x.fill();x.beginPath();x.moveTo(a,114);x.lineTo(a+14,88);x.lineTo(a+28,114);x.fill()}x.fillStyle='#e8222e';for(const c of[80,176]){x.beginPath();x.arc(c,34,15,0,7);x.fill()}}})}
const billM=new THREE.MeshBasicMaterial({map:billTex(false),side:THREE.DoubleSide}),biteM=new THREE.MeshBasicMaterial({map:billTex(true),side:THREE.DoubleSide});
const bills=[];seed=67;for(let i=0;i<150;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.75),billM);town.add(m);bills.push({m,x:(rnd()-.5)*18,y:rnd()*20,z:rnd()*15-1,v:4+rnd()*5,ph:rnd()*9})}
const monster=group(town);box(7,4.6,2,0x2aa84e,.7,0,0,0,monster);const mf=new THREE.Mesh(new THREE.PlaneGeometry(6.6,3.7),biteM);mf.position.z=1.03;monster.add(mf);for(const x of[-4.1,4.1])box(1.2,2.8,.9,0x2aa84e,.4,x,-.6,0,monster);
const gold=group(town,5.6,0,2.5);seed=88;for(let i=0;i<40;i++)box(1.1,.35,.8,0xffc81c,.1,(rnd()-.5)*5,rnd()*.9,(rnd()-.5)*2.5,gold).rotation.y=rnd()*3;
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
const RED=/delete|red|angry|black|hole|help|teeth/i;
const words=[];for(const l of T.lines){const w=l.text.replace(/\.\.\./g,'… ').split(/\s+/).filter(Boolean);const wt=w.map(s=>s.length+2+(/[….!?,]$/.test(s)?3:0));const sum=wt.reduce((a,b)=>a+b);let c=l.start;w.forEach((s,i)=>{const d=(l.end-l.start)*wt[i]/sum;words.push({s:s.replace(/[….,]+$/,''),a:c,b:c+d});c+=d})}
function caption(t){const el=$('cap');let w=null;for(let i=0;i<words.length;i++){const q=words[i],n=words[i+1];if(t>=q.a&&t<Math.min(n?n.a:99,q.b+.25))w=q}
 if(!w){el.textContent='';return}el.textContent=w.s.toUpperCase();const u=t-w.a;el.style.transform=`scale(${u<.09?.7+u/.09*.42:1.12-cl((u-.09)/.07)*.12})`;el.style.color=RED.test(w.s)?'#ff2a3c':'#ffe81f';el.style.fontSize=(w.s.length>9?104:128)+'px'}
// ---------- timeline ----------
const cutAt=id=>L[id].start-.1;
const REDOPEN=L.c.start+.75, ZAP=L.d.start+1.05, BLUE=L.e.start+.75, KICK=L.g.start+1.15, END=T.total-1.0;
const home=(t)=>{doors.forEach(d=>d.open(0));hero.g.position.set(0,0,9);hero.g.rotation.set(0,Math.PI,0);hero.set('worry')};
const wide=(k)=>look(V(0,mix(12,10,k),mix(31,32,k)),V(0,6,0),mix(53,52,k));
window.renderFrame=function(t){
 for(const i of['hud','bub','end'])$(i).style.display='none';lx.clearRect(0,0,1080,1920);flash('#fff',0);for(const q of burst)q.m.visible=false;
 const seg=(a,b)=>cl((t-a)/(b-a));let shake=0;
 const cur=['j','i','h','g','f','e','d','c','b'].find(k=>t>=cutAt(k))||'a';
 hero.rest();pal.rest();baby.rest();home(t);
 pal.g.visible=false;pal.g.position.set(-5.6,0,5);pal.g.rotation.set(0,Math.PI,0);pal.g.scale.setScalar(1);
 baby.g.visible=false;hole.visible=false;gold.visible=false;monster.visible=false;
 for(const q of junk)q.m.visible=false;for(const q of bits)q.m.visible=false;for(const q of bills)q.m.visible=false;
 doors.forEach((d,i)=>{d.g.position.set(DX[i],0,0);d.g.rotation.set(0,0,0)});
 const rattle=(i,s)=>{doors[i].g.position.x+=Math.sin(t*61+i*2)*.12*s;doors[i].g.rotation.z=Math.sin(t*47+i)*.018*s};
 const showBaby=(k,lean)=>{baby.g.visible=true;baby.g.position.set(-5.6,-2.2,mix(-2,.9,k));baby.g.scale.setScalar(mix(1.2,1.75,k));baby.set('yell');baby.pose(-1.5-lean,-1.5-lean,0,0,.25);baby.head.rotation.z=Math.sin(t*13)*.08};
 const money=(bite,start)=>{const u=t-start;for(const q of bills){const y=((q.y-u*q.v)%20+20)%20;q.m.visible=true;q.m.material=bite?biteM:billM;q.m.position.set(q.x+Math.sin(t*3+q.ph)*.6,y,q.z);q.m.rotation.set(Math.sin(t*4+q.ph)*(bite?.25:1),Math.sin(t*2+q.ph)*(bite?.25:1.3),Math.sin(t*3+q.ph)*.5);q.m.scale.setScalar(bite?1.15+.25*Math.abs(Math.sin(t*14+q.ph)):1)}};
 const spill=(bite)=>{bills.forEach((q,i)=>{const k=(t*.9+q.ph/9)%1,a=q.x/9;q.m.visible=i<65;q.m.material=bite?biteM:billM;q.m.position.set(5.6+a*(.7+k*2.6),5+(q.y/20-.5)*(3+k*9)-k*k*2,.6+k*(2+(q.z+1)*.35));q.m.rotation.set(t*3+q.ph,t*2+q.ph,a);q.m.scale.setScalar(.65+k*.5)})};
 const vortex=(pull)=>{hole.visible=true;rings.forEach((r,i)=>r.rotation.z=-t*(7-i*1.6)+i*2);hole.scale.setScalar(mix(.2,1,pull)+.05*Math.sin(t*20));for(const q of junk){const k=(t*.75+q.ph)%1,r=q.r*(1-k),a=q.a+k*5;q.m.visible=pull>.5;q.m.position.set(Math.cos(a)*r,5.2+Math.sin(a)*r*.8,q.z*(1-k));q.m.rotation.set(t*5+q.ph,t*4,0);q.m.scale.setScalar(1-k*.75)}};
 if(cur==='a'){
  // frame 0: all three doors already exploding with their secrets
  const k=sm(seg(.2,cutAt('b')));wide(k);rattle(0,1);rattle(1,.6);rattle(2,.8);
  doors[0].open(.5+.07*Math.sin(t*19));doors[2].open(.5+.07*Math.sin(t*23));doors[1].open(.5+.05*Math.sin(t*17));vortex(.62);hole.scale.setScalar(.75);for(const q of junk)q.m.visible=false;
  showBaby(.62,0);baby.g.scale.setScalar(1.35);spill(false);
  hero.pose(-.3,-.3,0,0,.9);hero.set('shock');hero.g.rotation.y=Math.PI+Math.sin(t*5)*.5;
  flash('#fff',t<.08?.08-t:0);shake=Math.max(.04,.7-t*1.4)}
 else if(cur==='b'){const u=t-cutAt('b');const k=sm(seg(cutAt('b'),cutAt('c')));wide(1-k*.2);const left=cutAt('c')-t;const n=Math.max(1,Math.ceil(left/(cutAt('c')-cutAt('b'))*3));
  const sel=3-n;rattle(sel,1.5);doors[sel].g.position.z=.9;hero.g.rotation.y=Math.PI+(1-sel)*.55;hero.pose(0,-1.9,0,0,.2);hud('PICK A DOOR',String(n),left/(cutAt('c')-cutAt('b')),'#ffc81c');bubble(String(n),540,1130,(u%((cutAt('c')-cutAt('b'))/3)),0);shake=.05}
 else if(cur==='c'){const k=sm(seg(cutAt('c'),REDOPEN));pal.g.visible=true;pal.g.position.set(-5.6,0,mix(8,3.2,k));pal.pose(k<1?Math.sin(t*14)*.8:-1.8,k<1?-Math.sin(t*14)*.8:-.2,k<1?-Math.sin(t*14)*.8:0,k<1?Math.sin(t*14)*.8:0);pal.set('smile');
  hero.g.position.set(.2,0,8.5);hero.g.rotation.y=Math.PI+.7;const o=sm(seg(REDOPEN,REDOPEN+.35));doors[0].open(o);
  look(V(mix(4,1.5,k),mix(7.5,6.5,k),mix(25,21,k)),V(-4,5,0),50);if(o>.3){showBaby(o*.35,0);shake=.12;flash('#ff1430',.35-(t-REDOPEN-.15))}else rattle(0,.7)}
 else if(cur==='d'){const k=sm(seg(cutAt('d'),L.d.start+.5));doors[0].open(1);doors[0].pivot.rotation.y=-2.2;showBaby(.35+.65*k,seg(ZAP-.35,ZAP)*.7);
  pal.set('yell');pal.g.rotation.y=Math.PI;pal.g.position.set(-3.4,Math.sin(seg(L.d.start,ZAP)*3)*.5,5.2);pal.g.scale.setScalar(.82);pal.flail(t*2,0,.8);pal.g.visible=t<ZAP;
  hero.g.visible=true;hero.g.position.set(.2,0,8.5);hero.g.rotation.y=Math.PI+.7;hero.set('shock');
  look(V(mix(1,-1,k),mix(5,4.5,k),mix(22,20,k)),V(-5,mix(6,5.6,k),0),mix(52,50,k));shake=.1;
  if(t>=ZAP){const u=t-ZAP;for(const q of bits){q.m.visible=true;q.m.position.set(-3.6,2.6,5.2).addScaledVector(q.d,q.s*(1-Math.exp(-u*3)));q.m.position.y=Math.max(.25,q.m.position.y-u*u*6);q.m.rotation.set(u*q.sp,u*q.sp*.7,0)}flash('#ff1430',.7-u*3);shake=Math.max(.08,.8-u*1.5);bubble('DELETED!',540,520,u,-7)}
  else if(t>L.d.start)bubble('WAAAH!',540,430,t-L.d.start,6)}
 else if(cur==='e'){const k=sm(seg(cutAt('e'),BLUE));hero.g.position.set(0,0,mix(9,3.4,k));hero.pose(k<1?Math.sin(t*13)*.7:-.2,k<1?-Math.sin(t*13)*.7:-1.8,k<1?-Math.sin(t*13)*.7:0,k<1?Math.sin(t*13)*.7:0);
  const o=sm(seg(BLUE,BLUE+.3));doors[1].open(o);doors[0].open(0);look(V(mix(7,3,k),mix(9,7,k),mix(27,22,k)),V(0,5,0),50);if(o>0){vortex(o);shake=.2}else rattle(1,.8);hud('DOORS LEFT','2',.66,'#ffc81c')}
 else if(cur==='f'){const k=sm(seg(cutAt('f'),cutAt('g')));doors[1].open(1);doors[1].pivot.rotation.y=-2.3;vortex(1);
  // hero is dragged in, holding the door frame
  hero.g.position.set(-1.6+Math.sin(t*17)*.12,mix(4,5,k)+Math.sin(t*11)*.25,mix(8.6,6.8,k));hero.g.rotation.set(-1.35,.32,Math.sin(t*9)*.12,'YXZ');hero.pose(-2.9,-2.5,Math.sin(t*15)*.5,-Math.sin(t*15)*.5,.3);hero.set('yell');
  look(V(mix(13,10,k),mix(10,8,k),mix(19,17,k)),V(-.5,4.8,2.5),54);shake=.22;speedLines(.45,t);hud('ESCAPE',Math.round(mix(40,9,k))+'%',mix(.4,.09,k),'#ff2a3c')}
 else if(cur==='g'){const p=sm(seg(cutAt('g'),KICK));doors[1].open(1-sm(seg(KICK+.1,KICK+.4)));if(t<KICK+.3){vortex(1)}
  hero.g.position.set(mix(-1,5.6,p),3+Math.sin(p*Math.PI)*5-p*2.2,mix(7,2.2,p));hero.g.rotation.set(mix(-1.35,.5,sm(p*1.6)),Math.PI,Math.sin(p*3)*.5,'YXZ');hero.pose(-2.6,-2.2,-1.5,-.2,.4);hero.set('yell');
  const o=sm(seg(KICK,KICK+.2));doors[2].open(o);look(V(mix(-3,-1,p),8,mix(27,23,p)),V(mix(0,4,p),5,0),54);speedLines(.5*(1-o),t);
  if(t<KICK){rattle(2,.8);shake=.1}else{const u=t-KICK;flash('#ffe26a',.8-u*2.5);shake=Math.max(.1,.8-u*1.8);bubble('BOOM!',540,480,u,-6);doBurst(V(5.6,5,2),u,.8);money(false,KICK)}}
 else if(cur==='h'){const k=sm(seg(cutAt('h'),cutAt('i')));doors[2].open(1);doors[2].pivot.rotation.y=-2.2;money(false,KICK);gold.visible=true;
  const j=Math.abs(Math.sin(t*7));hero.g.position.set(3.4,j*1.7,5.5);hero.g.rotation.set(0,.25+Math.sin(t*5)*.35,0);hero.pose(-2.8+Math.sin(t*14)*.3,-2.8-Math.sin(t*14)*.3,j*.3,-j*.3,.5);hero.set('greed');
  look(V(mix(0,2,k),mix(6,5,k),mix(25,19,k)),V(3.8,4.8,2),52);hud('BALANCE','$'+Math.round(mix(10000,1000000,sm(seg(cutAt('h'),L.h.start+1.2)))).toLocaleString('en-US'),k,'#2bff7a')}
 else if(cur==='i'){const u=t-cutAt('i');const bite=u>.75;doors[2].open(1);doors[2].pivot.rotation.y=-2.2;money(bite,KICK);if(bite)bills.forEach((q,i)=>q.m.visible=i%3==0);gold.visible=true;
  hero.g.position.set(2.8,0,7);hero.g.rotation.set(0,.3,0);hero.set(bite?'yell':'worry');hero.pose(-.4,-.4,0,0,bite?1.4:.4);
  if(bite){const a=sm(cl((u-.75)/.9));monster.visible=true;monster.position.set(5.6,mix(1,8.2,a),mix(-.2,5,a));monster.scale.setScalar(mix(.4,1.15,a)+.07*Math.sin(t*18));monster.rotation.z=Math.sin(t*9)*.09;flash('#ff1430',.6-(u-.75)*3);shake=Math.max(.14,.7-(u-.75));bubble('CHOMP!',540,430,u-.75,-7)}
  look(V(mix(1,-1,seg(cutAt('i'),cutAt('j'))),5,mix(22,26,sm(cl((u-.6)/1)))),V(4,5.6,3),54);hud(bite?'BALANCE':'BALANCE',bite?'$0':'$1,000,000',bite?.04:1,bite?'#ff2a3c':'#2bff7a')}
 else{const k=sm(seg(cutAt('j'),T.total-.2));hero.g.position.set(0,0,9);hero.g.rotation.set(0,mix(0,Math.PI,sm(seg(T.total-.8,T.total-.2))),0);hero.set('shock');hero.pose(-2.6+Math.sin(t*12)*.35,-2.6-Math.sin(t*12)*.35,0,0,.6);
  doors[0].open(.5*k);doors[1].open(.5*k);doors[2].open(.5);showBaby(.62*k,0);baby.g.visible=k>.2;baby.g.scale.setScalar(1.35);vortex(.62);hole.scale.setScalar(.75*k+.01);for(const q of junk)q.m.visible=false;
  spill(k<.85);
  rattle(0,k);rattle(1,k*.6);rattle(2,.8);wide(1-seg(T.total-.9,T.total));shake=.08}
 town.backgroundIntensity=(cur==='e'&&t>BLUE)||cur==='f'?.4:1;
 if(t<1.6){$('hook').style.display='block';$('hook').style.transform=`rotate(-3deg) scale(${t<.14?1.15-t:1.01})`}else $('hook').style.display='none';
 if(t>=END)$('end').style.display='block';
 caption(t);
 if(shake){cam.position.x+=Math.sin(t*97)*shake*.55;cam.position.y+=Math.sin(t*83+1)*shake*.55;cam.rotation.z+=Math.sin(t*61)*shake*.025}
 const sun=town.userData.sun;sun.target.position.set(0,4,0);sun.position.set(18,50,45);
 renderer.render(town,cam)}
window.ready=true;
