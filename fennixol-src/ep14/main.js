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
const RED=/^(must|nothing|kicks|dirt|rock|mayor|panics|glow|golden|trident|freezes|museum|coins|every|second|sleeps|rarer|deeper|relic|day)$/i;
const words=[];for(const l of T.lines)for(const w of l.words)words.push({s:w.w.replace(/[.,:!?]+$/,'').replace(/\.\.\.$/,''),a:w.s,b:w.e});
const chunks=[];for(const l of T.lines){let cur=[];const flush=()=>{if(cur.length){chunks.push({ws:cur,a:cur[0].a,b:cur[cur.length-1].b});cur=[]}};
 for(const w of l.words){cur.push({raw:w.w,s:w.w.replace(/[.,:!?]+$/,'').replace(/\.\.\.$/,''),a:w.s,b:w.e});if(/[.,!?]$/.test(w.w)||cur.length>=3||cur.map(c=>c.s).join(' ').length>=15)flush()}flush()}
function caption(t){const el=$('cap');let c=null;for(let i=0;i<chunks.length;i++){const q=chunks[i],n=chunks[i+1];if(t>=q.a-.03&&t<Math.min(n?n.a-.03:99,q.b+.35))c=q}
 if(!c){el.innerHTML='';return}let cur=-1;c.ws.forEach((w,i)=>{if(t>=w.a-.02)cur=i});
 const len=c.ws.map(w=>w.s).join(' ').length;el.style.fontSize=(len>13?100:116)+'px';
 el.innerHTML=c.ws.map((w,i)=>{const on=i===cur;const u=t-w.a;const sc=on?(u<.09?1+u/.09*.16:1.16-cl((u-.09)/.07)*.06):1;return`<span style="display:inline-block;margin:0 .1em;color:${on?'#ff2a6a':'#ffffff'};transform:scale(${sc})">${w.s.toUpperCase()}</span>`}).join('')}
// ---------- timeline ----------
const B=T.beats;
const W=(id,i)=>L[id].words[i].s, WE=(id,i)=>L[id].words[i].e;
const lerpV=(a,b,k)=>a.clone().lerp(b,k);
const P0=(c,dx,dy,dz)=>c.g.position.clone().add(V(dx,dy,dz));
const seg=(t,a,b)=>cl((t-a)/(b-a));
const MAXP=V(-1.9,0,-1.4),MAXR=1.15;
const faceTo=(x,z,tx=PIT.x,tz=PIT.z)=>Math.atan2(tx-x,tz-z);
const hemiL=town.children.find(o=>o.isHemisphereLight);
const STR=[...B.strikeHook,...B.strikeB,...B.strikePanic];
for(const s of STR){burst(s,PIT.x,.5,PIT.z,10,s===B.strikeB[3]?9:6.5,1.0)}
burst(B.kick,4.4,1.2,-3.2,12,6,1.0);
for(const s of B.steps)burst(s,17-(s-10.05)*7.2,.2,-2.2,3,2.5,.6);
for(let i=0;i<B.coinTicks.length;i++)coinBurst(B.coinTicks[i],i%2?3:5);
// Schaufel-Animation: lift 1 = oben, 0 = unten (Schlag)
function liftAt(t,S,fast=false){let prev=-9,next=99;for(const s of S){if(s<=t)prev=s;else{next=s;break}}
 if(next===99){return .3*sm(seg(t,prev+.15,prev+.6))}
 const dn=next-.26;if(prev===-9)return t<dn?1:1-Math.pow(seg(t,dn,next),2);
 if(t<dn)return sm(seg(t,prev+.1,Math.max(dn-.02,prev+.12)));return 1-Math.pow(seg(t,dn,next),2)}
