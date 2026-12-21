// ================= EP12: THE BELL RINGS WHEN YOU LIE (crush Lily, school) =================
const hash=(a,b)=>{let x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x)};
const heartTex=canvasTex(128,128,x=>{x.fillStyle='#ff3d78';x.strokeStyle='#fff';x.lineWidth=7;x.beginPath();x.moveTo(64,114);x.bezierCurveTo(4,70,16,12,64,42);x.bezierCurveTo(112,12,124,70,64,114);x.fill();x.stroke()});
function hbell(){const g=new THREE.Group();const pts=[];for(let i=0;i<=12;i++){const k=i/12;pts.push(new THREE.Vector2(.12+Math.pow(k,2)*.62+(k>.9?.06:0),-k*.9))}
 const b=new THREE.Mesh(new THREE.LatheGeometry(pts,24),new THREE.MeshStandardMaterial({color:0xffc81c,roughness:.25,metalness:.6,side:THREE.DoubleSide}));b.castShadow=true;g.add(b);
 cyl(.09,.09,.7,0x7a3b12,0,.4,0,g,8);ell(.14,.14,.14,0x333333,0,-.95,0,g);return g}
const CX=400,HX=-400;
const town=scene('#2f8cff','#ffe6f4');
const cr=group(town,CX,0,0),hw=group(town,HX,0,0);
// ----- classroom -----
{const g=cr;box(80,1,60,0xc89a62,0,0,-.5,0,g);for(let x=-38;x<=38;x+=4)box(.12,.02,60,0xa87a44,0,x,.02,0,g);
 box(80,24,1,0xf6ecd0,0,0,12,-12,g);box(80,2,1.2,0x7a4a24,0,0,1,-11.6,g);
 const bt=canvasTex(1024,448,(x,w,h)=>{x.fillStyle='#1f3a2e';x.fillRect(0,0,w,h);x.fillStyle='#eef6ee';x.font='bold 92px sans-serif';x.fillText('TEST: BE HONEST',50,150);x.font='64px sans-serif';x.fillText('the bell is listening...',50,260);x.fillStyle='#ffd21c';x.fillText('1 + 1 = ?',50,380)});
 const bd=new THREE.Mesh(new THREE.PlaneGeometry(19,8.3),new THREE.MeshBasicMaterial({map:bt}));bd.position.set(0,10.5,-11.4);g.add(bd);box(20,.5,.5,0x7a4a24,0,0,6.2,-11.3,g);box(20,.5,.5,0x7a4a24,0,0,14.8,-11.3,g);for(const x of[-10,10])box(.5,8.8,.5,0x7a4a24,0,x,10.5,-11.3,g);box(19,.3,.7,0xe8e0d0,.05,0,6,-11,g);
 for(const x of[-17,17]){box(7,8,.4,0x7a4a24,.1,x,11,-11.4,g);box(6,7,.3,new THREE.MeshBasicMaterial({color:0xbfe4ff}),.05,x,11,-11.2,g);box(.3,7,.4,0x7a4a24,0,x,11,-11.1,g);box(6,.3,.4,0x7a4a24,0,x,11,-11.1,g)}
 const ck=canvasTex(128,128,(x)=>{x.fillStyle='#fff';x.beginPath();x.arc(64,64,58,0,7);x.fill();x.strokeStyle='#222';x.lineWidth=8;x.stroke();x.lineWidth=6;x.beginPath();x.moveTo(64,64);x.lineTo(64,24);x.moveTo(64,64);x.lineTo(92,74);x.stroke()});
 const cm=new THREE.Mesh(new THREE.CircleGeometry(1.7,28),new THREE.MeshBasicMaterial({map:ck}));cm.position.set(-24,15,-11.3);g.add(cm);
 const pt=canvasTex(256,320,(x)=>{x.fillStyle='#ffe8a0';x.fillRect(0,0,256,320);x.fillStyle='#c81420';x.font='bold 70px sans-serif';x.textAlign='center';x.fillText('NO',128,100);x.fillText('LYING',128,180);x.font='60px sans-serif';x.fillText('DING!',128,270)});
 const pm=new THREE.Mesh(new THREE.PlaneGeometry(3.2,4),new THREE.MeshBasicMaterial({map:pt}));pm.position.set(-24,9,-11.3);g.add(pm);
 box(2,10,2,0x3a5a9a,.2,28,5,-8,g);
 const d1=desk();d1.scale.setScalar(1.25);d1.position.set(-4.5,0,7.4);g.add(d1);const d2=desk();d2.scale.setScalar(1.25);d2.position.set(4.5,0,7.4);g.add(d2);
 for(const x of[-9,-3,3,9]){const d=desk();d.scale.setScalar(1.2);d.position.set(x,0,.6);g.add(d)}
 for(const x of[-6,0,6]){const d=desk();d.scale.setScalar(1.2);d.position.set(x,0,-4.8);g.add(d)}}
