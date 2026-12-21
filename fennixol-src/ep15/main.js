// ---------- camera & overlays ----------
const cam=new THREE.PerspectiveCamera(48,1080/1920,.1,900);
const composer=new EffectComposer(renderer,new THREE.WebGLRenderTarget(1080,1920,{type:THREE.HalfFloatType,samples:4}));composer.setSize(1080,1920);composer.addPass(new RenderPass(town,cam));const bloom=new UnrealBloomPass(new THREE.Vector2(1080,1920),.24,.55,.9);composer.addPass(bloom);composer.addPass(new OutputPass());
function look(p,t,fov=48){cam.position.copy(p);cam.fov=fov;cam.updateProjectionMatrix();cam.lookAt(t)}
const $=id=>document.getElementById(id);
function hud(label,val,frac,col){$('hud').style.display='block';$('hl').textContent=label;$('hv').textContent=val;$('hv').style.color=col;$('fill').style.width=(cl(frac)*100)+'%';$('fill').style.background=col}
function proj(v){const p=v.clone().project(cam);return[(p.x*.5+.5)*1080,(-p.y*.5+.5)*1920]}
const Qd=[];function bubble(...a){Qd.push(()=>bubble_(...a))}function tag(...a){Qd.push(()=>tag_(...a))}
function bubble_(text,wp,u,rot=-4,dy=0){const b=$('bub');b.style.display='block';b.innerHTML=text;let[x,y]=proj(wp);x=cl(x,330,750);y=cl(y+dy,360,1040);
 const s=u<.18?.4+u/.18*.8:1.2-cl((u-.18)/.1)*.2;b.style.left=x+'px';b.style.top=y+'px';b.style.transform=`translate(-50%,-50%) rotate(${rot}deg) scale(${s})`}
function tag_(i,text,wp,col='#ffffff'){const e=$('tg'+i);e.style.display='block';e.textContent=text;e.style.color=col;const[x,y]=proj(wp);e.style.left=cl(x,120,960)+'px';e.style.top=cl(y,440,1500)+'px'}
const lx=$('lines').getContext('2d');
function speedLines(a,t,col='255,255,255'){if(a<=0)return;lx.strokeStyle=`rgba(${col},${a})`;seed=(Math.floor(t*30)%97)*131+11;for(let i=0;i<46;i++){const x=rnd()<.5?rnd()*300:780+rnd()*300,y=rnd()*1920,h=120+rnd()*360;lx.lineWidth=3+rnd()*6;lx.beginPath();lx.moveTo(x,y);lx.lineTo(x,y+h);lx.stroke()}}
function flash(c,a){$('flash').style.background=c;$('flash').style.opacity=cl(a)}
// ---------- captions ----------
const RED0=/^(must|nothing|kicks|dirt|rock|mayor|panics|glow|golden|trident|freezes|museum|coins|every|second|sleeps|rarer|deeper|relic|day)$/i;
const words=[];for(const l of T.lines)for(const w of l.words)words.push({s:w.w.replace(/[.,:!?]+$/,'').replace(/\.\.\.$/,''),a:w.s,b:w.e});
const chunks=[];for(const l of T.lines){let cur=[];const flush=()=>{if(cur.length){chunks.push({ws:cur,a:cur[0].a,b:cur[cur.length-1].b});cur=[]}};
 for(const w of l.words){cur.push({raw:w.w,s:w.w.replace(/[.,:!?]+$/,'').replace(/\.\.\.$/,''),a:w.s,b:w.e});if(/[.,!?]$/.test(w.w)||cur.length>=3||cur.map(c=>c.s).join(' ').length>=15)flush()}flush()}
function caption(t){const el=$('cap');let c=null;for(let i=0;i<chunks.length;i++){const q=chunks[i],n=chunks[i+1];if(t>=q.a-.03&&t<Math.min(n?n.a-.03:99,q.b+.35))c=q}
 if(!c){el.innerHTML='';return}let cur=-1;c.ws.forEach((w,i)=>{if(t>=w.a-.02)cur=i});
 const len=c.ws.map(w=>w.s).join(' ').length;el.style.fontSize=(len>13?100:116)+'px';
 el.innerHTML=c.ws.map((w,i)=>{const on=i===cur;const u=t-w.a;const sc=on?(u<.09?1+u/.09*.16:1.16-cl((u-.09)/.07)*.06):1;return`<span style="display:inline-block;margin:0 .1em;color:${on?'#ff2a6a':'#ffffff'};transform:scale(${sc})">${w.s.toUpperCase()}</span>`}).join('')}
