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
const RED=/^(hold|fish|cupcake|crown|zero|bubbles|hand|crush|rule|silence|worse|empty|lily's|mayor's|yes|no)$/i;
const words=[];for(const l of T.lines)for(const w of l.words)words.push({s:w.w.replace(/[.,:!?]+$/,'').replace(/\.\.\.$/,''),a:w.s,b:w.e});
function caption(t){const el=$('cap');let w=null;for(let i=0;i<words.length;i++){const q=words[i],n=words[i+1];if(t>=q.a-.02&&t<Math.min(n?n.a:99,q.b+.28))w=q}
 if(!w){el.textContent='';return}el.textContent=w.s.toUpperCase();const u=t-w.a;el.style.transform=`scale(${u<.09?.7+u/.09*.42:1.12-cl((u-.09)/.07)*.12})`;el.style.color=RED.test(w.s)?'#ff2a3c':'#ffe81f';el.style.fontSize=(w.s.length>9?104:128)+'px'}
// ---------- timeline ----------
const tA=L.a.start,tB=L.b.start,tC=L.c.start,tD=L.d.start,tE=L.e.start,tF=L.f.start,tG=L.g.start,tH=L.h.start,tI=L.i.start,tJ=L.j.start;
const W=(id,i)=>L[id].words[i].s;
const BACKCUT=T.total-1.0;
const HK=[[W('a',10),10],[W('b',15),8],[W('c',2),5],[W('d',9),3],[W('e',8),1],[tF+.02,0]];
function hudVal(t){if(t<=HK[0][0])return 10;for(let i=1;i<HK.length;i++){const[a,va]=HK[i-1],[b,vb]=HK[i];if(t<=b)return va+(vb-va)*(t-a)/(b-a)}return 0}
const S=x=>HX+x,Q=HX+44;
const lerpV=(a,b,k)=>a.clone().lerp(b,k);
const hand=(c,side,up=4.3,fwd=2.1)=>{const a=c.g.rotation.y,x=side*1.4;return c.g.position.clone().add(V(x*Math.cos(a)+fwd*Math.sin(a),up+c.body.position.y,-x*Math.sin(a)+fwd*Math.cos(a)))};
const P0=(c,dx,dy,dz)=>c.g.position.clone().add(V(dx,dy,dz));
const step=(c,w,amp=.75)=>{c.pose(Math.sin(w)*amp,-Math.sin(w)*amp,-Math.sin(w)*amp*.9,Math.sin(w)*amp*.9,.08);c.body.position.y=Math.abs(Math.sin(w))*.35};
const talk=(c,a,b)=>{if(t_>=a&&t_<b)c.set(Math.sin(t_*22)>0?'yell':'smile')};
let t_=0;
window.renderFrame=function(t0){
 const t=t0>=BACKCUT?(t0-BACKCUT+.12):t0;t_=t;
 for(const i of['hud','bub','end','tg0','tg1','hook'])$(i).style.display='none';lx.clearRect(0,0,1080,1920);flash('#fff',0);
 const seg=(a,b)=>cl((t-a)/(b-a));let shake=0;
 for(const c of[hero,mia,mayor,lily]){c.rest();c.g.rotation.set(0,0,0);c.g.visible=false;c.body.position.y=0;c.g.scale.setScalar(1);c.body.scale.setScalar(1)}
 gary.visible=false;fishI.visible=cupI.visible=crownI.visible=false;mCrown.visible=true;hearts.forEach(h=>h.visible=false);
 cr.visible=false;hw.visible=true;
 let cp=V(S(2),7,26),target=V(S(2),4.5,3),fov=50;
 // item state: fish holder, cupcake holder, crown holder
 const tSw=W('b',3)+.1;
 let fishPos=null,cupPos=null,crPos=null;
 const show=(c)=>{c.g.visible=true};
 // ===== hook =====
 if(t<tA){
  const k=sm(seg(0,tA));show(hero);hero.g.position.set(S(0),0,4);hero.g.rotation.y=.35;hero.set('worry');hero.pose(0,-1.5,0,0,.1);hero.body.rotation.z=Math.sin(t*34)*.03;
  show(lily);lily.g.position.set(S(mix(7.6,6.6,k)),0,4);lily.g.rotation.y=-.6;lily.set('smile');step(lily,t*7,.4);
  cp=V(S(mix(3.8,3.2,k)),7,mix(28,25,k));target=V(S(3.4),4.5,3);fov=52;
  fishPos=hand(hero,1,4.3,2.1);
  if(t>=W('hook',10))tag(0,'LILY',P0(lily,0,7.6,0),'#ff7ac8');
  if(t<3.3){$('hook').style.display='block';$('hook').style.transform=`rotate(-3deg) scale(${t<.14?1.15-t:1.01})`}
 }
 // ===== a: fish + Lily walking =====
 else if(t<tB){
  const w=W('a',6),in2=t>=w;show(hero);hero.g.position.set(S(0),0,4);hero.g.rotation.y=.35;hero.set(t>=W('a',5)?'shock':'worry');hero.pose(0,-1.5,0,0,.1);hero.body.rotation.z=Math.sin(t*34)*.03;fishPos=hand(hero,1,4.3,2.1);
  const lx0=mix(18,9,sm(seg(tA,tB)));show(lily);lily.g.position.set(S(lx0),0,4);lily.g.rotation.y=-1.2;lily.set('smile');step(lily,t*8,.6);
  if(!in2){const k=sm(seg(tA,w));cp=V(S(mix(1.4,.6,k)),6.4,mix(21,16,k));target=V(S(.8),5,4);fov=mix(48,42,k);
   if(t>=W('a',2)&&t<w)bubble('STINKY FISH!',P0(hero,.4,8.4,0),t-W('a',2),-4,-10)}
  else{cp=V(S(lx0-1),6.3,21);target=V(S(lx0-1.4),4.8,4);fov=50;tag(0,'LILY',P0(lily,0,7.6,0),'#ff7ac8');speedLines(.25,t)}
 }
 // ===== b: swap with Mia =====
 else if(t<tC){
  const k=sm(seg(tB,W('b',3)));const hx=mix(0,-5.2,k)+(t>=tSw?mix(0,1.2,sm(seg(W('b',6),tC))):0);
  show(hero);hero.g.position.set(S(hx),Math.abs(Math.sin(t*13))*.4*(k<1?1:0),4);hero.g.rotation.y=mix(-.2,.5,sm(seg(tB,W('b',3))));if(k<1)step(hero,t*13);else{hero.set('smile');hero.pose(0,-1.5,0,0,.1)}hero.set(k<1?'yell':'smile');
  show(mia);mia.g.position.set(S(-7.2),0,5.2);mia.g.rotation.y=.8;mia.pose(.6,-1.5,0,0,.1);if(t>=W('b',9))talk(mia,W('b',9),tC);else mia.set('smile');
  const sw=sm(seg(tSw,tSw+.4));
  const hHand=hand(hero,1,4.3,2.1),mHand=hand(mia,1,4.3,2.1);
  fishPos=lerpV(hHand,mHand,sw);cupPos=lerpV(mHand,hHand,sw);
  const c0=sm(seg(tB,tC));cp=V(S(mix(-1.4,-4.2,c0)),6.8,mix(24,22,c0));target=V(S(mix(-1.2,-4.2,c0)),4.8,4);fov=50;
  if(t>=W('b',9)&&t<tC){const q=((t-W('b',9))*3)%3;bubble(['BLAH BLAH','BLAH BLAH BLAH','BLAH!'][Math.floor(q)],P0(mia,.6,9,0),q%1,5,-40);tag(1,'MIA',P0(mia,0,7.6,0),'#ff7ac8')}
  if(t>=tSw&&t<tSw+.9)flash('#fff6c0',.25-(t-tSw)*.4);
  if(t>=W('b',1)&&t<W('b',3))bubble('SWAP!',P0(hero,.4,8.4,0),t-W('b',1),-5,-20);
 }
 // ===== c: cupcake, rehook Gary =====
 else if(t<tD){
  const rh=W('c',5);
  show(hero);hero.g.position.set(S(-3.8),0,4);hero.g.rotation.y=.5;hero.set(t<W('c',2)?'smile':'worry');hero.pose(0,-1.5,0,0,.1);cupPos=hand(hero,1,4.3,2.1);hero.body.rotation.z=t>=W('c',2)?Math.sin(t*30)*.03:0;
  show(mia);mia.g.position.set(S(-7.2),0,5.2);mia.g.rotation.y=.8;mia.pose(.6,-1.5,0,0,.1);talk(mia,tC,tD);fishPos=hand(mia,1,4.3,2.1);
  const q=((t-tC)*3)%3;bubble(['BLAH BLAH','BLAH BLAH BLAH','BLAH!'][Math.floor(q)],P0(mia,.6,9,0),q%1,5,-40);
  const wide=sm(seg(rh-.3,rh));
  if(t>=rh-.2){gary.visible=true;gary.rotation.y=-Math.PI/2.1;gary.scale.setScalar(.8);const ga=sm(seg(rh,tD));gary.position.set(S(mix(22,6,ga)),0,-1);gary.userData.legs.forEach((l,j)=>l.rotation.x=ga<1?Math.sin(t*12+(j%2)*Math.PI)*.45:0);gary.userData.ears.forEach((e,i)=>e.rotation.y=(i?1:-1)*(.35+.25*Math.sin(t*4)));gary.userData.trunk.rotation.x=-.4+Math.sin(t*3)*.3;
   if(t>=W('c',8))tag(0,'GARY',gary.position.clone().add(V(0,9.6,0)),'#ffffff')}
  cp=V(S(mix(-4.4,.8,wide)),mix(6.8,8.6,wide),mix(22,36,wide));target=V(S(mix(-4.4,.8,wide)),4.5,3);fov=50;
  if(t>=rh-.5&&t<rh+.5)speedLines(.5,t);
  if(t>=W('c',2)&&t<rh-.2)bubble('5 SECONDS!',P0(hero,.4,8.6,0),t-W('c',2),-5,-20);
 }
 // ===== d: Gary eats, crown snatch =====
 else if(t<tE){
  const te=W('d',1),td3=W('d',3);
  gary.visible=true;gary.rotation.y=-Math.PI/2.1;gary.scale.setScalar(.8);gary.position.set(S(6.6),0,-.2);gary.userData.ears.forEach((e,i)=>e.rotation.y=(i?1:-1)*(.35+.25*Math.sin(t*4)));
  const rch=sm(seg(te-.5,te+.15))*(1-sm(seg(td3,td3+.4)));gary.userData.trunk.rotation.x=-.4+rch*-.5;gary.updateMatrixWorld(true);
  const tip=gary.userData.trunk.localToWorld(V(0,-3.1,1.0));
  show(hero);hero.g.position.set(S(-1.6),0,4);hero.g.rotation.y=.9;hero.pose(0,-1.5,0,0,.1);
  const hh=hand(hero,1,4.3,2.1);
  if(t<td3+.05){const g2=sm(seg(te,te+.35));cupPos=lerpV(hh,tip,g2)}
  hero.set(t<te?'smile':(t<W('d',9)?'shock':'yell'));if(t>=te)hero.pose(0,0,0,0,.15);
  if(t>=W('d',9)){hero.pose(0,0,0,0,.15)}
  const mw=sm(seg(W('d',8),W('d',16)));const stolen=t>=W('d',17)+.05;
  if(t>=W('d',8)){show(mayor);mayor.g.position.set(S(mix(18,1.3,mw)),mw<1?Math.abs(Math.sin(t*9))*.3:0,3.6);mayor.g.rotation.y=-1.2;mayor.set(stolen?'shock':'smile');if(mw<1)step(mayor,t*9,.5);else mayor.pose(0,0,0,0,.1)}
  if(stolen){const sx=sm(seg(W('d',17)+.05,W('d',17)+.4));crPos=lerpV(mayor.g.position.clone().add(V(0,6.2,0)),hand(hero,1,5.2,2.1),sx);hero.pose(0,-2.6,0,0,.15);hero.set('yell');mCrown.visible=false}
  else if(t>=W('d',12)&&t>=W('d',16)){hero.pose(0,-1.6,0,0,.15)}
  const k=sm(seg(tD,tE));cp=V(S(mix(2.4,1.2,k)),6.9,mix(25,23,k));target=V(S(1.2),4.8,3);fov=50;
  if(t>=W('d',0)&&t<W('d',1))tag(0,'GARY',gary.position.clone().add(V(0,9.6,0)),'#ffffff');
  if(t>=W('d',6)&&t<W('d',9))bubble('EMPTY!',P0(hero,.4,8.4,0),t-W('d',6),-5,-20);
  if(t>=W('d',9)&&t<W('d',12)){bubble('3 SECONDS!',P0(hero,.4,8.4,0),t-W('d',9),4,-20)}
  if(t>=W('d',17)+.1&&t<tE)bubble('MY CROWN!',P0(mayor,.4,9,0),t-W('d',17)-.1,-5,-20);
 }
 // ===== e: chase =====
 else if(t<tF){
  const k=sm(seg(tE,W('e',8)));const hx=mix(-12,4,k),w=t*13;
  show(hero);hero.g.position.set(Q+hx,0,4);hero.g.rotation.y=1.2;hero.set(t>=W('e',8)?'shock':'yell');if(k<1)step(hero,w);else{hero.pose(0,-2.2,0,0,.1);hero.body.rotation.x=-.1}
  crPos=hand(hero,1,5.0,1.4);
  show(mayor);mayor.g.position.set(Q+mix(-18,-2.4,sm(seg(tE,W('e',9)))),0,3.8);mayor.g.rotation.y=1.2;mayor.set('yell');if(t<W('e',9))step(mayor,w+1,.8);else mayor.pose(-1.5,-1.5,0,0,.1);mCrown.visible=false;
  const ll=sm(seg(tE,W('e',8)));show(lily);lily.g.position.set(Q+mix(24,10.8,ll),0,4);lily.g.rotation.y=-1.3;lily.set(t>=W('e',9)?'shock':'smile');if(ll<1)step(lily,t*8,.5);else lily.pose(0,0,0,0,.1);
  const c0=sm(seg(tE,W('e',8)));cp=V(Q+mix(-8,6.4,c0),6.6,26);target=V(Q+mix(-7,7,c0),4.7,4);fov=50;shake=.05;speedLines(k<1?.4:0,t);
  if(t>=W('e',1)&&t<W('e',5))tag(0,'MAYOR',P0(mayor,0,8,0),'#ffd21c');
  if(t>=W('e',8)&&t<tF)tag(1,'LILY',P0(lily,0,7.6,0),'#ff7ac8');
  if(t>=W('e',11)&&t<tF)bubble('OH NO!',P0(hero,.3,8.6,0),t-W('e',11),-5,-20);
 }
 // ===== f: zero, rule, hand over =====
 else if(t<tG){
  const tz=tF+.1,hx=mix(4,8.6,sm(seg(W('f',5),W('f',13)))),give=sm(seg(W('f',13),W('f',14)+.3));
  show(hero);hero.g.position.set(Q+hx,0,4);hero.g.rotation.y=1.0;hero.set(t<W('f',5)?'shock':'worry');
  const jit=t>=W('f',5)&&t<W('f',13);hero.pose(0,-2.0,0,0,.1);if(jit){hero.pose(Math.sin(t*20)*.8,-2.0+Math.sin(t*18)*.3,0,0,.15);hero.body.rotation.z=Math.sin(t*30)*.06}
  show(lily);lily.g.position.set(Q+10.8,0,4);lily.g.rotation.y=-.9;lily.set(give>.5?'shock':'worry');lily.pose(0,0,0,0,.1);
  show(mayor);mayor.g.position.set(Q-2.0,0,3.8);mayor.g.rotation.y=1.0;mayor.set('shock');mayor.pose(-1.4,-1.4,0,0,.1);mCrown.visible=false;
  crPos=lerpV(hand(hero,1,5.0,1.6),lily.g.position.clone().add(V(0,6.35,0)),give);if(give>=1)lily.pose(0,0,0,0,.1);
  const z0=sm(seg(tF,tF+.4));cp=V(Q+mix(6.8,7.6,sm(seg(tF,tG))),6.8,mix(26,23,sm(seg(tF,tG))));target=V(Q+7.4,4.8,4);fov=50;
  if(t>=tF&&t<tF+.7){flash('#ff2a3c',.35-(t-tF)*.5);shake=.22}
  if(t>=W('f',2)&&t<W('f',5))bubble('THE RULE!',P0(hero,.4,8.6,0),t-W('f',2),-5,-20);
  if(t>=W('f',13)&&t<tG)bubble('HERE...',P0(hero,.4,8.6,0),t-W('f',13),4,-20);
 }
 // ===== g: silence =====
 else if(t<tH){
  show(hero);hero.g.position.set(Q+8.6,0,4);hero.g.rotation.y=.9;hero.set(t>=W('g',8)?'worry':'shock');hero.pose(0,0,0,0,.1);hero.head.rotation.x=.08;
  show(lily);lily.g.position.set(Q+10.8,0,4);lily.g.rotation.y=-.9;lily.set('worry');lily.pose(0,0,0,0,.1);crPos=lily.g.position.clone().add(V(0,6.35,0));lily.head.rotation.z=t>=W('g',5)&&t<W('g',8)?-.12:0;
  show(mayor);mayor.g.position.set(Q-1.2,0,3.8);mayor.g.rotation.y=1.0;mayor.set('worry');mayor.pose(0,0,0,0,.1);mCrown.visible=false;
  const mw=sm(seg(W('g',6),W('g',10)));show(mia);mia.g.position.set(Q+mix(-9,3.6,mw),0,5.6);mia.g.rotation.y=.8;mia.set('smile');if(mw<1){step(mia,t*10,.6);mia.pose(.7,-1.5,Math.sin(t*10)*.6,-Math.sin(t*10)*.6,.1)}else mia.pose(.7,-1.5,0,0,.1);fishPos=hand(mia,1,4.3,2.1);
  const c1=t<W('g',1)?0:(t<W('g',6)?1:(t<W('g',9)?2:3));
  if(c1===0){cp=V(Q+8,6.8,24);target=V(Q+8,4.8,4);fov=50}
  else if(c1===1){cp=V(Q+10.4,6.4,17);target=V(Q+10.4,5.4,4);fov=44}
  else if(c1===2){cp=V(Q+8.2,6.2,16);target=V(Q+8.4,5.2,4);fov=44}
  else{cp=V(Q+4.4,6.6,19);target=V(Q+4.4,4.8,5);fov=46}
  if(t>=W('g',1)&&t<W('g',3))tag(0,'LILY',P0(lily,0,7.6,0),'#ff7ac8');
  if(t>=W('g',11)-.1)tag(1,'MIA',P0(mia,0,7.6,0),'#ff7ac8');
  if(t>=W('g',6)&&t<tH)speedLines(.0,t);
 }
 // ===== h: reveal Bubbles =====
 else if(t<tI){
  const rv=W('h',6);
  show(hero);hero.g.position.set(Q+8.6,0,4);hero.g.rotation.y=.9;hero.set(t>=W('h',10)?'worry':'shock');hero.pose(0,0,0,0,.1);if(t>=W('h',10))hero.pose(0,0,0,0,.2);
  show(lily);lily.g.position.set(Q+10.8,0,4);lily.g.rotation.y=-.9;lily.set(t>=rv?'shock':'worry');lily.pose(0,0,0,0,.1);crPos=lily.g.position.clone().add(V(0,6.35,0));if(t>=W('h',7))lily.pose(0,-1.5,0,0,.2);
  show(mayor);mayor.g.position.set(Q-1.2,0,3.8);mayor.g.rotation.y=1.0;mayor.set('worry');mayor.pose(0,0,0,0,.1);mCrown.visible=false;
  show(mia);mia.g.position.set(Q+3.6,0,5.6);mia.g.rotation.y=.6;mia.set(t>=W('h',1)?'shock':'smile');const up=sm(seg(W('h',2),W('h',4)));mia.pose(.7,mix(-1.5,-2.3,up),0,0,.1);fishPos=hand(mia,1,mix(4.3,5.6,up),2.1);
  const sh=t>=rv?1+.15*Math.sin((t-rv)*14)*Math.exp(-(t-rv)*1.2):1;
  const c1=t<W('h',4)?0:(t<W('h',7)?1:(t<W('h',10)?2:3));
  if(c1===0){cp=V(Q+4.4,6.7,19);target=V(Q+4.6,5,5);fov=46}
  else if(c1===1){cp=V(Q+3.6,6.4,12);target=V(Q+3.7,5.6,5.6);fov=42}
  else if(c1===2){cp=V(Q+10.3,6.3,17);target=V(Q+10.5,5.3,4);fov=44}
  else{cp=V(Q+8.7,6.3,16);target=V(Q+8.9,5.3,4);fov=44}
  if(t>=rv-.6&&t<rv)speedLines(.6,t);
  if(t>=rv&&t<rv+.35)flash('#fff6d0',.35-(t-rv)*.9);
  if(t>=W('h',2)&&t<W('h',4))bubble('GASP!',P0(mia,.3,9,0),t-W('h',2),-4,-20);
  if(t>=rv&&t<W('h',7))tag(0,'BUBBLES',fishPos.clone().add(V(0,2.6,0)),'#ffd21c');
  if(t>=W('h',7)&&t<W('h',10))bubble('MY FISH?!',P0(lily,-.2,8.8,0),t-W('h',7),4,-20);
  if(t>=W('h',10)&&t<tI)bubble('I FOUND HIM!',P0(hero,.3,8.8,0),t-W('h',10),-4,-20);
  fishI.userData.sh=sh;
 }
 // ===== i: she gives her hand =====
 else if(t<tJ){
  const hnd=sm(seg(W('i',17),W('i',19)));const gx=mix(10.8,9.7,sm(seg(W('i',0),W('i',3))));
  show(hero);hero.g.position.set(Q+8.4,0,4);hero.g.rotation.y=.9-.3*hnd;hero.set('smile');hero.pose(0,0,0,mix(0,0,0),.1);
  show(lily);lily.g.position.set(Q+gx,0,4);lily.g.rotation.y=-.9+.3*hnd;lily.set('smile');lily.pose(0,0,0,0,.1);lily.head.rotation.z=-.15;
  const gv=sm(seg(W('i',2),W('i',3)+.2));
  show(mayor);mayor.g.position.set(Q+mix(-1.2,5.0,sm(seg(W('i',0),W('i',3)))),0,3.8);mayor.g.rotation.y=.9;mayor.set(gv>=1?'smile':'worry');mayor.pose(0,0,0,0,.1);
  if(t<W('i',3)+.1){mCrown.visible=false;crPos=lily.g.position.clone().add(V(0,6.35,0))}
  else{mCrown.visible=true}
  show(mia);mia.g.position.set(Q+1.4,0,5.6);mia.g.rotation.y=.6;mia.set('smile');mia.pose(.7,-1.5,0,0,.1);fishPos=hand(mia,1,4.3,2.1);
  if(hnd>0){const mid=V(Q+9.05,4.2,5.4);hero.pose(0,-1.0*hnd,0,0,.1);lily.pose(-1.0*hnd,0,0,0,.1)}
  const k=sm(seg(tI,tJ));
  if(t<W('i',15)){cp=V(Q+mix(6.4,7.2,k),6.8,mix(27,24,k));target=V(Q+7.2,5,4);fov=50}
  else{cp=V(Q+9.1,6.2,mix(19,15,sm(seg(W('i',15),tJ))));target=V(Q+9.1,5.2,4.4);fov=mix(44,40,sm(seg(W('i',15),tJ)))}
  if(t>=W('i',2)&&t<W('i',4))tag(0,'LILY',P0(lily,0,7.6,0),'#ff7ac8');
  if(t>=W('i',17)&&t<tJ)tag(1,'<3',P0(lily,-1.0,8.6,0),'#ff3d78');
 }
 // ===== j: CTA =====
 else{
  const fm=sm(seg(W('j',0)-.3,W('j',2)));
  show(hero);hero.g.position.set(Q+8.4,0,4);hero.g.rotation.y=.6;hero.set('smile');hero.pose(0,-1.0,0,0,.1);hero.body.position.y=Math.abs(Math.sin(t*3))*.08;
  show(lily);lily.g.position.set(Q+9.8,0,4);lily.g.rotation.y=-.6;lily.set('smile');lily.pose(-1.0,0,0,0,.1);lily.head.rotation.z=-.15;lily.body.position.y=Math.abs(Math.sin(t*3+1))*.08;
  show(mia);mia.g.position.set(Q+mix(1.4,4.4,fm),0,5.4);mia.g.rotation.y=.6;mia.set('smile');mia.pose(.7,mix(-1.5,-.3,fm),0,0,.1);
  fishPos=lerpV(hand(mia,1,4.3,2.1),hand(hero,-1.25,3.3,.5),fm);if(fm>=1)hero.pose(-1.3,-1.0,0,0,.1);
  show(mayor);mayor.g.position.set(Q+1.6,0,3.8);mayor.g.rotation.y=.9;mayor.set('smile');mayor.pose(0,0,0,0,.1);
  cp=V(Q+6.2,6.4,25);target=V(Q+6.2,5.0,4.4);fov=50;
  if(t>=W('j',13))$('end').style.display='block';
  if(t>=W('j',10)&&t<W('j',13))bubble('BEST DAY!',P0(hero,.3,8.8,0),t-W('j',10),-4,-20);
 }
 if(t>=tA&&t<tF+1.4&&t0<BACKCUT){const v=hudVal(t);hud('LILY ARRIVES IN',Math.ceil(v)+'s',v/10,v>4?'#2bff7a':'#ff2a3c')}
 if(t0>=BACKCUT){$('hook').style.display='block';$('hook').style.transform='rotate(-3deg) scale(1.01)'}
 // items
 if(fishPos){fishI.visible=true;fishI.position.copy(fishPos);fishI.rotation.set(0,0,t<tA?Math.sin(t*20)*.12:Math.sin(t*9)*.25+.4);fishI.scale.setScalar(1.35*(fishI.userData.sh||1)*(t>=tH&&t<tI?1.3:1));if(t>=tH&&t<tI){fishI.rotation.z=Math.sin((t-tH)*6)*.3}}
 if(cupPos){cupI.visible=true;cupI.position.copy(cupPos)}
 if(crPos){crownI.visible=true;crownI.position.copy(crPos)}
 for(const e of HE){const u=(t-e.t0)/e.dur;if(u<0||u>1)continue;for(let k=0;k<e.n;k++){const m=hearts[e.b+k],ph=hash(k,e.b),uu=cl(u-ph*.35);if(uu<=0)continue;m.visible=true;m.position.set(e.x+(hash(k,7)-.5)*e.spread*2+Math.sin(uu*6+k)*.4,e.y+uu*7+hash(k,3)*2,e.z+(hash(k,5)-.5)*2);const s=(1.0+hash(k,9)*.9)*Math.sin(Math.min(1,uu*3)*Math.PI/2)*(1-cl((uu-.75)/.25));m.scale.setScalar(Math.max(.01,s))}}
 cp.sub(target).multiplyScalar(1.1).add(target);look(cp,target,fov);cam.updateMatrixWorld();hearts.forEach(m=>{if(m.visible)m.quaternion.copy(cam.quaternion)});Qd.splice(0).forEach(f=>f());
 caption(t0>=BACKCUT?-1:t0);
 if(shake){cam.position.x+=Math.sin(t*97)*shake*.55;cam.position.y+=Math.sin(t*83+1)*shake*.55;cam.rotation.z+=Math.sin(t*61)*shake*.025}
 const sun=town.userData.sun;sun.target.position.set(cam.position.x*.9+target.x*.1,0,target.z);sun.position.copy(sun.target.position).add(V(40,50,30));
 composer.render()}
addHearts(W('h',7)+.1,Q+10.8,6.6,6,8,2.6,2.2);
addHearts(W('i',18),Q+9.1,6.6,6,20,3.4,3.5);addHearts(W('j',2),Q+9.1,6.6,6,14,3.4,3.5);
window.dbg=()=>1;window.ready=true;
