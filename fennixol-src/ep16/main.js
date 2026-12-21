// ---------- camera & overlays ----------
const cam=new THREE.PerspectiveCamera(48,1080/1920,.1,900);
const composer=new EffectComposer(renderer,new THREE.WebGLRenderTarget(1080,1920,{type:THREE.HalfFloatType,samples:4}));composer.setSize(1080,1920);composer.addPass(new RenderPass(town,cam));composer.addPass(new UnrealBloomPass(new THREE.Vector2(1080,1920),.3,.6,.85));composer.addPass(new OutputPass());
function look(p,t,fov=48){cam.position.copy(p);cam.fov=fov;cam.updateProjectionMatrix();cam.lookAt(t)}
const $=id=>document.getElementById(id);
function hud(label,val,frac,col){$('hud').style.display='block';$('hl').textContent=label;$('hv').textContent=val;$('hv').style.color=col;$('fill').style.width=(cl(frac)*100)+'%';$('fill').style.background=col}
function proj(v){const p=v.clone().project(cam);return[(p.x*.5+.5)*1080,(-p.y*.5+.5)*1920]}
const Qd=[];function bubble(...a){Qd.push(()=>bubble_(...a))}function tag(...a){Qd.push(()=>tag_(...a))}
function bubble_(text,wp,u,rot=-4,dy=0){const b=$('bub');b.style.display='block';b.innerHTML=text;let[x,y]=proj(wp);x=cl(x,330,750);y=cl(y+dy,500,1040);
 const s=u<.18?.4+u/.18*.8:1.2-cl((u-.18)/.1)*.2;b.style.left=x+'px';b.style.top=y+'px';b.style.transform=`translate(-50%,-50%) rotate(${rot}deg) scale(${s})`}
function tag_(i,text,wp,col='#ffffff'){const e=$('tg'+i);e.style.display='block';e.textContent=text;e.style.color=col;const[x,y]=proj(wp);e.style.left=cl(x,120,960)+'px';e.style.top=cl(y,440,1500)+'px'}
const lx=$('lines').getContext('2d');
function speedLines(a,t){if(a<=0)return;lx.strokeStyle=`rgba(255,255,255,${a})`;seed=(Math.floor(t*30)%97)*131+11;for(let i=0;i<46;i++){const x=rnd()<.5?rnd()*300:780+rnd()*300,y=rnd()*1920,h=120+rnd()*360;lx.lineWidth=3+rnd()*6;lx.beginPath();lx.moveTo(x,y);lx.lineTo(x,y+h);lx.stroke()}}
function flash(c,a){$('flash').style.background=c;$('flash').style.opacity=cl(a)}
// ---------- captions ----------
const RED=/^(rain|raining|cloud|storm|lightning|umbrella|crush|lily|lily's|mia|gary|angry|no|bigger|first|like|dry|boom|zap)$/i;
const words=[];for(const l of T.lines)for(const w of l.words)words.push({s:w.w.replace(/[.,:!?]+$/,'').replace(/\.\.\.$/,''),a:w.s,b:w.e});
function caption(t){const el=$('cap');let w=null;for(let i=0;i<words.length;i++){const q=words[i],n=words[i+1];if(t>=q.a-.02&&t<Math.min(n?n.a:99,q.b+.28))w=q}
 if(!w){el.textContent='';return}el.textContent=w.s.toUpperCase();const u=t-w.a;el.style.transform=`scale(${u<.09?.7+u/.09*.42:1.12-cl((u-.09)/.07)*.12})`;el.style.color=RED.test(w.s)?'#ff2a3c':'#ffe81f';el.style.fontSize=(w.s.length>9?104:128)+'px'}
// ---------- timeline ----------
const IDS=['hook','a','b','c','d','e','f','g','h','i','j','l1','k','m','n','l2','o','p','q'];
const W=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)].s;
const S=id=>L[id].start;
const BACKCUT=T.total-.8;
const hand=(c,side,up=3.6,fwd=1.3)=>{const a=c.g.rotation.y,x=side*1.5;return c.g.position.clone().add(V(x*Math.cos(a)+fwd*Math.sin(a),up+c.body.position.y,-x*Math.sin(a)+fwd*Math.cos(a)))};
const P0=(c,dx,dy,dz)=>c.g.position.clone().add(V(dx,dy,dz));
const step=(c,w,amp=.75)=>{c.pose(Math.sin(w)*amp,-Math.sin(w)*amp,-Math.sin(w)*amp*.9,Math.sin(w)*amp*.9,.08);c.body.position.y=Math.abs(Math.sin(w))*.35};
const HK=[[S('c'),60],[S('d'),48],[S('e'),41],[S('f'),34],[S('g'),28],[S('i'),20],[S('j'),9],[S('k'),0]];
function hudVal(t){for(let i=1;i<HK.length;i++){const[a,va]=HK[i-1],[b,vb]=HK[i];if(t<=b)return va+(vb-va)*cl((t-a)/(b-a))}return 0}
function rain(c,t,amt,floor=0,spreadX=2){const{drops}=c.userData;const n=c.visible?Math.round(cl(amt)*drops.length):0;const h=c.position.y-.7-floor;
 drops.forEach((d,i)=>{d.visible=i<n;if(i>=n)return;const sp=1.6+hash(i,3)*.8;const u=(t*sp+hash(i,1))%1;d.position.set(c.position.x+(hash(i,2)-.5)*2*spreadX*c.scale.x,c.position.y-.7-u*h,c.position.z+(hash(i,4)-.5)*1.6*c.scale.z)})}