function tint(c,a){$('tint').style.background=c;$('tint').style.opacity=cl(a)}
function rain(a,t){lx.strokeStyle=`rgba(190,220,255,${a})`;lx.lineWidth=3;seed=(Math.floor(t*30)%97)*77+5;for(let i=0;i<150;i++){const x=rnd()*1200-60,y=rnd()*1920,h=60+rnd()*70;lx.beginPath();lx.moveTo(x,y);lx.lineTo(x-h*.25,y+h);lx.stroke()}}
// ---------- timeline ----------
const B=T.beats;
const SBM={b:'r1',c:'r2',d:'r3',e:'r4',f:'r5',h:'r6'};
const S0=id=>L[SBM[id]||id].start,E0=id=>L[id].end;
const shots=[];{let last=-9;for(const c of chunks){if(c.a-last>=1.0){shots.push(c.a);last=c.a}}}
const YAW=[0,.55,-.5,.35,-.6,.7,-.35,.5,-.65,.3];const TINTS=['#ffb060','#60b0ff','#ff60b0','#60ffc0','#ffd040'];
const W=(id,i)=>L[id].words[i].s, WE=(id,i)=>L[id].words[i].e;
const seg=(t,a,b)=>cl((t-a)/(b-a));
const P0=(c,dx,dy,dz)=>c.g.position.clone().add(V(dx,dy,dz));
const faceTo=(x,z,tx=PIT.x,tz=PIT.z)=>Math.atan2(tx-x,tz-z);
const hemiL=town.children.find(o=>o.isHemisphereLight);
const MAXP=V(-1.9,0,-1.4),MAXR=1.15;
const strikeE=[];for(let s=S0('e')+.3;s<B.hit-.1;s+=.55)strikeE.push(+s.toFixed(3));strikeE.push(B.hit);
for(const s of B.strikeHook)burst(s,PIT.x,.5,PIT.z,10,6.5,1.0);
for(const s of B.strikeD)burst(s,PIT.x,.2,PIT.z,7,6,1.0);
for(const s of B.strikeC)burst(s,PIT.x,.5,PIT.z,10,7,1.0);
for(const s of strikeE)burst(s,PIT.x,.2,PIT.z,8,6,1.0);
for(let i=0;i<B.coinTicks.length;i++)coinBurst(B.coinTicks[i],i%2?3:5);
const RP=[[-9,2],[-11.8,.2],[-6.2,.3]],PP=[[5.2,2.4],[8.4,.8],[2.8,.8]];
coinBurst(W('a',14)+S0('a')*0,6,RP[0][0],3,RP[0][1]);coinBurst(W('a',16),8,RP[0][0],3,RP[0][1]);
function liftAt(t,S){let prev=-9,next=99;for(const s of S){if(s<=t)prev=s;else{next=s;break}}
 if(next===99){return .3*sm(seg(t,prev+.15,prev+.6))}
 const dn=next-.26;if(prev===-9)return t<dn?1:1-Math.pow(seg(t,dn,next),2);
 if(t<dn)return sm(seg(t,prev+.1,Math.max(dn-.02,prev+.12)));return 1-Math.pow(seg(t,dn,next),2)}