function applyDig(c,lift,stand=true){const L1=lift;shovel.visible=true;shovel.position.set(0,mix(3.4,4.7,L1),mix(1.7,1.0,L1));shovel.rotation.set(mix(-.45,-1.0,L1),0,0);c.pose(-1.18-.2*L1,-1.25-.2*L1,0,0,.05);c.body.rotation.x=.12-.2*L1}
const punch=(t,S,amp,dec=9)=>{let k=0;for(const s of S){const u=t-s;if(u>=0&&u<.7)k+=amp*Math.exp(-u*dec)}return k};
let t_=0;
window.renderFrame=function(t){
 t_=t;const CARD=B.card;
 for(const i of['hud','bub','tg0','tg1','hook','endA','endB','endC','shade'])$(i).style.display='none';lx.clearRect(0,0,1080,1920);flash('#fff',0);
 let shake=0,cp=V(0,6,20),target=V(0,4,0),fov=48,pf=0;
 // Reset
 for(const c of[max,boss,...VIL]){c.rest();c.g.rotation.set(0,0,0);c.g.rotation.order='XYZ';c.g.visible=false;c.body.position.y=0;c.g.scale.setScalar(1);c.body.scale.setScalar(1)}
 benchG.visible=false;shovel.visible=false;iceBox.visible=false;trident.visible=false;tGlow.visible=false;rock.visible=false;
 hemiL.intensity=1.05;town.userData.sun.intensity=3.2;shaft.userData.light.intensity=0;
 pit.userData.gl.material.opacity=0;beamMat.opacity=0;beam2.material.opacity=0;rings.forEach(r=>r.material.opacity=0);pitLight.intensity=0;caseLight.intensity=0;
 const vilPos=[[-8,-7],[-3.5,-9.5],[5.5,-9],[10,-5.5],[12.5,2.5],[3.8,-3.2]];
 const base=()=>{VIL.forEach((v,i)=>{const[x,z]=vilPos[i];v.g.visible=true;v.g.position.set(x,0,z);v.g.rotation.y=faceTo(x,z);v.set('worry');v.pose(Math.sin(t*3+i)*.1,-Math.sin(t*3+i)*.1,0,0,.08)});};
 const cheer=(v,ph=0,k=1)=>{v.set('smile');v.pose(-2.6,-2.6,Math.sin(t*14+ph)*.2,-Math.sin(t*14+ph)*.2,.5);v.body.position.y=k*Math.abs(Math.sin(t*9+ph))*1.3};
 const showMax=()=>{max.g.visible=true};
 const mayorBase=(x,z,ry)=>{boss.g.visible=true;boss.g.position.set(x,0,z);boss.g.rotation.y=ry};
 const inCard=t>=CARD;
 // ============ HOOK 0 - a.start ============
 if(t<L.a.start){
  base();VIL[5].g.visible=true;
  showMax();max.g.position.copy(MAXP);max.g.rotation.y=MAXR;max.set(t<.3?'yell':'smile');
  applyDig(max,liftAt(t,B.strikeHook));
  mayorBase(7.5,-3.4,-1.5);boss.set('angry');boss.pose(-1.3,-1.3,0,0,.2);
  const k=sm(seg(t,0,L.a.start));
  cp=V(mix(3.6,-1.5,k),mix(3.4,7.5,k),mix(13.5,21,k));target=V(mix(-.7,0,k),mix(3.0,5.2,k),mix(-.5,-8,k));fov=mix(42,50,k);
  pf=punch(t,B.strikeHook,7,10);shake=punch(t,B.strikeHook,.16,12);
  if(t<.35)flash('#ffffff',.5-t*1.4);
  if(t>=W('hook',8)&&t<W('hook',9))tag(0,'RELIC',P0(max,2.2,10.8,0),'#ff2a6a');
  $('hook').style.display='block';$('hook').style.transform=`rotate(-3deg) scale(${t<.14?1.15-t:1.01})`;
 }
 // ============ a: mayor kicks ============
 else if(t<L.b.start){
  base();VIL[5].g.visible=true;
  const u=t-B.kick;
  showMax();max.g.position.copy(MAXP);max.g.rotation.y=MAXR;max.set('worry');max.pose(.2,.2,0,0,.1);
  mayorBase(7.5,-3.4,-1.5);boss.set(t>=W('a',4)?'yell':'angry');boss.pose(0,-1.5+Math.sin(t*20)*.05,0,0,.1);
  if(t>=W('a',3)&&u<0)boss.pose(0,-1.7,0,0,.12);
  const v=VIL[5];if(u<0){v.set('shock');v.g.position.set(4.2,0,-3.2);v.g.rotation.y=-1.3}
  else{boss.pose(0,-1.5,-1.6*sm(seg(u,0,.12)),0,.1);boss.g.position.x=7.5-.3*sm(seg(u,0,.15));const f=Math.max(u,0);v.g.position.set(4.2+3*f,1+17*f-9*f*f,-3.2-3*f);v.g.rotation.set(0,-1.3,f*13);v.set('shock');v.pose(-2.5,-2.5,0,0,.5)}
  const kk=sm(seg(t,W('a',3),L.b.start));
  if(t<W('a',4)){cp=V(2.5,5.2,15);target=V(4.4,4.2,-3);fov=49}
  else if(u<0){const q=sm(seg(t,W('a',4),B.kick));cp=V(mix(2.5,7.4,q),mix(5.2,5.6,q),mix(15,11.5,q));target=V(mix(4.4,6.4,q),mix(4.2,5.2,q),-3.2);fov=mix(49,38,q)}
  else{cp=V(6.0,6.2,16);target=V(5.6,6.0,-3.2);fov=50;shake=.1*Math.exp(-u*5)}
  if(u>=0&&u<.14)flash('#ffffff',.6-u*4);
  if(t>=W('a',4)&&u<0)tag(0,'MAYOR',P0(boss,0,8.8,0),'#ff2a6a');
  speedLines(u>=0&&u<.5?.7:0,t);
 }
 // ============ b ============
 else if(t<L.c.start){
  base();VIL[5].g.visible=false;
  const hero1=t<W('b',2)+.1;const ry=mix(.35,MAXR,sm(seg(t,W('b',2)-.05,W('b',2)+.3)));
  showMax();max.g.position.copy(MAXP);max.g.rotation.y=ry;
  if(t<W('b',2)){max.set('smile');max.pose(0,-2.7*sm(seg(t,W('b',0),W('b',0)+.2))*(.7+.3*Math.sin(t*14)),0,0,.1);max.body.position.y=Math.abs(Math.sin(t*5))*.1}
  else{const S=[...B.strikeB,...B.strikePanic];applyDig(max,liftAt(t,S));max.set(t<W('b',6)?'smile':(t<W('b',12)?'worry':'shock'));
   if(t>=W('b',12)){max.pose(-1.2+Math.sin(t*30)*.5,-1.2-Math.sin(t*30)*.5,Math.sin(t*20)*.4,-Math.sin(t*20)*.4,.3+Math.sin(t*9)*.2);max.body.position.y=Math.abs(Math.sin(t*14))*.35;max.g.rotation.y=MAXR+Math.sin(t*10)*.35;shovel.visible=true;applyDig(max,liftAt(t,B.strikePanic));max.pose(-1.2+Math.sin(t*30)*.6,-1.4-Math.sin(t*30)*.6,Math.sin(t*20)*.4,-Math.sin(t*20)*.4,.3+Math.sin(t*9)*.2);max.set('shock')}}
  // Felsen
  if(t>=B.strikeB[3]){rock.visible=true;const u=t-B.strikeB[3];rock.position.set(PIT.x,Math.max(0,1.1*Math.exp(-u*4)*Math.abs(Math.cos(u*13))),PIT.z);rock.rotation.y=Math.min(u*3,.5)}
  // Buergermeister naht
  if(t>=W('b',8)){const q=seg(t,W('b',8),L.c.start);const mx=mix(19,4.6,sm(q));mayorBase(mx,-1.5-.3*Math.sin(q*3),-1.5);const st=Math.sin(t*15);boss.pose(st*.7,-st*.7,-st*.8,st*.8,.1);boss.body.position.y=Math.abs(st)*.35;boss.set('yell');
   if(q>=.9)boss.pose(-1.4,-1.4,0,0,.1)}
  // Kamera
  if(t<W('b',2)){const q=seg(t,L.b.start,W('b',2));cp=V(mix(-.6,-1.4,q),mix(5.4,5.2,q),mix(11.5,10.2,q));target=V(-1.9,4.9,-1.4);fov=mix(40,36,q);pf=punch(t,[W('b',1)],5,9);
   if(t>=W('b',1)-.1)tag(0,'MAX',P0(max,0,8.6,0),'#2ad0d8')}
  else if(t<W('b',4)-.2){const q=seg(t,W('b',2),W('b',4));cp=V(mix(2.4,3.4,q),mix(4.6,4.2,q),mix(16.5,15.5,q));target=V(mix(-.2,.4,q),mix(3.6,2.8,q),-.6);fov=mix(46,44,q)}
  else if(t<W('b',6)){cp=V(3.4,4.2,15.5);target=V(.4,2.8,-.5);fov=44}
  else if(t<W('b',8)){const q=seg(t,W('b',6),W('b',8));cp=V(mix(3.6,2.8,q),mix(4.2,3.4,q),mix(15.5,12.5,q));target=V(mix(.6,1.1,q),mix(2.8,1.8,q),0);fov=mix(44,40,q)}
  else if(t<W('b',12)){const q=seg(t,W('b',8),W('b',12));const bx=boss.g.position.x;cp=V(bx+mix(3,6,q),mix(4,5,q),mix(18,19,q));target=V(bx-mix(1,2.5,q),mix(3.6,4.2,q),-1.6);fov=mix(50,46,q);shake=.06+.03*Math.sin(t*30);if(t>=W('b',9)&&t<W('b',12))tag(0,'MAYOR',P0(boss,0,8.8,0),'#ff2a6a')}
  else{const q=seg(t,W('b',12),L.c.start);cp=V(mix(-.4,.4,q),5.4,mix(8.6,7.0,q));target=V(-1.9+q*.9,4.6,-1.2);fov=mix(46,40,q);shake=.1+.1*q;bubble('NOT NOW!!',P0(max,.4,8.6,0),t-W('b',12),-5,-20)}
  const pS=[...B.strikeB,...B.strikePanic];pf+=punch(t,pS,5,10);shake+=punch(t,pS,.12,12);
  speedLines(t>=W('b',12)?.35:0,t);
 }
 // ============ c: Zeitlupe, Glow, Trident ============
 else if(t<L.d.start){
  base();VIL[5].g.visible=false;VIL.forEach((v,i)=>{v.set('shock');v.pose(-.3,-.3,0,0,.15);v.body.position.y=0});
  showMax();max.g.position.copy(MAXP);max.g.rotation.y=MAXR;applyDig(max,.8);max.set('shock');
  const brk=Math.sin((t-L.c.start)*.7)*.02;
  mayorBase(4.6,-1.6,-1.5);boss.set('shock');boss.pose(-1.4,-1.4,-.5,.5,.1);
  rock.visible=true;rock.position.set(PIT.x,0,PIT.z);
  const cS=L.c.start,gS=B.glowStart,gl=B.glow,rs=B.rise;
  const g1=sm(seg(t,gS,gl));const g2=t>=gl?1:0;
  pit.userData.gl.material.opacity=.4*g1+.12*g2;pitLight.intensity=250*g1+500*g2;
  for(let i=0;i<3;i++){const ph=((t-gS)*1.1+i/3)%1;const on=t>=gS&&t<rs+.6;rings[i].material.opacity=on?.6*(1-ph)*(g1*.8+.2):0;rings[i].scale.setScalar(.8+ph*5.5)}
  // schwebende Wuerfel
  if(t>=gS-.3){for(let i=0;i<FN;i++){const h1=hash(i,1),h2=hash(i,2),h3=hash(i,3);const a=h1*6.28,r=.6+h2*3.2;const u=t-(gS-.3);const y=.6+u*(.5+h3*.9)*(1+g2);flt[i].visible=y<22;flt[i].position.set(PIT.x+Math.cos(a)*r*(1+u*.06),y,PIT.z+Math.sin(a)*r);flt[i].rotation.set(u*h1*3,u*h2*3,u*h3);flt[i].scale.setScalar(.7+h3*.9)}}
  if(t>=gl){beamMat.opacity=(.2+.04*Math.sin(t*30))*sm(seg(t,gl,gl+.18))*(1-sm(seg(t,L.d.start-.25,L.d.start+.4))*.7);beam2.material.opacity=.09*sm(seg(t,gl,gl+.18))}
  // Trident steigt
  if(t>=rs){const u=t-rs;trident.visible=true;tGlow.visible=true;const y=1+8.4*sm(seg(t,rs,rs+.85));trident.position.set(PIT.x,y,PIT.z);trident.rotation.set(0,u*7,0);trident.scale.setScalar(1.25);tGlow.position.copy(trident.position);tGlow.position.y+=.6;tGlow.material.opacity=.14+.06*Math.sin(u*18);tGlow.scale.setScalar(1+.12*Math.sin(u*18));trident.userData.mat.emissiveIntensity=1.6+.9*Math.sin(u*18)}
  // Kamera
  if(t<gS){const q=seg(t,cS,gS);cp=V(mix(6,4.5,q),mix(3.4,2.6,q),mix(15,12,q));target=V(1.2,mix(3,2.2,q),-.5);fov=44}
  else if(t<gl){const q=sm(seg(t,gS,gl));cp=V(mix(4.5,5.8,q),mix(2.6,1.6,q),mix(12,10.5,q));target=V(1.2,mix(2.2,4,q),0);fov=mix(44,52,q);shake=.03+.05*q}
  else if(t<rs){const q=seg(t,gl,rs);cp=V(mix(5.8,6.8,q),1.4,mix(10.5,12,q));target=V(1.2,mix(5,10,q),0);fov=mix(54,60,q);shake=.12*Math.exp(-(t-gl)*2)+.04}
  else{const q=sm(seg(t,rs,L.d.start));cp=V(mix(6.5,4.8,q),mix(2.5,6.5,q),mix(14,12,q));target=V(1.2,mix(6,9.6,q),0);fov=mix(52,44,q);shake=.09*Math.exp(-(t-rs)*3)+.02}
  if(t>=gl&&t<gl+.3)flash('#d8fffb',.55-(t-gl)*1.8);
  if(t>=rs&&t<rs+.35)flash('#fff0b8',.7-(t-rs)*2);
  if(t>=gl&&t<rs)speedLines(.45,t,'190,255,250');
  if(t>=rs)speedLines(.3,t,'255,235,170');
  if(t>=rs+.1)tag(0,'GOLDEN TRIDENT',V(PIT.x,trident.position.y+3.6,PIT.z),'#ffe040');
 }
 // ============ d: Eis, Flug, Muenzen, Schlaf ============
 else if(t<L.e.start){
  const fz=B.freeze,fa=B.flyA,fb=B.flyB;
  // Trident-Position
  const tp=V(PIT.x,9.4,PIT.z);let ts=1.25;
  if(t>=fa){const p=sm(seg(t,fa,fb));tp.lerpVectors(V(PIT.x,9.4,PIT.z),V(CASE.x,CASE.y,CASE.z),p);tp.y+=Math.sin(p*Math.PI)*4.5;ts=mix(1.25,.55,p)}
  else tp.y+=Math.sin(t*2.5)*.35;
  trident.visible=true;tGlow.visible=true;trident.position.copy(tp);trident.scale.setScalar(ts);trident.rotation.set(0,t*(t>=fb?1.6:7),t>=fa&&t<fb?.5*Math.sin(seg(t,fa,fb)*Math.PI):0);
  tGlow.position.copy(tp);tGlow.position.y+=.35*ts;tGlow.scale.setScalar(ts*(.9+.12*Math.sin(t*18)));tGlow.material.opacity=.14+.06*Math.sin(t*18);trident.userData.mat.emissiveIntensity=1.6+.9*Math.sin(t*18);
  const landed=t>=fb;
  if(landed){caseLight.intensity=90+40*Math.sin(t*10)}
  if(t<L.d.start+1.3||true){const f=1-sm(seg(t,L.d.start,L.d.start+.6));beamMat.opacity=(t<fa?.4:0)*f;beam2.material.opacity=.0}
  if(t<fb){pit.userData.gl.material.opacity=.4*(1-sm(seg(t,fa,fa+.6)))}
  if(t<W('d',8)-.05){
   // Szene am Platz
   base();VIL[5].g.visible=false;VIL.forEach(v=>{v.set('shock');v.pose(-.4,-.4,0,0,.15)});
   showMax();max.g.position.copy(MAXP);max.g.rotation.y=MAXR;max.set('shock');applyDig(max,.8);
   mayorBase(4.6,-1.6,-1.5);
   if(t<fz){boss.set('yell');boss.pose(-1.4,-1.4,-.5,.5,.1)}else{boss.set('shock');boss.pose(-2.0,-2.0,0,0,.4);iceBox.visible=true;iceBox.position.set(4.6,3.8,-1.6);iceBox.scale.setScalar(1+.02*Math.sin(t*20))}
   if(t<fa){cp=V(mix(7.4,6.8,seg(t,L.d.start,fa)),5.6,mix(9.4,8.6,seg(t,L.d.start,fa)));target=V(4.6,5.0,-1.6);fov=mix(42,38,seg(t,L.d.start,fa));
    if(t>=W('d',1)&&t<fz)tag(0,'MAYOR',P0(boss,0,8.8,0),'#ff2a6a');
    if(t>=fz&&t<fz+.35)flash('#c8f4ff',.5-(t-fz)*1.4);
    if(t>=fz)speedLines(.0,t)}
   else{const p=sm(seg(t,fa,fb));cp=tp.clone().add(V(mix(4.5,2.2,p),mix(-.8,2.0,p),13));target=tp.clone().add(V(0,.8,0));fov=mix(50,44,p);shake=.04;speedLines(.4*(1-p),t,'255,235,170')}
   if(t>=fb&&t<fb+.4){flash('#fff3c8',.6-(t-fb)*1.5)}
  }
  else if(t<W('d',15)-.05){
   // Vitrine, Muenzen, Jubel
   for(let i=0;i<3;i++){const v=VIL[i];const xs=[-9,9,11][i],zs=[-8.5,-9,-6.5][i];v.g.visible=true;v.g.position.set(xs,0,zs);v.g.rotation.y=faceTo(xs,zs,0,MZ+10.4);cheer(v,i*1.7)}
   const q=seg(t,W('d',8),W('d',15));cp=V(mix(5.5,-5.5,q),mix(8.2,7.2,q),9.5);target=V(0,5.6,MZ+10.4);fov=44;
   const fr=((t-B.coinTicks[0])%1+1)%1;hud('COINS EVERY SECOND','',t<B.coinTicks[0]?0:fr,'#2ad0d8');
   if(t>=W('d',12)&&t<W('d',14))tag(0,'COINS',V(0,CASE.y+4.6,CASE.z),'#fff0b0');
   shake=punch(t,B.coinTicks.filter((_,i)=>i%2==0),.06,10);
  }
  else{
   // Max schlaeft
   benchG.visible=true;max.g.visible=true;max.g.rotation.order='YXZ';max.g.rotation.set(-Math.PI/2,Math.PI/2,0);max.g.position.set(BENCH.x+3.9,2.75+Math.sin(t*1.6)*.04,BENCH.z);max.set('sleep');max.pose(.1,.2,0,0,.1);
   for(let i=0;i<3;i++){const v=VIL[i];const xs=[-8,8.5,10.5][i],zs=[-4,-2,5][i];v.g.visible=true;v.g.position.set(xs,0,zs);v.g.rotation.y=faceTo(xs,zs,0,MZ+10.4);cheer(v,i*1.7,.8)}
   const q=seg(t,W('d',15),L.e.start);cp=V(mix(6,5,q),mix(9.0,8.4,q),mix(21,20,q));target=V(-2.6,mix(3.0,2.8,q),5.6);fov=mix(44,42,q);
   const fr=((t-B.coinTicks[0])%1+1)%1;hud('COINS EVERY SECOND','',fr,'#2ad0d8');
   zz(t,V(BENCH.x-1.2,5.2,BENCH.z));
  }
 }
 // ============ e: Schlaf -> Dive -> Gem ============
 else if(!inCard){
  const dv=B.dive,tcut=dv+.55,gem=B.gem;
  trident.visible=true;tGlow.visible=true;trident.position.set(CASE.x,CASE.y+Math.sin(t*2)*.12,CASE.z);trident.scale.setScalar(.62);trident.rotation.set(0,t*1.6,0);tGlow.position.copy(trident.position);tGlow.scale.setScalar(.6);tGlow.material.opacity=.14+.06*Math.sin(t*10);trident.userData.mat.emissiveIntensity=1.6+.9*Math.sin(t*10);caseLight.intensity=80+30*Math.sin(t*10);
  if(t<tcut){
   benchG.visible=true;max.g.visible=true;max.g.rotation.order='YXZ';max.g.rotation.set(-Math.PI/2,Math.PI/2,0);max.g.position.set(BENCH.x+3.9,2.75+Math.sin(t*1.6)*.04,BENCH.z);max.set('sleep');max.pose(.1,.2,0,0,.1);
   const hint=sm(seg(t,W('e',3),W('e',5)+.3));pit.userData.gl.material.opacity=.1+.35*hint*(.7+.3*Math.sin(t*9));pitLight.intensity=500*hint;beam2.material.opacity=.14*hint;beamMat.opacity=.1*hint;
   if(t<dv){const q=seg(t,L.e.start,dv);cp=V(mix(5,2.4,q),mix(8.4,6.0,q),mix(20,15.5,q));target=V(-2.6,mix(2.8,2.9,q),5.6);fov=mix(42,38,q);zz(t,V(BENCH.x-1.2,5.2,BENCH.z));
    if(t>=W('e',4)&&t<dv)speedLines(.0,t)}
   else{const q=sm(seg(t,dv,dv+.4)),q2=sm(seg(t,dv+.2,tcut));cp=V(mix(-.6,1.2,q),mix(3.8,16,q)*(1-q2)+q2*2.2,mix(8.2,5.5,q)*(1-q2)+q2*1.2);target=V(mix(-2.4,PIT.x,q),mix(2.9,0,q),mix(3.6,0,q));fov=mix(38,62,q);shake=.06;speedLines(.5,t,'190,255,250')}
   flash('#000',sm(seg(t,tcut-.2,tcut)))
  }else{
   // Schacht
   const p0=tcut,p1=gem;const q=seg(t,p0,p1);const ez=q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2;const eq=ez*.55+q*.45;
   const y=mix(-1.5,-90.5,eq);cp=V(SX+Math.sin(t*3)*.4,y,6.4);target=V(SX+Math.sin(t*2.2)*.5,y-.8,-9);fov=mix(74,60,sm(seg(t,gem-.45,gem)));
   hemiL.intensity=.95;town.userData.sun.intensity=0;const sl=shaft.userData.light;sl.position.set(SX,y+1,3.5);sl.intensity=28;
   shake=.05+.03*q;speedLines(.3*(1-sm(seg(t,gem-.4,gem))),t,'255,255,255');
   if(t>=gem){const u=t-gem;cp=V(SX+Math.sin(u*1.4)*2.4,-88.5,mix(9.2,5.8,sm(seg(t,gem,CARD))));target=V(SX,-92.6,-3);fov=50;flash('#e8ddff',.95*Math.exp(-u*5));shake=.14*Math.exp(-u*4)+.03}
   flash(t<gem?'#000':'#e8ddff',t<gem?(1-sm(seg(t,tcut,tcut+.18))):.95*Math.exp(-(t-gem)*5));
   if(t>=W('e',13)&&t<gem+.1)tag(0,'RARE',V(SX+Math.sin(t*2.2)*.5,y+2.8,-6),'#ff2a6a');
  }
 }
 // ============ End card ============
 else{
  const u=t-CARD;
  max.g.visible=false;
  trident.visible=true;tGlow.visible=true;trident.position.set(CASE.x,CASE.y+Math.sin(t*2)*.12,CASE.z);trident.scale.setScalar(.62);trident.rotation.set(0,t*1.6,0);tGlow.position.copy(trident.position);tGlow.scale.setScalar(.6);tGlow.material.opacity=.14+.06*Math.sin(t*10);trident.userData.mat.emissiveIntensity=1.6+.9*Math.sin(t*10);caseLight.intensity=80+30*Math.sin(t*10);
  VIL.forEach((v,i)=>{if(i>2)return;const xs=[-5.6,5.6,9][i],zs=[-6.4,-6.8,-4.6][i];v.g.visible=true;v.g.position.set(xs,0,zs);v.g.rotation.y=faceTo(xs,zs,0,MZ+10.4);cheer(v,i*1.7,.6)});
  const k=sm(seg(t,CARD,T.total));cp=V(mix(-2,3,k),mix(9,11,k),mix(27,21,k));target=V(0,7.4,-14);fov=46;
  $('shade').style.display='block';
  const pop=(id,a)=>{const e=$(id);if(t<a)return;const v=t-a;e.style.display='block';e.style.transform=`scale(${v<.12?.6+v/.12*.55:1.15-cl((v-.12)/.1)*.15})`};
  pop('endA',CARD+.12);pop('endB',CARD+.85);pop('endC',CARD+1.8);
  if(u<.18)flash('#ffffff',.6-u*3.3);
 }
 // ---------- Partikel ----------
 for(const e of DB){const u=t-e.t0;if(u<0||u>e.life){continue}for(let k=0;k<e.n;k++){const m=dirt[e.b+k];const a=hash(k,e.b)*6.283,vh=e.spd*(.25+hash(k,2+e.b)*.55),vy=e.spd*(.9+hash(k,3)*.9);const y=e.y+vy*u-9*u*u;if(y<0)continue;m.visible=true;m.position.set(e.x+Math.cos(a)*vh*u,y,e.z+Math.sin(a)*vh*u);m.rotation.set(u*(3+k%4),u*5,u*2);m.scale.setScalar(.35+hash(k,4)*.5)}}
 for(const e of CB){const u=t-e.t0;if(u<0||u>1.25)continue;for(let k=0;k<e.n;k++){const m=coins[e.b+k];const a=(hash(k,e.b)-.5)*1.9,vh=3.6+hash(k,5)*3;m.visible=true;m.position.set(Math.sin(a)*vh*u,CASE.y+1.6+8.5*u-8*u*u,CASE.z+1.6+Math.cos(a)*vh*u*.9);m.rotation.set(u*9,u*6,Math.PI/2);m.scale.setScalar(.9+hash(k,6)*.5)}}
 dirt.forEach(m=>{});
 {const K=t<B.dive?((t>=L.b.start&&t<W('b',4)-.2)?1.75:1.5):(t<B.dive+.4?mix(1.5,1,sm(seg(t,B.dive,B.dive+.4))):1);if(!inCard&&t<B.dive+.6){cp.sub(target).multiplyScalar(K).add(target);cp.y=Math.max(cp.y,t<B.dive?1.3:cp.y)}}look(cp,target,fov-pf);cam.updateMatrixWorld();Qd.splice(0).forEach(f=>f());
 caption(t>=CARD?-1:t);
 if(shake){cam.position.x+=Math.sin(t*97)*shake*.55;cam.position.y+=Math.sin(t*83+1)*shake*.55;cam.rotation.z+=Math.sin(t*61)*shake*.025}
 const sun=town.userData.sun;sun.target.position.set(cam.position.x*.9+target.x*.1,0,target.z);sun.position.copy(sun.target.position).add(V(40,50,30));
 // Partikel unsichtbar machen (naechster Frame setzt neu)
 composer.render();
 dirt.forEach(m=>m.visible=false);coins.forEach(m=>m.visible=false);flt.forEach(m=>m.visible=false)}
function zz(t,wp){const q=(t*.9)%1;const e=[0,1];tag(0,'Z',wp.clone().add(V(0,q*2.2,0)),'#ffffff');tag(1,'ZZ',wp.clone().add(V(.6,((t*.9+.5)%1)*2.4+.8,0)),'#bfeaff')}
window.dbg=()=>1;window.ready=true;