// ----- hallway -----
{const g=hw;const ft=canvasTex(128,128,(x,w,h)=>{x.fillStyle='#e8dcc0';x.fillRect(0,0,w,h);x.fillStyle='#b7a88a';x.fillRect(0,0,64,64);x.fillRect(64,64,64,64)});ft.wrapS=ft.wrapT=THREE.RepeatWrapping;ft.repeat.set(48,16);
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(120,40),new THREE.MeshStandardMaterial({map:ft,roughness:.5}));fl.rotation.x=-Math.PI/2;fl.position.set(0,0,14);fl.receiveShadow=true;g.add(fl);
 box(140,18,1,0xcfe3f2,0,0,9,-7,g);box(140,1.2,1.2,0x5a7ab0,0,0,.6,-6.4,g);
 const cols=[0x2f6ad8,0xe0502a,0x2fa85a,0xe8b61c,0x8a3ae0];for(let i=0,x=-68;x<68;x+=2.7,i++){box(2.5,9.4,1.3,cols[(i*7)%5],.08,x,5.6,-6,g);box(1.6,.25,.2,0x222,0,x,8.8,-5.3,g);box(.3,.9,.2,0xd8d8e0,.05,x+.8,5,-5.3,g);box(1.5,.2,.1,0x111,0,x,7.4,-5.3,g)}
 box(140,.3,.8,0xffc81c,0,0,.12,-4.5,g);
 const sg=canvasTex(512,160,(x)=>{x.fillStyle='#c81420';x.fillRect(0,0,512,160);x.fillStyle='#fff';x.font='bold 84px sans-serif';x.textAlign='center';x.fillText('NO RUNNING',256,112)});
 for(const x of[-6,16,40]){const sm2=new THREE.Mesh(new THREE.PlaneGeometry(7,2.2),new THREE.MeshBasicMaterial({map:sg}));sm2.position.set(x,13,-6.4);g.add(sm2)}
 for(const x of[-30,30]){box(.4,16,.5,0xf4f4f4,0,x,9,-6.2,g)}}
// ----- characters -----
const LILY={id:'lily',shirt:0x15151c,pants:0xe0a878,skin:0xd9a272,hair:0x0c0a10};
const hero=avatar({id:'hero',shirt:0x1238d8,stripe:0xf0a81c,hair:0x3a2214,pack:0x2a8a4a}),mia=avatar({id:'mia',shirt:0xe83b9c,pants:0x4a3a8a,hair:0x4a2a14,bun:true,skin:0xf0c090,pack:0xffd21c}),
 mayor=avatar({id:'mayor',shirt:0x1b9a52,stripe:0xffc81c,hair:0xd8d8e0,glasses:true,stache:true}),lily=avatar(LILY);
const mCrown=crown();mCrown.position.set(0,1.05,-.05);mayor.head.add(mCrown);
seed=5;const kids=[0,1,2,3,4,5,6].map(i=>avatar({id:'kid',...looks()}));
const KP=[[-9,.6],[-3,.6],[3,.6],[9,.6],[-6,-4.8],[0,-4.8],[6,-4.8]];
town.add(hero.g,mia.g,mayor.g,lily.g);kids.forEach(k=>town.add(k.g));
const gary=elephant();town.add(gary);
const bellP=hbell();town.add(bellP);
const HN=90;const hearts=[];for(let i=0;i<HN;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:heartTex,transparent:true,depthWrite:false,fog:false}));m.visible=false;m.renderOrder=6;town.add(m);hearts.push(m)}
const HE=[];let hb=0;function addHearts(t0,x,y,z,n,dur=2.2,spread=3){HE.push({t0,x,y,z,n,dur,spread,b:hb});hb+=n}
// ---------- camera & overlays ----------
const cam=new THREE.PerspectiveCamera(48,1080/1920,.1,900);
const composer=new EffectComposer(renderer,new THREE.WebGLRenderTarget(1080,1920,{type:THREE.HalfFloatType,samples:4}));composer.setSize(1080,1920);composer.addPass(new RenderPass(town,cam));composer.addPass(new UnrealBloomPass(new THREE.Vector2(1080,1920),.3,.6,.85));composer.addPass(new OutputPass());
function look(p,t,fov=48){cam.position.copy(p);cam.fov=fov;cam.updateProjectionMatrix();cam.lookAt(t)}
const $=id=>document.getElementById(id);
function hud(label,val,frac,col){$('hud').style.display='block';$('hl').textContent=label;$('hv').textContent=val;$('hv').style.color=col;$('fill').style.width=(cl(frac)*100)+'%';$('fill').style.background=col}
function proj(v){const p=v.clone().project(cam);return[(p.x*.5+.5)*1080,(-p.y*.5+.5)*1920]}
const Qd=[];function bubble(...a){Qd.push(()=>bubble_(...a))}function tag(...a){Qd.push(()=>tag_(...a))}
function bubble_(text,wp,u,rot=-4,dy=0){const b=$('bub');b.style.display='block';b.innerHTML=text;let[x,y]=proj(wp);x=cl(x,330,750);y=cl(y+dy,360,1040);
 const s=u<.18?.4+u/.18*.8:1.2-cl((u-.18)/.1)*.2;b.style.left=x+'px';b.style.top=y+'px';b.style.transform=`translate(-50%,-50%) rotate(${rot}deg) scale(${s})`}