function cloud(c,pos,s=1,dark=0,t=0){c.visible=true;c.position.copy(pos);c.position.y+=Math.sin(t*3+pos.x)*.18;c.scale.setScalar(s);c.userData.m.color.setHex(0x9aa3b8).lerp(new THREE.Color(0x3a3d52),dark)}
function zap(x,y,z){bolt.visible=true;bolt.position.set(x,y,z)}
const Hx=HX,M0=HMX;
window.renderFrame=function(t0){
 const t=t0>=BACKCUT?.05+(t0-BACKCUT):t0;
 for(const i of['hud','bub','end','tg0','tg1','hook'])$(i).style.display='none';lx.clearRect(0,0,1080,1920);flash('#fff',0);
 const seg=(a,b)=>cl((t-a)/(b-a));let shake=0;
 for(const c of[hero,mia,mayor,lily]){c.rest();c.g.rotation.set(0,0,0);c.g.visible=false;c.body.position.y=0;c.g.scale.setScalar(1);c.body.scale.setScalar(1)}
 gary.visible=false;gary.scale.setScalar(.72);for(const c of[cH,cL,cM])c.visible=false;umb.visible=blow.visible=bolt.visible=false;umb.rotation.set(0,0,0);umb.scale.setScalar(.8);mCrown.visible=true;hearts.forEach(h=>h.visible=false);
 let cp=V(Hx,7,26),target=V(Hx,5.2,3),fov=50,rH=0,rL=0,rM=0,rHf=0;
 const sh=(c,x,z,ry,face)=>{c.g.visible=true;c.g.position.set(x,0,z);c.g.rotation.y=ry;c.set(face)};
 const hc=(dy=0,s=1,dark=0)=>cloud(cH,P0(hero,0,9.1+dy,0),s,dark,t);
 const holdUmb=(c=lily)=>{c.aL.rotation.set(-1.7,0,.25);c.g.updateMatrixWorld(true);umb.visible=true;umb.position.copy(hand(c,-1,3.9,1.2));umb.rotation.z=-.12};
 const cam_=(x,y,d,tx,ty,f=50,z=4)=>{cp=V(x,y,z+d);target=V(tx,ty,z);fov=f};
 const lilyDrip=()=>{cloud(cL,P0(lily,.3,6.75,.3),.42,.2,t);rL=.3};
 // ===== hook =====
 if(t<S('a')){const k=sm(seg(0,S('a')));
  sh(hero,Hx-2.6,4,.45,'worry');hero.pose(0,-.3,0,0,.1);hc(mix(2,0,sm(seg(0,.6))),1.05,.2);rH=.9;
  sh(lily,Hx+mix(5.2,3.4,k),4,-.6,'smile');step(lily,t*7,.4);holdUmb();
  cam_(Hx+.4,7.2,mix(29,25,k),Hx+.5,5.8,50);if(t>=W('hook',8))tag(0,'LILY',P0(lily,0,9.2,0),'#ff7ac8');
  if(t<3.4){$('hook').style.display='block';$('hook').style.transform=`rotate(-3deg) scale(${t<.14?1.15-t:1.01})`}}
 else if(t<S('b')){const k=sm(seg(S('a'),S('b')));sh(hero,Hx-2.6,4,.2,t<W('a',4)?'shock':'yell');hero.pose(0,-2.6,0,0,.3);hero.head.rotation.x=-.3;hc(0,1.15,.25);rH=1;
  cam_(Hx-2.6,mix(5.2,6.2,k),mix(17,21,k),Hx-2.6,6.6,48);if(t>=W('a',4))bubble('MY CLOUD?!',P0(hero,2.2,7.2,1),t-W('a',4),5,0)}
 else if(t<S('c')){const k=sm(seg(S('b'),W('b',3)));sh(hero,Hx-4,4,.9,'shock');hc(0,1,.25);rH=.8;
  sh(lily,Hx+mix(10,2.6,k),4,-1.0,'smile');if(k<1)step(lily,t*8,.5);holdUmb();lilyDrip();
  if(t<W('b',8))cam_(Hx+mix(.5,-.3,k),7,25,Hx+mix(.5,-.3,k),5.6);else{lily.set('worry');cam_(Hx+2.4,6,15,Hx+2.4,5.8,48);tag(0,'?',P0(lily,2.6,8,0),'#ffd21c')}
  if(t>=W('b',4)&&t<W('b',8))tag(0,'SAME OLD UMBRELLA',P0(lily,0,9.4,0),'#8cc4ff')}
 else if(t<S('d')){const k=sm(seg(S('c'),S('d')));sh(hero,Hx-2,4,.3,'shock');hero.pose(-.3,-.3,0,0,.9);hc(0,mix(1.1,1.6,k),mix(.3,.9,k));rH=1;shake=.06+.1*k;
  cam_(Hx-2,6.4,mix(23,18,k),Hx-2,6.6,50);if(t<S('c')+.5)flash('#ff2a3c',.35-(t-S('c'))*.6);if(t>=W('c',7)){zap(Hx+1,9.3,4.5);flash('#fff',.4-(t-W('c',7))*1.2)}}
 else if(t<S('e')){const b=W('d',9);sh(hero,Hx-3,4,.8,t<b?'worry':'shock');hc(0,1.3,.6);rH=1;
  sh(mia,Hx+2.6,4.6,-.8,Math.sin(t*20)>0&&t<W('d',4)?'yell':(t<b?'smile':'shock'));mia.pose(-.6,-1.2,0,0,.1);
  cam_(Hx-.4,6.8,24,Hx-.4,5.6);if(t<W('d',5))bubble('WHY ARE YOU WET?',P0(mia,-.6,8.6,0),t-S('d'),4,0);
  else if(t<b)bubble('JUST SWEATING!',P0(hero,1.4,7,1),t-W('d',5),-4,30);tag(0,'MIA',P0(mia,0,7.6,0),'#ff7ac8');
  if(t>=b){zap(hero.g.position.x+.3,8.6,4.6);shake=.3;flash('#fff',.75-(t-b)*1.6);hero.pose(-2.6,-2.6,-.4,.4,.8);hero.body.position.y=Math.abs(Math.sin(t*14))*.6;bubble('BOOM!',V(Hx+1,10,4),t-b,8,0)}}
 else if(t<S('f')){const c1=W('e',7);
  if(t<c1){const k=seg(S('e'),c1);sh(hero,Hx+mix(-10,8,k),4,1.5,'yell');step(hero,t*15);hc(.2,1.1,.6);cH.position.x-=1.8;rH=1;cam_(Hx+mix(-5,4,k),6.6,25,Hx+mix(-5,4,k),5.4);speedLines(.5,t)}
  else{const k=sm(seg(c1,S('f')));sh(hero,M0+1,-1.6,0,'worry');hero.g.position.y=.6;hero.pose(-.2,-.2,-1.55,-1.55,.1);hc(-.4,1.35,.5);rH=1;rHf=1.5;
   cam_(M0+1,7.4,mix(27,22,k),M0+1,5.4,50,-1);bubble('NOT THE COUCH!',P0(hero,0,11.6,1),t-W('e',9),-4,0)}}
 else if(t<S('g')){const bad=W('f',6),ang=W('f',10);sh(hero,M0-2.6,3,.3,t<bad?'smile':'shock');
  const mk=sm(seg(S('f'),S('f')+.9));sh(mayor,M0+mix(12,4.6,mk),4,-1.35,t<bad?'smile':'shock');if(mk<1)step(mayor,t*11,.6);else mayor.pose(-1.4,-1.4,0,0,.05);
  blow.visible=true;blow.position.copy(hand(mayor,0,3.4,1.8));blow.rotation.set(-.6,mayor.g.rotation.y,0);
  const gr=sm(seg(bad,ang+.4));hc(Math.sin(t*9)*.35*(t>bad?1:0),mix(1.1,1.75,gr),mix(.35,1,gr));cH.position.x+=Math.sin(t*14)*.4*(t>W('f',3)?1:0);rH=1;
  cam_(M0+.4,7,mix(26,23,gr),M0+.4,6);tag(0,'MAYOR',P0(mayor,0,8.2,0),'#ffd21c');if(t>=W('f',3)&&t<bad)bubble('VRRRRM!',P0(mayor,-2,8.4,1),t-W('f',3),6,-20);
  if(t>=bad&&t<ang)bubble('BAD IDEA',P0(hero,0,13,0),t-bad,-4,40);
  if(t>=ang){zap(M0+1,9,4);shake=.25;flash('#fff',.5-(t-ang)*1.3)}}
 else if(t<S('h')){const z=W('g',4),k=sm(seg(S('g'),z));sh(hero,M0-4.6,4,.8,t<z?'smile':'yell');hc(0,1.25,.8);rH=1;
  gary.visible=true;gary.position.set(M0+mix(18,4.2,k),0,-1.5);gary.rotation.y=-Math.PI/3;gary.userData.legs.forEach((l,j)=>l.rotation.x=k<1?Math.sin(t*12+j*Math.PI)*.45:0);
  if(t>=z){zap(M0+3.4,11.4,3);flash('#fff',.6-(t-z)*1.5);shake=.3;gary.position.y=Math.abs(Math.sin((t-z)*9))*1.4;gary.userData.trunk.rotation.x=-1.6}else gary.userData.trunk.rotation.x=-.3;
  if(t>=W('g',5)){const r=seg(W('g',5),S('h'));gary.position.x=M0+4.2-r*5;hero.g.position.x=M0-4.6-r*4;step(hero,t*15);hero.g.rotation.y=-1.4;cH.position.x=hero.g.position.x;speedLines(.4,t)}
  cam_(M0-.6,8,32,M0-.6,6);tag(0,'GARY',gary.position.clone().add(V(0,9.2,0)),'#ffffff');if(t>=z&&t<W('g',5))bubble('ZAP!',V(M0+1,12,2),t-z,-8,0)}
 else if(t<S('i')){const k=sm(seg(S('h'),S('i')));sh(hero,M0,4,0,t<W('h',8)?'worry':'angry');hc(.1,1.2,.8);rH=1;rHf=0;
  cam_(M0,6.2,mix(19,12.5,k),M0,mix(6,5.2,k),46);if(t>=W('h',8))bubble('TO HER FACE',P0(hero,0,7.6,1.4),t-W('h',8),-5,-10)}
 else if(t<S('j')){const slip=W('i',6),slide=W('i',8),k=seg(S('i'),slip),s2=sm(seg(slip,W('i',9)+.5));
  sh(hero,Hx+(t<slip?mix(-14,-4,k):mix(-4,1,s2)),4,1.4,t<slip?'yell':'shock');if(t<slip)step(hero,t*16);else{hero.body.rotation.x=-.9*sm(seg(slip,slip+.3))*(1-sm(seg(W('i',11),S('j'))));hero.pose(-2.8,-2.8,-.5,.5,.4)}
  hc(.2,1.15,.85);cH.position.x-=t<slip?1.6:.4;rH=1;
  sh(lily,Hx+4.4,4,-1.1,t<slip?'smile':'shock');holdUmb();lilyDrip();
  cam_(Hx+(t<slip?mix(-7,-1,k):mix(-1,1.8,s2)),6.6,25,Hx+(t<slip?mix(-7,-1,k):mix(-1,1.8,s2)),5.4);speedLines(t<W('i',11)?.5:0,t);
  if(t>=slide&&t<W('i',9))bubble('WHOOOA!',P0(hero,0,8,1),t-slide,-6,-20)}
 else if(t<S('l1')){const st=W('j',3),k=sm(seg(st,S('l1')));sh(hero,Hx-1.4,4,1.1,'worry');hero.pose(-1.2,-.1,0,0,.1);hc(0,1.2,.85);rH=1;
  sh(lily,Hx+2.4+k*2.6,4,-1.0,t<st?'smile':'worry');if(k>0&&k<1)step(lily,t*9,.35);holdUmb();lilyDrip();
  cam_(Hx+1,6.6,23,Hx+1,5.6);if(t<st)bubble('LILY, I...',P0(hero,0,7.6,1),t-S('j'),-4,-10);if(t>=W('j',4)){flash('#1238d8',.12)}}
 else if(t<S('k')){const k=sm(seg(S('l1'),S('k')));sh(lily,Hx+5,4,-.5,'worry');holdUmb();lilyDrip();rL=.5;
  cam_(Hx+4.4,6.2,mix(17,13.5,k),Hx+4.6,5.8,46);bubble("PLEASE DON'T SAY IT",P0(lily,-.4,9.6,0),t-S('l1'),-3,-30);tag(0,'LILY',P0(lily,-2.4,4.6,1),'#ff7ac8')}
 else if(t<S('m')){const ex=W('k',5),k=sm(seg(ex,ex+.6));sh(hero,Hx-1.4,4,.5,'worry');hero.pose(0,0,0,0,.1);hero.head.rotation.x=.3;hc(mix(-.4,.4,k),mix(1.1,1.9,k),1);rH=1;
  sh(lily,Hx+5,4,-.9,t<ex?'worry':'shock');holdUmb();lilyDrip();cam_(Hx+mix(-1.4,1.2,k),6.6,mix(17,28,k),Hx+mix(-1.4,1.2,k),6,50);
  if(t>=ex){zap(Hx-4,9.6,4.5);shake=.35;flash('#fff',.6-(t-ex)*1.2)}}
 else if(t<S('n')){const rip=W('m',3),k=seg(rip,S('n'));sh(hero,Hx-2.6,4,.9,'shock');hc(0,1.45,.9);rH=1;cH.position.x-=1;
  sh(lily,Hx+3,4,-.8,t<rip?'worry':'shock');if(t<rip){holdUmb();lilyDrip();umb.rotation.z+=Math.sin(t*30)*.15*seg(S('m'),rip)}else{lily.pose(-2.6,-2.6,0,0,.5);umb.visible=true;umb.position.set(Hx+1.8-k*9,3.9+Math.sin(k*2.6)*9,5.2);umb.rotation.z=-k*9;cloud(cL,P0(lily,.3,mix(6.75,8.6,sm(k*1.6)),0),mix(.42,1.2,sm(k*1.6)),.5,t);rL=sm(k*2)}
  cam_(Hx+.4,7,25,Hx+.4,6);speedLines(.6,t);shake=.05}
 else if(t<S('l2')){const big=W('n',8),k=sm(seg(S('n'),big+.5));sh(lily,Hx+3,4,-.6,'worry');cloud(cL,P0(lily,0,8.8,0),mix(1.2,1.75,k),mix(.4,.95,k),t);rL=1;
  sh(hero,Hx-3.4,4,.7,'shock');hc(-.4,1.1,.6);rH=.8;
  if(t<W('n',5))cam_(Hx+3,6.4,mix(17,20,seg(S('n'),W('n',5))),Hx+3,6.8,48);else cam_(Hx-.2,7,26,Hx-.2,6.4);
  if(t>=big){flash('#fff6d0',.45-(t-big)*1.1);tag(0,'HERS',P0(lily,0,11.6,0),'#ff7ac8');tag(1,'MINE',P0(hero,0,11.2,0),'#8cc4ff')}}
 else if(t<S('o')){const u=W('l2',5),k=sm(seg(S('l2'),S('o')));sh(lily,Hx+2.4,4,-.7,t<u?'worry':'smile');lily.pose(0,-.5,0,0,.1);cloud(cL,P0(lily,0,8.8,0),1.5,.6,t);rL=.8;
  sh(hero,Hx-2.8,4,.7,t<u?'worry':'shock');hc(0,1.2,.6);rH=.6;
  if(t<W('l2',3))cam_(Hx+2,6.4,mix(19,15,k*2),Hx+2,6,46);else if(t<u)cam_(Hx-.2,6.8,24,Hx-.2,5.8);else{lily.aL.rotation.set(-1.7,0,.25);umb.visible=true;umb.position.copy(hand(lily,-1,3.9,1.2));umb.rotation.z=-.12;cL.visible=false;cloud(cL,P0(lily,0,10.6,0),1.3,.6,t);cam_(Hx+1.4,6.6,20,Hx+1.4,5.8,48);tag(0,'YOUR UMBRELLA',P0(lily,.6,9.4,1),'#ffd21c')}}
 else if(t<S('p')){const l=W('o',3),c=sm(seg(S('o'),l));sh(hero,Hx-2.8+1.4*c,4,1.0,'yell');sh(lily,Hx+2.4-1.0*sm(seg(l,l+.6)),4,-1.0,t<l?'shock':'smile');
  hc(0,1.1,.4);rH=.5;cloud(cL,P0(lily,0,9,0),1.2,.4,t);rL=.5;if(t>=l){hero.set('smile');lily.head.rotation.z=-.15}
  cam_(Hx,6.6,mix(22,19,seg(S('o'),S('p'))),Hx,5.8);if(t<l)bubble('I LIKE YOU!',P0(hero,0,9.6,1),t-S('o'),-5,-20);else bubble('I LIKED YOU FIRST',P0(lily,-.6,9.8,1),t-l,4,-30)}
 else if(t<S('q')){const k=sm(seg(S('p'),W('p',2)+.6));sh(hero,Hx-1.4,4,.55,'smile');sh(lily,Hx+1.4,4,-.55,'smile');hero.pose(0,-.9,0,0,.1);lily.pose(-.9,0,0,0,.1);
  if(k<1){hc(k*2,1-k,.1);cloud(cL,P0(lily,0,9+k*2,0),1-k,.1,t)}
  cam_(Hx,6.4,mix(21,18,seg(S('p'),S('q'))),Hx,5.4,48)}
 else{const m=W('q',4),k=sm(seg(S('q'),m));sh(hero,Hx-4.4,4,.6,'shock');sh(lily,Hx-1.8,4,-.2,'shock');hero.pose(0,-.9,0,0,.1);lily.pose(-.9,0,0,0,.1);
  sh(mia,Hx+mix(12,3.6,k),4,-.7,'worry');if(k<1)step(mia,t*9,.5);
  cloud(cM,P0(mia,0,9,0),mix(.3,1.3,sm(seg(W('q',2),W('q',6)))),.5,t);rM=1;
  if(t<W('q',8))cam_(Hx+mix(-2,0,k),6.8,27,Hx+mix(-2,0,k),5.8);else cam_(Hx+3.4,6.4,17,Hx+3.4,6.2,48);
  tag(0,'MIA',P0(mia,0,7.3,1),'#ff7ac8');if(t>=W('q',8)){$('end').style.display='block'}}
 if(t>=S('c')&&t<S('m')&&t0<BACKCUT){const v=hudVal(t);hud('STORM IN',Math.ceil(v)+'s',v/60,v>20?'#2bff7a':'#ff2a3c')}
 rain(cH,t,rH,rHf);rain(cL,t,rL,0,cL.scale.x<.6?3.2:2);rain(cM,t,rM);
 for(const e of HE){const u=(t-e.t0)/e.dur;if(u<0||u>1)continue;for(let k=0;k<e.n;k++){const m=hearts[e.b+k],ph=hash(k,e.b),uu=cl(u-ph*.35);if(uu<=0)continue;m.visible=true;m.position.set(e.x+(hash(k,7)-.5)*e.spread*2+Math.sin(uu*6+k)*.4,e.y+uu*7+hash(k,3)*2,e.z+(hash(k,5)-.5)*2);const s=(.7+hash(k,9)*.7)*Math.sin(Math.min(1,uu*3)*Math.PI/2)*(1-cl((uu-.75)/.25));m.scale.setScalar(Math.max(.01,s))}}
 {const LS=IDS.map(i=>L[i].start),li=LS.filter(x=>x<=t).length,u=t-LS[Math.max(li-1,0)],k=Math.max(0,Math.floor(u/1.2+1e-6)+li*2);
  const M=[[1,0,0],[.62,0,-.3],[.8,.5,0],[.55,-.45,-.8],[.7,.05,1.1],[.9,-.6,.3]][k%6];
  const d=cp.clone().sub(target);let len=Math.max(d.length()*M[0],13);const ang=Math.atan2(d.x,d.z)+M[1];const hz=Math.hypot(d.x,d.z)||1;const ratio=len/d.length();
  const hd=hz*ratio;cp=V(target.x+Math.sin(ang)*hd,cp.y*Math.max(ratio,.8)+M[2],target.z+Math.cos(ang)*hd);fov=fov*(M[0]<.7?.92:1)}
 look(cp,target,fov);cam.updateMatrixWorld();hearts.forEach(m=>{if(m.visible)m.quaternion.copy(cam.quaternion)});Qd.splice(0).forEach(f=>f());
 caption(t0>=BACKCUT?-1:t0);
 if(shake){cam.position.x+=Math.sin(t*97)*shake*.55;cam.position.y+=Math.sin(t*83+1)*shake*.55;cam.rotation.z+=Math.sin(t*61)*shake*.025}
 const sun=town.userData.sun;sun.target.position.set(cam.position.x,0,target.z);sun.position.copy(sun.target.position).add(V(40,50,30));
 composer.render()}
addHearts(W('o',3),Hx,6,5,16,3,3);addHearts(S('p')+.6,Hx,5,5,22,3.5,3);
window.dbg=()=>1;window.ready=true;