function applyDig(c,lift){const sh=tools.get(c);sh.visible=true;sh.position.set(0,mix(3.4,4.7,lift),mix(1.7,1.0,lift));sh.rotation.set(mix(-.45,-1.0,lift),0,0);c.pose(-1.18-.2*lift,-1.25-.2*lift,0,0,.05);c.body.rotation.x=.12-.2*lift}
function showTool(c){const sh=tools.get(c);sh.visible=true;sh.position.set(1.75,6.1,.55);sh.rotation.set(0,0,0);c.pose(0,-1.5,0,0,.1);c.body.rotation.x=0}
const punch=(t,S,amp,dec=9)=>{let k=0;for(const s of S){const u=t-s;if(u>=0&&u<.7)k+=amp*Math.exp(-u*dec)}return k};
const fl=(i,x,y,z,s,t)=>{const m=flt[i];m.visible=true;m.position.set(x,y,z);m.scale.setScalar(s);m.rotation.set(t*2,t*3,0)};
let kk=1.3;
window.renderFrame=function(t){
 windG.userData.hub.rotation.z=t*.9;balloon.position.set(-62+t*.5,30+Math.sin(t*.6)*1.2,-78);
 const CARD=B.card;
 for(const i of['hud','bub','tg0','tg1','hook','endA','endB','endC','shade'])$(i).style.display='none';lx.clearRect(0,0,1080,1920);flash('#fff',0);tint('#000',0);kk=1.3;
 let shake=0,cp=V(0,6,20),target=V(0,4,0),fov=48,pf=0;
 for(const c of ALL){c.rest();c.g.rotation.set(0,0,0);c.g.rotation.order='XYZ';c.g.visible=false;c.body.position.y=0;c.body.rotation.x=0;c.g.scale.setScalar(c.g.userData.sc||1);c.body.scale.setScalar(1);tools.get(c).visible=false}
 [...RARE,...JUNK].forEach(o=>o.visible=false);benchG.visible=false;iceBox.visible=false;trident.visible=false;tGlow.visible=false;rock.visible=false;
 hemiL.intensity=1.05;town.userData.sun.intensity=3.2;shaft.userData.light.intensity=0;
 pit.userData.gl.material.opacity=0;beamMat.opacity=0;beam2.material.opacity=0;rings.forEach(r=>r.material.opacity=0);pitLight.intensity=0;caseLight.intensity=0;
 const place=(c,x,z,ry,f='smile')=>{c.g.visible=true;c.g.position.set(x,0,z);c.g.rotation.y=ry;c.set(f)};
 const cheer=(v,ph=0,k=1)=>{v.set('smile');v.pose(-2.6,-2.6,Math.sin(t*14+ph)*.2,-Math.sin(t*14+ph)*.2,.5);v.body.position.y=k*Math.abs(Math.sin(t*9+ph))*1.3};
 const wave=(v,ph=0)=>{v.set('smile');v.pose(0,-2.5+Math.sin(t*12+ph)*.5,0,0,.1);v.body.position.y=Math.abs(Math.sin(t*5+ph))*.15};
 const nightFx=(a)=>{tint('#0a1840',a*.42);hemiL.intensity=1.05-.5*a;town.userData.sun.intensity=3.2-2.4*a};
 const inCard=t>=CARD;
 const vilPos=[[-8,-7],[-3.5,-9.5],[5.5,-9],[10,-5.5],[12.5,2.5],[3.8,-3.2]];
 const fam=(x,z)=>faceTo(x,z,x*.4,z+10);
 // ============ HOOK ============
 if(t<S0('a')){
  const tA=W('hook',6),tB=W('hook',12);
  if(t<tA){
   VIL.forEach((v,i)=>{const[x,z]=vilPos[i];place(v,x,z,faceTo(x,z),'worry');applyDig(v,liftAt(t,B.strikeHook.map(s=>s+i*.12-.3)))});
   place(max,MAXP.x,MAXP.z,MAXR,t<.3?'yell':'smile');applyDig(max,liftAt(t,B.strikeHook));
   const k=sm(seg(t,0,tA));cp=V(mix(3.6,-1.5,k),mix(3.4,7.5,k),mix(13.5,21,k));target=V(mix(-.7,0,k),mix(3,5.2,k),mix(-.5,-8,k));fov=mix(42,50,k);
   pf=punch(t,B.strikeHook,7,10);shake=punch(t,B.strikeHook,.16,12);
   if(t<.35)flash('#ffffff',.5-t*1.4);
   if(t<2.7){$('hook').style.display='block';$('hook').style.transform=`rotate(-3deg) scale(${t<.14?1.15-t:1.01})`}
  }else if(t<tB){
   RICH.forEach((c,i)=>{const[x,z]=RP[i];place(c,x,z,.35,'smile');const q=seg(t,tA,tA+.7);applyDig(c,liftAt(t,[tA+.5+i*.1,tA+1.2+i*.1,tA+2.0]));if(t>tA+1.9){c.pose(-2.7,-2.7,0,0,.4);c.body.position.y=Math.abs(Math.sin(t*8+i))*.4}});
   const u=t-(tA+1.6);if(u>0){for(let i=0;i<3;i++){show(RARE[i],RP[i][0]+.2,mix(5.4,7.4+i*.25,sm(seg(u,0,.7)))+Math.sin(t*4+i)*.2,RP[i][1]+1,1.2,t)}}
   const k=seg(t,tA,tB);cp=V(mix(-4.5,-6.5,k),5.2,mix(13.5,12.5,k));target=V(-9,4.6,1.2);fov=42;kk=1.7;
   if(t>=W('hook',10))tag(0,'LEGENDARY',V(RP[0][0],12.2,RP[0][1]),'#2ad0d8');
  }else{
   POOR.forEach((c,i)=>{const[x,z]=PP[i];place(c,x,z,-.3,'worry');c.pose(-.5,-.5,0,0,.1);c.body.position.y=0});
   const k=seg(t,tB,S0('a'));cp=V(mix(10,8,k),mix(4.2,3.6,k),mix(13,11,k));target=V(5.4,4.0,1.2);fov=mix(42,38,k);kk=1.65;
   const u=t-(tB+.4);if(u>0){const r=sm(seg(u,0,.6));show(JUNK[0],PP[0][0]-.4,mix(2.4,6.3,r),PP[0][1]+1.4,1,t*.3);show(JUNK[1],PP[1][0]-.3,mix(2.4,6.0,r),PP[1][1]+1.2,1,t*.2);show(JUNK[2],PP[2][0]+.2,mix(2.4,5.6,r),PP[2][1]+1.2,1,t*.25);show(JUNK[3],PP[0][0]+2.2,.7,PP[0][1]+3,1,.5)}
   if(t>=W('hook',16))tag(0,'GARBAGE',V(PP[0][0],9.4,PP[0][1]),'#ff2a6a');
   tint('#202040',.12*k);
  }
 }
 // ============ a: die Reichen ============
 else if(t<S0('b')){
  const a0=S0('a'),tG=W('a',4),tD=W('a',6),tM=W('a',8),tE=W('a',11);
  RICH.forEach((c,i)=>{const[x,z]=RP[i];place(c,x,z,.35,'smile');showTool(c);c.body.position.y=Math.abs(Math.sin(t*3+i))*.12});
  dr.userData.bit.rotation.y=t*30;
  if(t<tG){const k=seg(t,a0,tG);cp=V(mix(-6.5,-8,k),mix(2.6,3.2,k),mix(12,13.5,k));target=V(-9,mix(3.4,3.6,k),1.2);fov=46;kk=1.6}
  else if(t<tD){cp=P0(rd,2.2,3.6,6.5);target=P0(rd,.2,3.4,0);fov=36;kk=1;if(t<tG+.12)flash('#fff6d0',.4)}
  else if(t<tM){cp=P0(rm,-2.4,3.6,6.2);target=P0(rm,.2,3.6,0);fov=36;kk=1;if(t>=W('a',7)&&t<W('a',7)+.12)flash('#c8fffb',.45)}
  else if(t<tE){const k=sm(seg(t,tM,tE-.2));cp=V(mix(-9,-6,k),mix(3.6,7,k),mix(10,18,k));target=V(mix(-9,-19,k),mix(4,7,k),mix(1,-15,k));fov=mix(46,56,k);kk=1}
  else{const k=seg(t,tE,S0('b'));cp=V(mix(-5.5,-7,k),mix(4.4,5,k),mix(10,9,k));target=V(-9,4.8,1.2);fov=40;kk=1.6;
   show(RARE[0],RP[0][0]+.2,7.6+Math.sin(t*4)*.2,RP[0][1]+1,1.3,t);
   if(t>=W('a',14)&&t<W('a',14)+.8||t>=W('a',16)&&t<W('a',16)+.9)tag(0,'$ $ $',V(RP[0][0]-2.2,8.8,RP[0][1]),'#3ce86a')}
 }
 // ============ b: Max' Familie ============
 else if(t<S0('c')){
  const b0=S0('b'),tS=W('b',3),tM=W('b',6),tD=W('b',7),tE=W('b',8),tX=W('b',10);
  const px=[[-4.6,3],[-1.4,3],[1.8,3],[5,3]];
  const row=[max,pm,pd,pe];
  if(t<tS||t>=tX){px.forEach(([x,z],i)=>{place(row[i],x,z,0,'smile');wave(row[i],i*1.3)})}
  if(t<tS){const k=seg(t,b0,tS);cp=V(mix(3,.6,k),mix(4.4,4.6,k),mix(17,16,k));target=V(.4,3.0,3);fov=44;kk=1.45;if(t>=b0+1.9)tag(0,'MAX\'S FAMILY',V(.4,10.8,3),'#2ad0d8');if(t<b0+1.9){const q=seg(t,b0,b0+1.9);cp=V(mix(5,13,q),mix(5.6,4.2,q),mix(13,9,q));target=V(mix(19,27,q),3.2,mix(-5,-10,q));fov=48;kk=1}}
  else if(t<tM){place(max,px[0][0],px[0][1],0,'worry');showTool(max);cp=P0(max,1.2,4.8,7.4);target=P0(max,0,3.8,1.6);fov=36;kk=1;shake=.01}
  else if(t<tX){const who=t<tD?pm:t<tE?pd:t<tX-.7?pe:max;const nm=t<tD?'MOM':t<tE?'DAD':t<tX-.7?'EMMA':'MAX';
   place(who,0,3,0,'smile');wave(who,0);cp=V(0,4.6,12);target=V(0,3.6,3);fov=40;
   $('tg0').style.display='block';tag(0,nm,V(0,(who===pe?7.6:9.0),3),nm==='MAX'?'#2ad0d8':'#ff2a6a');
   if(who===max){max.set('smile');cp=V(0,4.8,10.5);}
   shake=punch(t,[tM,tD,tE,tX-.7,tX],.05,10)}
  else{const k=seg(t,tX,S0('c'));cp=V(mix(.6,-.5,k),4.6,mix(16,14,k));target=V(.4,3.4,3);fov=44}
 }
 // ============ c: sie lachen ============
 else if(t<S0('d')){
  const c0=S0('c'),tB=W('c',5),tN=W('c',8);
  if(t<tB){
   RICH.forEach((c,i)=>{const[x,z]=RP[i];place(c,x,z,faceTo(x,z,5,1),'smile');const ph=Math.sin(t*18+i)*.5;c.pose(-1.6+ph,-.3,0,0,.2);c.body.position.y=Math.abs(Math.sin(t*14+i))*.5;c.body.rotation.x=-.25+Math.sin(t*14+i)*.15});
   const k=seg(t,c0,tB);cp=V(mix(-3.5,-5.5,k),5,mix(12.5,11,k));target=V(-9,3.9,1.2);fov=42;kk=1.7;
   bubble('HA HA HA!',V(RP[0][0]+1,9.2,RP[0][1]),t-c0,-6,-10);shake=.05;
  }else if(t<tN){
   place(max,PIT.x-2.4,0,0,'worry');max.pose(.2,.2,0,0,.1);max.body.rotation.x=.12;
   place(pd,PIT.x+2.2,1,-.3,'worry');place(pm,PIT.x+4.6,1.2,-.3,'worry');
   const k=seg(t,tB,tN);cp=V(mix(-1.2,-.4,k),mix(4.4,4.8,k),mix(11.5,9.5,k));target=P0(max,0,mix(4.3,4.8,k),0);fov=mix(40,34,k);
   RICH.forEach((c,i)=>{if(i>0)return});
  }else{
   place(max,PIT.x-.6,0,faceTo(PIT.x-.6,0,PIT.x,-.2),'angry');applyDig(max,liftAt(t,B.strikeC));
   const k=seg(t,tN,S0('d'));cp=V(mix(2.4,.4,k),mix(3.8,4.6,k),mix(10,8,k));target=P0(max,.4,mix(3.6,4.6,k),0);fov=mix(46,34,k);
   pf=punch(t,B.strikeC,5,10);shake=punch(t,B.strikeC,.12,12)+.03;speedLines(.25,t);
  }
 }
 // ============ d: Zeitraffer ============
 else if(t<S0('e')){
  const d0=S0('d'),de=E0('d');const q=seg(t,d0,de+.6);const sink=sm(seg(t,d0+.5,de))*3.4;
  place(max,PIT.x,0,0,'smile');max.g.position.y=-sink;applyDig(max,liftAt(t,B.strikeD));
  max.set(t<W('d',4)?'smile':t<W('d',5)?'worry':'angry');
  const tSr=W('d',0),tSs=W('d',2),tBl=W('d',4),tRn=W('d',5),tDg=W('d',7);
  // Tageszeit
  if(t<W('d',1)){const k=seg(t,tSr,W('d',1));tint('#ff9a40',.34*(1-k*.5));hemiL.intensity=.8+.25*k;town.userData.sun.intensity=1.4+1.8*k}
  else if(t<tSs){tint('#ff9a40',0)}
  else if(t<W('d',3)){const k=seg(t,tSs,W('d',3));tint(k<.5?'#ff5a3a':'#6a2a8a',.38);hemiL.intensity=.8;town.userData.sun.intensity=1.4}
  else if(t<tRn){nightFx(sm(seg(t,W('d',3),tBl)))}
  else if(t<tDg){nightFx(1);tint('#2a4a7a',.42);rain(.55,t);if(t>tRn+.15&&t<tRn+.28)flash('#ffffff',.5)}
  else{const k=seg(t,tDg,de);nightFx(1-k*.4);tint('#ff9a40',.18*k);rain(.55*(1-k),t)}
  if(t>=tBl&&t<tRn)tag(0,'BLISTERS',V(PIT.x+2.2,6.2-sink,0),'#ff2a6a');
  {const k=seg(t,d0,de);cp=V(PIT.x+mix(3.4,-.6,k),mix(5.2,5.8,k),mix(15,13,k));target=V(PIT.x,mix(3.6,2.8,k)-sink*.55,0);fov=mix(40,44,k)}
  if(t>=W('d',7)&&t<W('d',11)){shake+=.04}
  pf=punch(t,B.strikeD,4,10);shake+=punch(t,B.strikeD,.08,12);
 }
 // ============ e: Fund ============
 else if(t<S0('f')){
  const e0=S0('e'),gS=B.glowStart,gl=B.glow,rs=B.rise;
  nightFx(1);
  const lift=sm(seg(t,gl,rs-.2))*3.4;
  place(max,PIT.x,0,0,t<B.hit?'angry':'shock');max.g.position.y=-3.4+lift;
  if(t<B.hit)applyDig(max,liftAt(t,strikeE));else{applyDig(max,.8);max.pose(-1.3+Math.sin(t*30)*.1,-1.3,0,0,.3)}
  const g1=sm(seg(t,gS,gl));const g2=t>=gl?1:0;
  pit.userData.gl.material.opacity=.4*g1+.12*g2;pitLight.intensity=250*g1+500*g2;
  for(let i=0;i<3;i++){const ph=((t-gS)*1.1+i/3)%1;const on=t>=gS&&t<rs+.6;rings[i].material.opacity=on?.6*(1-ph)*(g1*.8+.2):0;rings[i].scale.setScalar(.8+ph*5.5)}
  if(t>=gS-.3){for(let i=0;i<FN;i++){const h1=hash(i,1),h2=hash(i,2),h3=hash(i,3);const a=h1*6.28,r=.6+h2*3.2;const u=t-(gS-.3);const y=.6+u*(.5+h3*.9)*(1+g2);flt[i].visible=y<22;flt[i].position.set(PIT.x+Math.cos(a)*r*(1+u*.06),y,PIT.z+Math.sin(a)*r);flt[i].rotation.set(u*h1*3,u*h2*3,u*h3);flt[i].scale.setScalar(.7+h3*.9)}}
  if(t>=gl){beamMat.opacity=(.2+.04*Math.sin(t*30))*sm(seg(t,gl,gl+.18));beam2.material.opacity=.09*sm(seg(t,gl,gl+.18))}
  if(t>=rs){const u=t-rs;trident.visible=true;tGlow.visible=true;const y=1+8.4*sm(seg(t,rs,rs+.85));trident.position.set(PIT.x,y,PIT.z);trident.rotation.set(0,u*7,0);trident.scale.setScalar(1.25);tGlow.position.copy(trident.position);tGlow.position.y+=.6;tGlow.material.opacity=.14+.06*Math.sin(u*18);tGlow.scale.setScalar(1+.12*Math.sin(u*18));trident.userData.mat.emissiveIntensity=1.6+.9*Math.sin(u*18)}
  if(t<B.hit){const k=seg(t,e0,B.hit);cp=V(PIT.x+mix(-.6,.4,k),mix(5.6,4.4,k),mix(15,11.5,k));target=V(PIT.x,mix(3.2,2.4,k),0);fov=mix(42,36,k)}
  else if(t<gS){const k=seg(t,B.hit,gS);cp=V(PIT.x+.4,4.2,mix(11,10.4,k));target=V(PIT.x,2.4,0);fov=36;shake=.09*Math.exp(-(t-B.hit)*4)+.02;if(t<B.hit+.12)flash('#ffffff',.5)}
  else if(t<gl){const q=sm(seg(t,gS,gl));cp=V(mix(1.6,5.8,q),mix(4.2,1.6,q),mix(10.4,10.5,q));target=V(1.2,mix(2.4,4,q),0);fov=mix(40,52,q);shake=.03+.05*q}
  else if(t<rs){const q=seg(t,gl,rs);cp=V(mix(5.8,6.8,q),1.4,mix(10.5,12,q));target=V(1.2,mix(5,10,q),0);fov=mix(54,60,q);shake=.12*Math.exp(-(t-gl)*2)+.04}
  else{const q=sm(seg(t,rs,S0('f')));cp=V(mix(6.5,4.8,q),mix(2.5,6.5,q),mix(14,12,q));target=V(1.2,mix(6,9.6,q),0);fov=mix(52,44,q);shake=.09*Math.exp(-(t-rs)*3)+.02}
  if(t>=gl&&t<gl+.3)flash('#d8fffb',.55-(t-gl)*1.8);
  if(t>=rs&&t<rs+.35)flash('#fff0b8',.7-(t-rs)*2);
  if(t>=gl&&t<rs)speedLines(.45,t,'190,255,250');
  if(t>=rs)speedLines(.3,t,'255,235,170');
  if(t>=rs+.1)tag(0,'GOLDEN TRIDENT',V(PIT.x,trident.position.y+3.6,PIT.z),'#ffe040');
  pf=punch(t,strikeE,5,10);shake+=punch(t,strikeE,.1,12);
 }
 // ============ f: Reiche schockiert, Trident fliegt ins Museum ============
 else if(t<S0('g')){
  const fa=B.flyA,fb=B.flyB;nightFx(1-sm(seg(t,S0('f'),fa)));
  const tp=V(PIT.x,9.4,PIT.z);let ts=1.25;
  if(t>=fa){const p=sm(seg(t,fa,fb));tp.lerpVectors(V(PIT.x,9.4,PIT.z),V(CASE.x,CASE.y,CASE.z),p);tp.y+=Math.sin(p*Math.PI)*4.5;ts=mix(1.25,.55,p)}else tp.y+=Math.sin(t*2.5)*.35;
  trident.visible=true;tGlow.visible=true;trident.position.copy(tp);trident.scale.setScalar(ts);trident.rotation.set(0,t*(t>=fb?1.6:7),t>=fa&&t<fb?.5*Math.sin(seg(t,fa,fb)*Math.PI):0);
  tGlow.position.copy(tp);tGlow.position.y+=.35*ts;tGlow.scale.setScalar(ts*(.9+.12*Math.sin(t*18)));tGlow.material.opacity=.14+.06*Math.sin(t*18);trident.userData.mat.emissiveIntensity=1.6+.9*Math.sin(t*18);
  if(t>=fb)caseLight.intensity=90+40*Math.sin(t*10);
  beamMat.opacity=(t<fa?.3:0)*(1-sm(seg(t,fa-.4,fa)));
  if(t<fa){pit.userData.gl.material.opacity=.4*(1-sm(seg(t,fa,fa+.6)))}
  if(t<fb){
   const RR=[[-3.4,4.6],[-6.2,2.8],[-1.2,3.4]];
   RICH.forEach((c,i)=>{const[x,z]=RR[i];place(c,x,z,.35,'shock');c.pose(-2.2,-2.2,Math.sin(t*30)*.1,0,.3);c.body.position.y=0;c.body.rotation.x=-.12});
   place(max,PIT.x+2.4,0,faceTo(PIT.x+2.4,0,PIT.x,0),'smile');max.pose(-1,-1,0,0,.1);
   POOR.forEach((c,i)=>{const[x,z]=[[3.8,3.6],[6.2,2.4],[8.4,3.6]][i];place(c,x,z,faceTo(x,z,PIT.x,0),'shock');c.pose(-2.2,-2.2,0,0,.3)});
   if(t<fa){const k=seg(t,S0('f'),fa);cp=V(mix(-3,-1,k),mix(3.4,3.8,k),mix(16,15,k));target=V(mix(-2,0,k),mix(6.2,6.6,k),0);fov=mix(50,46,k);kk=1.1}
   else{const p=sm(seg(t,fa,fb));cp=tp.clone().add(V(mix(4.5,2.2,p),mix(-.8,2.0,p),13));target=tp.clone().add(V(0,.8,0));fov=mix(50,44,p);shake=.04;speedLines(.4*(1-p),t,'255,235,170')}
  }else{
   const q=seg(t,fb,S0('g'));cp=V(mix(5.5,-5.5,q),mix(8.2,7.2,q),9.5);target=V(0,5.6,MZ+10.4);fov=44;kk=1;
   place(rd,-9,-6,faceTo(-9,-6,0,MZ+10.4),'shock');place(rm,-11,-8,faceTo(-11,-8,0,MZ+10.4),'shock');place(rk,-7,-9,faceTo(-7,-9,0,MZ+10.4),'shock');
   [rd,rm,rk].forEach(c=>c.pose(-2.2,-2.2,0,0,.3));
   const fr=((t-B.coinTicks[0])%1+1)%1;hud('COINS EVERY SECOND','',t<B.coinTicks[0]?0:fr,'#2ad0d8');
   shake=punch(t,B.coinTicks.filter((_,i)=>i%2==0),.06,10);
  }
  if(t>=fb&&t<fb+.4)flash('#fff3c8',.6-(t-fb)*1.5);
 }
 // ============ g: Familie jubelt ============
 else if(t<S0('h')){
  caseLight.intensity=80+30*Math.sin(t*10);const g0=S0('g');
  trident.visible=true;tGlow.visible=true;trident.position.set(CASE.x,CASE.y+Math.sin(t*2)*.12,CASE.z);trident.scale.setScalar(.62);trident.rotation.set(0,t*1.6,0);tGlow.position.copy(trident.position);tGlow.scale.setScalar(.6);tGlow.material.opacity=.14+.06*Math.sin(t*10);trident.userData.mat.emissiveIntensity=1.6+.9*Math.sin(t*10);
  const fp=[[-4.6,-5.6],[-1.6,-7],[1.8,-7],[4.8,-5.6]],fm=[max,pm,pd,pe];
  fp.forEach(([x,z],i)=>{place(fm[i],x,z,faceTo(x,z,x*.3,z+10),'smile');cheer(fm[i],i*1.9,1)});
  [rd,rm,rk].forEach((c,i)=>{place(c,[-10,-12,-8][i],[-10,-12,-13][i],faceTo(-10,-10,0,MZ+10.4),'worry');c.pose(-.3,-.3,0,0,.15)});
  const q=seg(t,g0,E0('g'));cp=V(mix(-2,1.5,q),mix(6.4,5.6,q),mix(8,4.5,q));target=V(mix(-1,0,q),mix(5.2,5.8,q),-8);fov=mix(46,40,q);
  const fr=((t-B.coinTicks[0])%1+1)%1;hud('COINS EVERY SECOND','',fr,'#2ad0d8');
  shake=punch(t,B.coinTicks.filter((_,i)=>i%2==0),.05,10);
 }
 // ============ h: noch mehr darunter -> Dive -> Gem ============
 else if(!inCard){
  const h0=S0('h'),dv=B.dive,tcut=dv+.55,gem=B.gem;
  trident.visible=true;tGlow.visible=true;trident.position.set(CASE.x,CASE.y+Math.sin(t*2)*.12,CASE.z);trident.scale.setScalar(.62);trident.rotation.set(0,t*1.6,0);tGlow.position.copy(trident.position);tGlow.scale.setScalar(.6);tGlow.material.opacity=.14+.06*Math.sin(t*10);trident.userData.mat.emissiveIntensity=1.6+.9*Math.sin(t*10);caseLight.intensity=80+30*Math.sin(t*10);
  if(t<tcut){
   tint('#2a1a5a',.18);
   place(max,PIT.x-2.6,0,faceTo(PIT.x-2.6,0,PIT.x,0),t<W('h',4)?'smile':'worry');max.pose(-.5,-.5,0,0,.1);max.body.rotation.x=.1;
   if(t>=h0+W('h',4)*0)max.body.rotation.x=.1+.1*Math.sin(t*3);
   const hint=sm(seg(t,h0+2,dv));pit.userData.gl.material.opacity=.1+.35*hint*(.7+.3*Math.sin(t*9));pitLight.intensity=500*hint;beam2.material.opacity=.14*hint;beamMat.opacity=.1*hint;
   shake=.015+.05*hint*Math.abs(Math.sin(t*20));
   if(t<dv){const q=seg(t,h0,dv);cp=V(mix(PIT.x-1,PIT.x-.2,q),mix(5.4,4.8,q),mix(10,7.4,q));target=V(mix(PIT.x-2.6,PIT.x-.8,q),mix(4.6,1.0,q),0);fov=mix(40,36,q)}
   else{const q=sm(seg(t,dv,dv+.4)),q2=sm(seg(t,dv+.2,tcut));cp=V(mix(-.6,1.2,q),mix(3.8,16,q)*(1-q2)+q2*2.2,mix(8.2,5.5,q)*(1-q2)+q2*1.2);target=V(mix(PIT.x-.8,PIT.x,q),mix(1,0,q),0);fov=mix(36,62,q);shake=.06;speedLines(.5,t,'190,255,250')}
   flash('#000',sm(seg(t,tcut-.2,tcut)));kk=t<dv?1.6:1
  }else{
   kk=1;const p0=tcut,p1=gem;const q=seg(t,p0,p1);const ez=q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2;const eq=ez*.55+q*.45;
   const y=mix(-1.5,-90.5,eq);cp=V(SX+Math.sin(t*3)*.4,y,6.4);target=V(SX+Math.sin(t*2.2)*.5,y-.8,-9);fov=mix(74,60,sm(seg(t,gem-.45,gem)));
   hemiL.intensity=.95;town.userData.sun.intensity=0;const sl=shaft.userData.light;sl.position.set(SX,y+1,3.5);sl.intensity=28;
   shake=.05+.03*q;speedLines(.3*(1-sm(seg(t,gem-.4,gem))),t,'255,255,255');
   if(t>=gem){const u=t-gem;cp=V(SX+Math.sin(u*1.4)*2.4,-88.5,mix(9.2,5.8,sm(seg(t,gem,CARD))));target=V(SX,-92.6,-3);fov=50;shake=.14*Math.exp(-u*4)+.03}
   flash(t<gem?'#000':'#e8ddff',t<gem?(1-sm(seg(t,tcut,tcut+.18))):.95*Math.exp(-(t-gem)*5));
   if(t>=W('h',10)&&t<gem+.1)tag(0,'RARER',V(SX+Math.sin(t*2.2)*.5,y+2.8,-6),'#ff2a6a');
  }
 }
 // ============ Endkarte ============
 else{
  const u=t-CARD;kk=1;
  trident.visible=true;tGlow.visible=true;trident.position.set(CASE.x,CASE.y+Math.sin(t*2)*.12,CASE.z);trident.scale.setScalar(.62);trident.rotation.set(0,t*1.6,0);tGlow.position.copy(trident.position);tGlow.scale.setScalar(.6);tGlow.material.opacity=.14+.06*Math.sin(t*10);trident.userData.mat.emissiveIntensity=1.6+.9*Math.sin(t*10);caseLight.intensity=80+30*Math.sin(t*10);
  [max,pm,pd,pe].forEach((c,i)=>{const xs=[-5.6,5.6,9,-9][i],zs=[-6.4,-6.8,-4.6,-4.6][i];place(c,xs,zs,faceTo(xs,zs,0,MZ+10.4),'smile');cheer(c,i*1.7,.6)});
  const k=sm(seg(t,CARD,T.total));cp=V(mix(-2,3,k),mix(9,11,k),mix(27,21,k));target=V(0,7.4,-14);fov=46;
  $('shade').style.display='block';
  const pop=(id,a)=>{const e=$(id);if(t<a)return;const v=t-a;e.style.display='block';e.style.transform=`scale(${v<.12?.6+v/.12*.55:1.15-cl((v-.12)/.1)*.15})`};
  pop('endA',CARD+.12);pop('endB',CARD+.85);pop('endC',CARD+1.8);
  if(u<.18)flash('#ffffff',.6-u*3.3);
 }
 // ---------- Partikel ----------
 for(const e of DB){const u=t-e.t0;if(u<0||u>e.life){continue}for(let k=0;k<e.n;k++){const m=dirt[e.b+k];const a=hash(k,e.b)*6.283,vh=e.spd*(.25+hash(k,2+e.b)*.55),vy=e.spd*(.9+hash(k,3)*.9);const y=e.y+vy*u-9*u*u;if(y<0)continue;m.visible=true;m.position.set(e.x+Math.cos(a)*vh*u,y,e.z+Math.sin(a)*vh*u);m.rotation.set(u*(3+k%4),u*5,u*2);m.scale.setScalar(.35+hash(k,4)*.5)}}
 for(const e of CB){const u=t-e.t0;if(u<0||u>1.25)continue;for(let k=0;k<e.n;k++){const m=coins[e.b+k];const a=(hash(k,e.b)-.5)*1.9,vh=3.6+hash(k,5)*3;m.visible=true;m.position.set(e.ox+Math.sin(a)*vh*u,e.oy+8.5*u-8*u*u,e.oz+Math.cos(a)*vh*u*.9);m.rotation.set(u*9,u*6,Math.PI/2);m.scale.setScalar(.9+hash(k,6)*.5)}}
 if(t<B.dive-.3){
  let si=0;for(let i=0;i<shots.length;i++)if(t>=shots[i]-.02)si=i;
  const u=t-shots[si];const dir=si%2?1:-1;
  const yaw=YAW[si%YAW.length]*.85*(1-.35*sm(cl(u/1.1)))+dir*.12*u;
  const off=cp.clone().sub(target);const c0=Math.cos(yaw),s0=Math.sin(yaw);
  const ox=off.x*c0+off.z*s0,oz=-off.x*s0+off.z*c0;off.x=ox;off.z=oz;
  const push=1-.17*sm(cl(u/.9));off.multiplyScalar(push);cp.copy(target).add(off);
  pf+=Math.max(0,1-u/.16)*4;
  if(t<CARD&&$('tint').style.opacity==='0'){tint(TINTS[si%TINTS.length],.07*Math.max(0,1-u/.5))}
 }
 for(let i=0;i<7;i++){const u=t-B.rh[i];if(u>=0&&u<.45){flash('#ffffff',Math.max(0,.7-u*5));pf+=Math.max(0,1-u/.3)*9;shake+=.07*Math.exp(-u*9)}}
 if(kk!==1){cp.sub(target).multiplyScalar(kk).add(target);cp.y=Math.max(cp.y,1.3)}
 look(cp,target,fov-pf);cam.updateMatrixWorld();Qd.splice(0).forEach(f=>f());
 caption(t>=CARD?-1:t);
 if(shake){cam.position.x+=Math.sin(t*97)*shake*.55;cam.position.y+=Math.sin(t*83+1)*shake*.55;cam.rotation.z+=Math.sin(t*61)*shake*.025}
 const sun=town.userData.sun;sun.target.position.set(cam.position.x*.9+target.x*.1,0,target.z);sun.position.copy(sun.target.position).add(V(40,50,30));
 composer.render();
 dirt.forEach(m=>m.visible=false);coins.forEach(m=>m.visible=false);flt.forEach(m=>m.visible=false)}
window.ready=true;