function tag_(i,text,wp,col='#ffffff'){const e=$('tg'+i);e.style.display='block';e.textContent=text;e.style.color=col;const[x,y]=proj(wp);e.style.left=cl(x,120,960)+'px';e.style.top=cl(y,440,1500)+'px'}
const lx=$('lines').getContext('2d');
function speedLines(a,t){if(a<=0)return;lx.strokeStyle=`rgba(255,255,255,${a})`;seed=(Math.floor(t*30)%97)*131+11;for(let i=0;i<46;i++){const x=rnd()<.5?rnd()*300:780+rnd()*300,y=rnd()*1920,h=120+rnd()*360;lx.lineWidth=3+rnd()*6;lx.beginPath();lx.moveTo(x,y);lx.lineTo(x,y+h);lx.stroke()}}
function flash(c,a){$('flash').style.background=c;$('flash').style.opacity=cl(a)}
// ---------- captions ----------
const RED=/^(lie|lies|bell|crush|ding|yes|no|like|truth|sixty|fifteen|silence|dollars|love)$/i;
const words=[];for(const l of T.lines)for(const w of l.words)words.push({s:w.w.replace(/[.,:!?]+$/,''),a:w.s,b:w.e});
function caption(t){const el=$('cap');let w=null;for(let i=0;i<words.length;i++){const q=words[i],n=words[i+1];if(t>=q.a-.02&&t<Math.min(n?n.a:99,q.b+.28))w=q}
 if(!w){el.textContent='';return}el.textContent=w.s.toUpperCase();const u=t-w.a;el.style.transform=`scale(${u<.09?.7+u/.09*.42:1.12-cl((u-.09)/.07)*.12})`;el.style.color=RED.test(w.s)?'#ff2a3c':'#ffe81f';el.style.fontSize=(w.s.length>9?104:128)+'px'}
// ---------- timeline ----------
const tH0=L.hook.start,tA=L.a.start,tB=L.b.start,tC=L.c.start,tD=L.d.start,tE=L.e.start,tF=L.f.start,tG=L.g.start,tH=L.h.start,tI=L.i.start,tJ=L.j.start,tK=L.k.start;
const W=(id,i)=>L[id].words[i].s;
const BACKCUT=T.total-1.0;
const DINGS=[W('b',2),W('c',3),W('c',7),W('c',14),W('e',15)];
const HUDK=[[W('a',9),60],[W('g',5),15],[W('h',11),5]];
function hudVal(t){if(t<=HUDK[0][0])return 60;for(let i=1;i<HUDK.length;i++){const[a,va]=HUDK[i-1],[b,vb]=HUDK[i];if(t<=b)return va+(vb-va)*(t-a)/(b-a)}return 5}
const P0=(c,dx,dy,dz)=>c.g.position.clone().add(V(dx,dy,dz));
window.renderFrame=function(t0){
 const t=t0>=BACKCUT?(t0-BACKCUT+.12):t0;
 for(const i of['hud','bub','end','tg0','tg1','hook','lies'])$(i).style.display='none';lx.clearRect(0,0,1080,1920);flash('#fff',0);
 const seg=(a,b)=>cl((t-a)/(b-a));let shake=0;
 for(const c of[hero,mia,mayor,lily,...kids]){c.rest();c.g.rotation.set(0,0,0);c.g.visible=false;c.body.position.y=0;c.g.scale.setScalar(1);c.body.scale.setScalar(1)}
 gary.visible=false;bellP.visible=false;hearts.forEach(h=>h.visible=false);
 const inClass=t<tE,inHall=!inClass;cr.visible=inClass;hw.visible=inHall;
 let cp=V(CX,7.4,26),target=V(CX,4.4,3),fov=50;
 const dingN=DINGS.filter(d=>t>=d).length;const lastDing=Math.max(-9,...DINGS.filter(d=>t>=d));
 const dingFx=()=>{for(const d of DINGS){if(t>=d&&t<d+.7){flash('#fff6c0',.35-(t-d)*1.2);shake=Math.max(shake,.1);bubble('DING!',V(target.x,6.5,target.z+3),t-d,-6,-300)}}};
 const run=(c,w)=>{c.pose(Math.sin(w)*.8,-Math.sin(w)*.8,-Math.sin(w)*.7,Math.sin(w)*.7,.1)};
 const speak=(c,a,b)=>{if(t>=a&&t<b)c.set(Math.sin(t*22)>0?'yell':'smile')};
 const tagF=(i,text,c,dy,col)=>tag(i,text,P0(c,0,dy,0),col);
 const seatHero=(x=CX-4.5)=>{hero.g.visible=true;hero.g.position.set(x,0,4);hero.g.rotation.y=.5};
 const seatLily=(x=CX+4.5)=>{lily.g.visible=true;lily.g.position.set(x,0,4);lily.g.rotation.y=-.5};
 const kidsShow=(turn)=>{kids.forEach((k,i)=>{k.g.visible=true;k.g.position.set(CX+KP[i][0],0,KP[i][1]-1.4);k.g.rotation.y=Math.PI*(1-turn)+(turn>0?(KP[i][0]>0?-.3:.3)*turn:0);k.set(turn>.5?'shock':'smile');k.body.position.y=Math.abs(Math.sin(t*3+i))*.03;k.pose(0,0,0,0,.05)})};
 // ===== hook =====
 if(t<tA){
  kidsShow(0);seatHero();hero.set('worry');hero.pose(0,0,0,0,.1);seatLily();lily.set('smile');lily.pose(0,0,0,0,.1);
  const k=sm(seg(0,tA));cp=V(CX+mix(.6,-.2,k),7.4,mix(30,27,k));target=V(CX+.2,4.4,3);fov=52;
  if(t>=W('hook',9))tagF(0,'LILY',lily,7.4,'#ff7ac8');
  if(t<2.7){$('hook').style.display='block';$('hook').style.transform=`rotate(-3deg) scale(${t<.14?1.15-t:1.01})`}
 }
 // ===== a: she asks =====
 else if(t<tB){
  kidsShow(0);const lean=sm(seg(W('a',0),W('a',2)));seatHero();hero.set(t>=W('a',6)?'shock':'worry');hero.pose(0,0,0,0,.1);hero.head.rotation.x=.12;
  seatLily(mix(CX+4.5,CX+2.5,lean));lily.g.rotation.y=-.5-.35*lean;lily.set('smile');lily.pose(0,0,0,0,.1);lily.head.rotation.z=-.15*lean;
  const k=sm(seg(tA,tB));cp=V(CX+mix(0,-.4,k),6.7,mix(26,20.5,k));target=V(CX,4.9,4);fov=mix(50,45,k);
  if(t>=W('a',3)&&t<W('a',7))bubble('DO YOU LIKE<br>ANYONE?',P0(lily,-.8,8.8,0),t-W('a',3),-4,-30);
  if(t>=W('a',2)&&t<W('a',3))tagF(0,'LILY',lily,7.4,'#ff7ac8');
 }
 // ===== b: first ding =====
 else if(t<tC){
  const tn=sm(seg(W('b',3)-.1,W('b',6)));kidsShow(tn);seatHero();hero.set(t<W('b',2)?'yell':'shock');hero.pose(0,0,0,0,.1);
  if(t<W('b',2))speak(hero,W('b',0),W('b',2));seatLily(CX+2.5);lily.g.rotation.y=-.85;lily.set(t>=W('b',2)?'shock':'smile');
  const ms=sm(seg(W('b',7),W('b',8)));if(t>=W('b',7)){mia.g.visible=true;mia.g.position.set(CX-.6,0,mix(-3,10,ms));mia.g.rotation.y=0;mia.set('shock');mia.pose(.6,.6,0,0,.1)}
  const k=sm(seg(tB,tC));cp=V(CX+mix(-.4,.6,k),mix(6.7,7,k),mix(20.5,24,k));target=V(CX,4.8,3);fov=47;
  if(t>=W('b',0)&&t<W('b',1))bubble('NOPE!',P0(hero,.4,8.2,0),t-W('b',0),-5,-30);
  if(t>=W('b',1)&&t<W('b',2))bubble('NOBODY!',P0(hero,.4,8.2,0),t-W('b',1),4,-30);
  if(t>=W('b',8)&&t<tC+.5){bubble('GASP!',P0(mia,.3,8.8,0),t-W('b',8),-4,-20);tagF(1,'MIA',mia,7.6,'#ff7ac8')}
  dingFx();
 }
 // ===== c: three more dings =====
 else if(t<tD){
  kidsShow(1);seatHero();hero.set(lastDing>0&&t<lastDing+.5?'shock':'worry');hero.pose(0,0,0,0,.1);hero.body.rotation.z=Math.sin(t*34)*.04;hero.head.rotation.x=.1;
  seatLily(CX+2.5);lily.g.rotation.y=-.85;lily.set('worry');lily.head.rotation.z=-.18;
  mia.g.visible=true;mia.g.position.set(CX-.6,0,10);mia.g.rotation.y=-.2;mia.set('smile');mia.pose(.6,.6,0,0,.1);
  const k=sm(seg(tC,tD));cp=V(CX+mix(.6,.2,k),6.9,mix(24,22,k));target=V(CX,4.8,4);fov=47-2*Math.max(0,1-(t-lastDing)*4);
  dingFx();
 }
 // ===== d: Mia tells everybody =====
 else if(t<tE){
  kidsShow(1);seatHero();hero.set('shock');hero.pose(0,0,0,0,.1);hero.body.rotation.z=Math.sin(t*30)*.03;seatLily(CX+2.5);lily.g.rotation.y=-.85;lily.set('shock');lily.pose(0,-1.6,0,0,.1);
  mia.g.visible=true;mia.g.position.set(CX-.2,Math.abs(Math.sin(t*8))*.25,9.4);mia.g.rotation.y=-.1;mia.set('smile');mia.pose(.6,.6,0,0,.1);speak(mia,tD,tE);
  const q=((t-tD)*3.2)%3;bubble(['BLAH BLAH','BLAH BLAH BLAH','BLAH!'][Math.floor(q)],P0(mia,.8,9,0),q%1,5,-40);
  const k=sm(seg(tD,tE));cp=V(CX+mix(0,.3,k),6.8,mix(23,26,k));target=V(CX,4.8,4);fov=mix(47,50,k);
  tagF(1,'MIA',mia,7.5,'#ff7ac8');
  if(t>=W('d',8)){kids.forEach(k2=>k2.set('shock'));shake=.05}
  if(t>=tE-.4)speedLines(.5,t);
 }
 // ===== e: hallway chase =====
 else if(t<tF){
  const k=sm(seg(tE,tF)),hx=HX+mix(-13,4,k),w=t*13;
  hero.g.visible=true;hero.g.position.set(hx,Math.abs(Math.sin(w))*.5,4);hero.g.rotation.y=1.2;run(hero,w);hero.set(t>=W('e',9)?'yell':'worry');hero.body.rotation.x=.12;
  lily.g.visible=true;lily.g.position.set(hx-5.2,Math.abs(Math.sin(w+1))*.5,4.5);lily.g.rotation.y=1.2;run(lily,w+1);lily.set('worry');
  mia.g.visible=true;mia.g.position.set(hx-9.6,Math.abs(Math.sin(w+2))*.5,5);mia.g.rotation.y=1.2;mia.pose(.7,.7,Math.sin(w+2)*.7,-Math.sin(w+2)*.7,.1);mia.set('smile');
  cp=V(hx+1,6.6,25);target=V(hx+3,4.6,4);fov=50;shake=.04;speedLines(.4,t);
  if(t>=W('e',9)&&t<W('e',15)-.1)bubble('JUST RUNNING<br>FOR FUN!',P0(hero,0,9.5,0),t-W('e',9),-5,-20);
  if(t>=W('e',5)&&t<W('e',8))tagF(0,'LILY',lily,7.6,'#ff7ac8');
  dingFx();
 }
 // ===== f: crash, mayor, Gary =====
 else if(t<tG){
  const tc=W('f',2)+.15,hxr=HX+4+3.2*(Math.min(t,tc)-tF);
  const post=t>=tc;
  hero.g.visible=true;hero.g.position.set(hxr-(post?.9*sm(seg(tc,tc+.35)):0),post?0:Math.abs(Math.sin(t*13))*.5,4);hero.g.rotation.y=post?.5:1.2;
  if(post){hero.set('shock');hero.pose(-2.5,-2.5,0,0,.4);hero.body.rotation.z=Math.sin(t*30)*.05*(t<tc+1)}else{run(hero,t*13);hero.set('yell')}
  const fall=sm(seg(tc,tc+.3)),getup=sm(seg(W('f',6)-.3,W('f',6)+.1)),flee=sm(seg(W('f',6),W('f',8)));
  mayor.g.visible=true;mayor.set(post?'shock':'smile');mayor.g.position.set(HX+8.2+fall*1.6+flee*34,0,4);mayor.g.rotation.y=-.7;mayor.g.rotation.z=-fall*(1.5)*(1-getup);mayor.pose(0,-1.2,0,0,.3);
  lily.g.visible=true;lily.g.position.set(hxr-5.2+(t>tc?-(Math.min(t,tc+1)-tc)*(-1)*.0:0)-(post?0:0),0,4.5);lily.g.rotation.y=1.2;
  const lx2=Math.min(HX+4+3.2*(t-tF)-5.2,HX+2.4);lily.g.position.set(lx2,Math.abs(Math.sin(t*13+1))*.5*(lx2<HX+2.4?1:0),4.5);if(lx2<HX+2.4)run(lily,t*13+1);lily.set('worry');
  mia.g.visible=true;const mx=Math.min(HX+4+3.2*(t-tF)-9.6,HX+.2);mia.g.position.set(mx,Math.abs(Math.sin(t*13+2))*.5*(mx<HX+.2?1:0),5.5);mia.g.rotation.y=1.2;mia.pose(.7,.7,mx<HX+.2?Math.sin(t*13+2)*.7:0,mx<HX+.2?-Math.sin(t*13+2)*.7:0,.1);mia.set('smile');
  const ga=sm(seg(W('f',6),W('f',10)));gary.visible=t>=W('f',6);gary.rotation.y=-Math.PI/2.1;gary.scale.setScalar(.8);gary.position.set(HX+mix(38,15.8,ga),0,4.6);gary.userData.legs.forEach((l,j)=>l.rotation.x=ga<1?Math.sin(t*12+(j%2)*Math.PI)*.45:0);
  gary.userData.ears.forEach((e,i)=>e.rotation.y=(i?1:-1)*(.35+.25*Math.sin(t*4)));gary.userData.trunk.rotation.x=-.4+Math.sin(t*3)*.3;
  const cx0=mix(HX+3.5,HX+8,sm(seg(tF,W('f',6))));cp=V(cx0,6.8,26);target=V(cx0+2,4.8,4);fov=50;
  if(post&&t<tc+.5){flash('#ffffff',.35-(t-tc)*.8);shake=.2}
  if(t>=W('f',5)&&t<W('f',6)+.2)tagF(0,'MAYOR',mayor,8,'#ffd21c');
  if(t>=W('f',7)&&t<W('f',10)+.5)tag(1,'GARY',gary.position.clone().add(V(0,9.6,0)),'#ffffff');
  if(t>=W('f',10)&&t<W('f',16)+.4)bubble('WHY?!',P0(hero,.4,8.4,0),t-W('f',10),-5,-30);
  if(t>=W('f',2)&&t<W('f',2)+.9)bubble('CRASH!',P0(hero,3,8,0),t-W('f',2),6,-30);
 }
 // ===== g: dead end =====
 else if(t<tH){
  const la=sm(seg(W('g',2),W('g',4)+.2));
  hero.g.visible=true;hero.g.position.set(HX+7,0,4);hero.g.rotation.y=-.4;hero.set(t>=W('g',8)?'shock':'worry');hero.pose(0,0,0,0,.15);hero.head.rotation.x=.1;hero.body.rotation.z=Math.sin(t*30)*.02;
  lily.g.visible=true;lily.g.position.set(HX+mix(-3.5,2.6,la),la<1?Math.abs(Math.sin(t*10))*.3:0,4);lily.g.rotation.y=-.5;lily.set('smile');if(la<1)lily.pose(Math.sin(t*10)*.6,-Math.sin(t*10)*.6,0,0,.1);else lily.pose(0,0,0,0,.1);
  mia.g.visible=true;const mm=sm(seg(W('g',2)+.3,W('g',4)+.6));mia.g.position.set(HX+mix(-6,.2,mm),0,6.4);mia.g.rotation.y=.4;mia.pose(.7,.7,mm<1?Math.sin(t*10)*.5:0,0,.1);mia.set('smile');
  gary.visible=true;gary.rotation.y=-Math.PI/2.1;gary.scale.setScalar(.8);gary.position.set(HX+15.8,0,4.6);gary.userData.ears.forEach((e,i)=>e.rotation.y=(i?1:-1)*(.35+.2*Math.sin(t*4)));gary.userData.trunk.rotation.x=-.5+Math.sin(t*2)*.2;
  const k=sm(seg(tG,tH));cp=V(HX+mix(5.8,5.4,k),6.6,mix(26,24,k));target=V(HX+5.4,4.9,4);fov=mix(50,47,k);
  if(t>=W('g',0)&&t<W('g',2))bubble('DEAD END!',P0(hero,.3,8.2,0),t-W('g',0),-5,-30);
  if(t>=W('g',8)&&t<tH-.2)bubble('DO YOU<br>LIKE ME?',P0(lily,-.2,8.8,0),t-W('g',8),-4,-30);
  if(t>=W('g',3)&&t<W('g',6))tagF(0,'LILY',lily,7.6,'#ff7ac8');
 }
 // ===== h: the truth =====
 else if(t<tI){
  const yes=W('h',10),sil=W('h',14);
  hero.g.visible=true;hero.g.position.set(HX+7,0,4);hero.g.rotation.y=-.4;hero.set(t>=yes?'smile':'worry');hero.pose(0,0,0,0,.1);hero.head.rotation.x=t>=yes?0:.08;if(t<yes)hero.body.scale.set(1+.03*Math.sin(t*5),1+.03*Math.sin(t*5),1);
  lily.g.visible=true;lily.g.position.set(HX+2.6,0,4);lily.g.rotation.y=-.5;lily.set(t>=W('h',11)?'smile':'worry');lily.pose(0,0,0,0,.1);lily.head.rotation.z=t>=W('h',11)?-.2:0;
  mia.g.visible=true;mia.g.position.set(HX+.2,0,6.4);mia.g.rotation.y=.4;mia.pose(.7,.7,0,0,.1);mia.set('smile');
  gary.visible=true;gary.rotation.y=-Math.PI/2.1;gary.scale.setScalar(.8);gary.position.set(HX+15.8,0,4.6);gary.userData.trunk.rotation.x=-.5;
  const k=sm(seg(tH,tI));cp=V(HX+5.4,6.2,mix(25,22.5,k));target=V(HX+4.8,5,4);fov=mix(41,38,k);
  if(t>=yes&&t<yes+1.0)bubble('YES.',P0(hero,.2,8.4,0),t-yes,-4,-20);
  if(t>=W('h',11)&&t<sil-.1)bubble('I LIKE<br>YOU.',P0(hero,.2,8.4,0),t-W('h',11),4,-20);
  if(t>=W('h',15)&&t<tI)bubble('...',P0(lily,.0,8.6,0),t-W('h',15),-3,-10);
  
 }
 // ===== i: reveal Mia has the bell =====
 else if(t<tJ){
  const rv=W('i',3),bl=W('i',4);
  hero.g.visible=true;hero.g.position.set(HX+7,0,4);hero.g.rotation.y=-.4;hero.set('shock');hero.pose(0,0,0,0,.1);
  lily.g.visible=true;lily.g.position.set(HX+2.6,0,4);lily.g.rotation.y=-.5;lily.set(t>=W('i',7)?'worry':'shock');lily.pose(0,0,0,0,.1);lily.head.rotation.z=.1;
  mia.g.visible=true;mia.g.position.set(HX+.6,0,6.6);mia.g.rotation.y=.2;mia.set('smile');
  const up=sm(seg(bl,bl+.3));mia.pose(mix(.7,-1.4,up),.7,0,0,.1);
  bellP.visible=up>0;bellP.scale.setScalar(.8);bellP.position.copy(P0(mia,-1.4,mix(2.4,4.5,up),2.0));bellP.rotation.z=up>=1?Math.sin((t-bl)*28)*.5*Math.exp(-(t-bl-.3)*.8)*(t<W('i',16)?1:0):0;
  gary.visible=true;gary.rotation.y=-Math.PI/2.1;gary.scale.setScalar(.8);gary.position.set(HX+15.8,0,4.6);
  const wp=sm(seg(rv-.5,rv-.05)),wb=sm(seg(W('i',7)-.4,W('i',9)));
  cp=V(HX+mix(mix(5.4,-.2,wp),3.6,wb),6.4,mix(23,mix(17,24,wb),1));target=V(HX+mix(mix(4.8,-.4,wp),3.6,wb),mix(5,6,wp),5);fov=mix(40,mix(44,47,wb),wp);
  if(t>=rv-.5&&t<rv)speedLines(.6,t);
  if(t>=rv&&t<rv+.35)flash('#fff6d0',.3-(t-rv)*.8);
  if(t>=rv&&t<W('i',7)-.1)tagF(0,'MIA',mia,7.4,'#ff7ac8');
  if(t>=W('i',10)&&t<tJ)tag(1,'$5',P0(lily,0,8.2,0),'#2bff7a');
  if(t>=W('i',1)&&t<W('i',3))bubble('WAIT...',P0(hero,.2,8.4,0),t-W('i',1),-4,-20);
  if(t>=W('i',7)&&t<W('i',10))bubble('...GUILTY',P0(lily,0,8.8,0),t-W('i',7),4,-30);
 }
 // ===== j: do you like me too? =====
 else if(t<tK){
  const st=sm(seg(W('j',2)-.4,W('j',4)));
  hero.g.visible=true;hero.g.position.set(HX+mix(7,4.4,st),0,4);hero.g.rotation.y=-.5;hero.set(t>=W('j',12)?'smile':'worry');hero.pose(0,0,0,0,.1);
  const lk=sm(seg(W('j',17),W('j',18)+.3));
  lily.g.visible=true;lily.g.position.set(HX+2.6,0,4);lily.g.rotation.y=-.5+.1*lk;lily.set(t>=W('j',9)&&t<W('j',12)?'angry':(t>=W('j',12)?'shock':'smile'));lily.pose(0,t>=W('j',17)?-1.1:0,0,0,.1);
  if(t>=W('j',18)){hero.pose(0,-1.1,0,0,.1);hero.body.position.y=Math.abs(Math.sin((t-W('j',18))*9))*.5;lily.body.position.y=Math.abs(Math.sin((t-W('j',18))*9+1))*.4}
  mia.g.visible=true;mia.g.position.set(HX+.6,0,6.6);mia.g.rotation.y=.2;mia.set(t>=W('j',13)?'worry':'smile');
  const ring=t>=W('j',12)&&t<W('j',12)+.9;mia.pose(-1.4,.7,0,0,.1);bellP.visible=true;bellP.scale.setScalar(.8);bellP.position.copy(P0(mia,-1.4,4.5,2.0));bellP.rotation.z=ring?Math.sin((t-W('j',12))*30)*.6:0;
  gary.visible=true;gary.rotation.y=-Math.PI/2.1;gary.scale.setScalar(.8);gary.position.set(HX+15.8,0,4.6);gary.userData.ears.forEach((e,i)=>e.rotation.y=(i?1:-1)*(.35+.25*Math.sin(t*4)));
  cp=V(HX+2.0,6.4,mix(25,22,sm(seg(tJ,tK))));target=V(HX+1.9,5.2,5);fov=48;
  if(t>=W('j',2)&&t<W('j',9))bubble('DO YOU LIKE<br>ME TOO?',P0(hero,.4,8.6,0),t-W('j',2),-4,-20);
  if(t>=W('j',9)&&t<W('j',12)+.2)bubble('NOT AT ALL.',P0(lily,-.3,8.8,0),t-W('j',9),4,-20);
  if(t>=W('j',12)&&t<W('j',13))bubble('DING!',P0(mia,1.8,9.4,0),t-W('j',12),-6,-20);
  if(t>=W('j',14)&&t<W('j',17))bubble('SORRY, HABIT!',P0(mia,1.4,9.4,0),t-W('j',14),-4,-20);
  if(t>=W('j',17)&&t<tK)bubble(t<W('j',18)?'OKAY...':'YES!!',P0(lily,-.2,8.8,0),t-(t<W('j',18)?W('j',17):W('j',18)),4,-20);
  if(t>=W('j',4)&&t<W('j',8))tagF(0,'LILY',lily,7.6,'#ff7ac8');
 }
 // ===== k: CTA =====
 else{
  hero.g.visible=lily.g.visible=mia.g.visible=true;
  hero.g.position.set(HX+3.4,0,4);hero.g.rotation.y=-.35;hero.set('smile');hero.pose(0,-1.1,0,0,.1);hero.body.position.y=Math.abs(Math.sin(t*3))*.08;
  lily.g.position.set(HX+1.5,0,4);lily.g.rotation.y=-.5;lily.set('smile');lily.pose(0,-1.1,0,0,.1);lily.head.rotation.z=-.15;lily.body.position.y=Math.abs(Math.sin(t*3+1))*.08;
  mia.g.position.set(HX+5.2,0,5.2);mia.g.rotation.y=-.5;mia.set('smile');mia.pose(-1.4,.7,0,0,.1);bellP.visible=true;bellP.scale.setScalar(.8);bellP.position.copy(P0(mia,-1.4,4.5,2.0));const r=t>=W('k',17)&&t<W('k',17)+.8;bellP.rotation.z=r?Math.sin((t-W('k',17))*30)*.6:Math.sin(t*2)*.05;
  gary.visible=true;gary.rotation.y=-Math.PI/2.1;gary.scale.setScalar(.8);gary.position.set(HX+15.8,0,4.6);gary.userData.ears.forEach((e,i)=>e.rotation.y=(i?1:-1)*(.35+.25*Math.sin(t*4)));
  cp=V(HX+3.4,6.2,22);target=V(HX+3.2,4.9,5);fov=46;
  $('end').style.display='block';
  if(r){flash('#fff6d0',.2-(t-W('k',17))*.5);bubble('DING!',P0(mia,.6,9.6,0),t-W('k',17),-6,-20)}
 }
 if(t>=W('a',9)&&t<tI){const v=hudVal(t);hud('CLASS ENDS IN',Math.ceil(v)+'s',v/60,v>20?'#2bff7a':'#ff2a3c')}
 const lies=dingN;if(lies>0&&t<tI&&t0<BACKCUT){$('lies').style.display='block';$('lies').textContent='LIES: '+lies}
 if(t0>=BACKCUT){$('hook').style.display='block';$('hook').style.transform='rotate(-3deg) scale(1.01)'}
 for(const e of HE){const u=(t-e.t0)/e.dur;if(u<0||u>1)continue;for(let k=0;k<e.n;k++){const m=hearts[e.b+k],ph=hash(k,e.b),uu=cl(u-ph*.35);if(uu<=0)continue;m.visible=true;m.position.set(e.x+(hash(k,7)-.5)*e.spread*2+Math.sin(uu*6+k)*.4,e.y+uu*7+hash(k,3)*2,e.z+(hash(k,5)-.5)*2);const s=(1.0+hash(k,9)*.9)*Math.sin(Math.min(1,uu*3)*Math.PI/2)*(1-cl((uu-.75)/.25));m.scale.setScalar(Math.max(.01,s))}}
 cp.sub(target).multiplyScalar(1.1).add(target);look(cp,target,fov);cam.updateMatrixWorld();hearts.forEach(m=>{if(m.visible)m.quaternion.copy(cam.quaternion)});Qd.splice(0).forEach(f=>f());
 caption(t0>=BACKCUT?-1:t0);
 if(shake){cam.position.x+=Math.sin(t*97)*shake*.55;cam.position.y+=Math.sin(t*83+1)*shake*.55;cam.rotation.z+=Math.sin(t*61)*shake*.025}
 const sun=town.userData.sun;sun.target.position.set(cam.position.x*.9+target.x*.1,0,target.z);sun.position.copy(sun.target.position).add(V(40,50,30));
 composer.render()}
addHearts(W('h',11)+.2,HX+2.6,6.6,6,10,3,2.5);
addHearts(W('j',18),HX+3,6.6,6,18,3.2,3.5);addHearts(W('k',2),HX+2.4,6.6,6,14,3.2,3.5);
window.dbg=()=>1;window.ready=true;
