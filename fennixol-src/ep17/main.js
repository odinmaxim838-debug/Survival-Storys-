// ---------- camera & overlays ----------
const cam=new THREE.PerspectiveCamera(48,1080/1920,.1,900);
const FXR=makeFX(town,cam,[hero.g,mia.g,mayor.g,lily.g,gary]);
mirror(130,17,HX,.16,1.5,town,.22); mirror(88,30,HMX,.14,5,town,.14);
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
const RED=/^(fade|fading|faded|see-through|gone|lily|lily's|mia|gary|nothing|percent|hundred|like|floor|see|always|finally|crush|mayor|noticed|ignored|yes|no)$/i;
const words=[];for(const l of T.lines)for(const w of l.words)words.push({s:w.w.replace(/[.,:!?]+$/,'').replace(/\.\.\.$/,''),a:w.s,b:w.e});
function caption(t){const el=$('cap');let w=null;for(let i=0;i<words.length;i++){const q=words[i],n=words[i+1];if(t>=q.a-.02&&t<Math.min(n?n.a:99,q.b+.28))w=q}
 if(!w){el.textContent='';return}el.textContent=w.s.toUpperCase();const u=t-w.a;el.style.transform=`scale(${u<.09?.7+u/.09*.42:1.12-cl((u-.09)/.07)*.12})`;el.style.color=RED.test(w.s)?'#ff2a3c':'#ffe81f';el.style.fontSize=(w.s.length>9?104:128)+'px'}
// ---------- timeline ----------
const IDS=['hook','a','b','c','d','e','f','g','h','i','j','k','l','m','n','o'];
const W=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)].s;
const S=id=>L[id].start;
const BACKCUT=T.total-.8;
const hand=(c,side,up=3.6,fwd=1.3)=>{const a=c.g.rotation.y,x=side*1.5;return c.g.position.clone().add(V(x*Math.cos(a)+fwd*Math.sin(a),up+c.body.position.y,-x*Math.sin(a)+fwd*Math.cos(a)))};
const P0=(c,dx,dy,dz)=>c.g.position.clone().add(V(dx,dy,dz));
const step=(c,w,amp=.75)=>{c.pose(Math.sin(w)*amp,-Math.sin(w)*amp,-Math.sin(w)*amp*.9,Math.sin(w)*amp*.9,.08);c.body.position.y=Math.abs(Math.sin(w))*.35};
const itp=(K,t)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++){const[a,va]=K[i-1],[b,vb]=K[i];if(t<=b)return va+(vb-va)*cl((t-a)/(b-a))}return K[K.length-1][1]};
const OPH=[[0,.78],[S('a'),.72],[S('b'),.66],[S('c'),.6],[S('d'),.5],[S('e'),.4],[W('f',5),.36],[W('f',6)+.2,.3],[S('g'),.24],[W('g',7),.12],[S('h'),.1],[S('l'),.08],[W('m',3),.1],[W('m',6),1],[T.total,1]];
const OPL=[[0,1],[W('k',2),1],[W('k',3)+.5,.5],[S('l')+3.5,.28],[W('m',3),.32],[W('m',6),1],[T.total,1]];
const OPM=[[0,1],[W('o',1),1],[W('o',4)+.3,.22],[T.total,.22]];
const HK=[[0,60],[W('b',5),60],[S('e'),40],[S('g'),20],[S('h'),10],[S('m'),0]];
const Hx=HX;
window.renderFrame=function(t0){
 const t=t0>=BACKCUT?.05+(t0-BACKCUT):t0;
 for(const i of['hud','bub','end','tg0','tg1','hook'])$(i).style.display='none';lx.clearRect(0,0,1080,1920);flash('#fff',0);
 const seg=(a,b)=>cl((t-a)/(b-a));let shake=0;
 for(const c of[hero,mia,mayor,lily]){c.rest();c.g.rotation.set(0,0,0);c.g.visible=false;c.body.position.y=0;c.g.scale.setScalar(1);c.body.scale.setScalar(1)}
 gary.visible=false;gary.scale.setScalar(.72);mCrown.visible=true;hearts.forEach(h=>h.visible=false);
 let cp=V(Hx,7,26),target=V(Hx,5.2,3),fov=50;
 const sh=(c,x,z,ry,face)=>{c.g.visible=true;c.g.position.set(x,0,z);c.g.rotation.y=ry;c.set(face)};
 const cam_=(x,y,d,tx,ty,f=50,z=4)=>{cp=V(x,y,z+d);target=V(tx,ty,z);fov=f};
 const hx0=Hx-2;
 // ===== hook =====
 if(t<S('a')){const k=sm(seg(0,S('a')));
  sh(hero,hx0,4,.55,'worry');hero.pose(0,-.3,0,0,.1);
  sh(lily,Hx+mix(8.5,4.6,k),4.9,-1.5,'smile');step(lily,t*9,.45);
  cam_(Hx+2.2,6.4,mix(21,19,k),Hx+1,5.8,50);if(t>=W('hook',8))tag(1,'SEE-THROUGH',P0(hero,0,8.9,0),'#8cc4ff');
  if(t>=W('hook',0))tag(0,'LILY',P0(lily,0,8.4,0),'#ff7ac8');
  if(t<3.6){$('hook').style.display='block';$('hook').style.transform=`rotate(-3deg) scale(${t<.14?1.15-t:1.01})`}}
 else if(t<S('b')){const k=sm(seg(S('a'),W('a',8)));
  sh(hero,hx0,4,.2+k*-.9,t<W('a',3)?'shock':'worry');hero.pose(0,-.3,0,0,.1);hero.head.rotation.y=k*-.5;
  sh(lily,Hx+mix(4.6,-9,k),4.9,-1.5,'smile');step(lily,t*9,.45);
  cam_(Hx-1.5,6.2,mix(22,18,k),Hx-1.5,5.8,48);if(t>=W('a',4))tag(0,'LILY',P0(lily,0,8.4,0),'#ff7ac8');
  if(t>=W('a',6))bubble('HELLO?',P0(hero,1.8,8,1),t-W('a',6),5,0)}
 else if(t<S('c')){const k=sm(seg(S('b'),S('c')));
  sh(hero,hx0,4,.15,t<W('b',4)?'angry':'shock');hero.pose(-.4,-.4,0,0,.5);
  sh(lily,Hx+9,3.4,1.25,'smile');lily.pose(0,-.4,0,0,.1);
  cam_(Hx-2,6.6,mix(19,13.5,k),Hx-2,6,46);
  if(t>=W('b',2)&&t<W('b',4))bubble('GET NOTICED!',P0(hero,0,9,1),t-W('b',2),-4,0);
  if(t>=W('b',5)){flash('#ff2a3c',.3-(t-W('b',5))*.5);shake=.05}}
 else if(t<S('d')){const w=W('c',2),j=W('c',4),sc=W('c',6),no=W('c',7);
  sh(hero,hx0,4,.9,t<sc?'smile':(t<no?'yell':'worry'));
  if(t<j){hero.pose(0,-2.7+Math.sin(t*16)*.45,0,0,.2)}else if(t<sc){hero.pose(-2.6,-2.6,0,0,.3);hero.body.position.y=Math.abs(Math.sin((t-j)*7))*1.8}else if(t<no){hero.pose(-2.6,-2.6,0,0,.3);hero.head.rotation.x=-.3;shake=.12}else{hero.pose(0,0,0,0,.1);hero.head.rotation.x=.45}
  sh(lily,Hx+9,3.4,1.25,'smile');lily.pose(0,-.4,0,0,.1);
  cam_(Hx+2.4,6.8,mix(22,19,seg(S('c'),S('d'))),Hx+2.4,5.8,48);
  if(t>=sc&&t<no)bubble('HEEEEY!!',P0(hero,0,10,1),t-sc,-5,0);if(t>=no){bubble('...',P0(hero,1.2,8,1),t-no,3,0)}}
 else if(t<S('e')){const c1=W('d',4),k=sm(seg(S('d'),c1+.9));
  sh(hero,hx0,4,.4,t<c1?'worry':'shock');
  sh(mia,Hx+mix(16,-14,k),4,-1.4,'yell');step(mia,t*13,.8);
  cam_(Hx+mix(3,-3,k),6.6,24,Hx+mix(3,-3,k),5.6);if(t>=W('d',0)){bubble('SHOES SHOES SHOES!',P0(mia,0,8.4,0),t-W('d',0),-4,-10)}tag(0,'MIA',P0(mia,0,7.6,0),'#ff7ac8');if(t>=c1-.3&&t<c1+.5)shake=.1}
 else if(t<S('f')){const g=W('e',10),k=sm(seg(S('e'),g)),k2=sm(seg(g,S('f')));
  sh(hero,hx0,4,.5,t<g?'worry':'shock');
  sh(mayor,t<g?Hx+mix(13,hx0+2.2,k):Hx+mix(hx0+2.2-Hx,-9,k2),4,t<g?-1.4:-1.6,t<g?'smile':'worry');if(t<g)step(mayor,t*10,.6);else mayor.pose(-1.5,-1.5,0,0,.05);
  if(t<g)mayor.pose(-1.5,-1.5,-.4*Math.sin(t*10),.4*Math.sin(t*10),.05);
  cam_(Hx-1,6.8,mix(24,17,k),Hx-1,6,48);tag(0,'MAYOR',P0(mayor,0,8.2,0),'#ffd21c');if(t>=g)bubble('HUH?!',P0(mayor,0,10.4,1),t-g,5,0);if(t>=W('e',0)&&t<W('e',1)+.5)flash('#ff2a3c',.25)}
 else if(t<S('g')){const th=W('f',6),k=sm(seg(S('f'),W('f',5)+.7));
  sh(hero,hx0,4,.5,'shock');hero.pose(-.4,-.4,0,0,.9);
  gary.visible=true;gary.position.set(Hx+mix(-26,24,k),0,4.4);gary.rotation.y=Math.PI/2;gary.userData.legs.forEach((l,j)=>l.rotation.x=Math.sin(t*14+j*Math.PI)*.55);gary.userData.trunk.rotation.x=-.5;
  shake=.2*(1-Math.abs(k-.5)*2>0?1:0)*(k>.4&&k<.6?1:.3);speedLines(.45,t);
  cam_(Hx-1,7.4,mix(30,24,k),Hx,6);tag(0,'GARY',gary.position.clone().add(V(0,9.2,0)),'#ffffff');if(t>=th)bubble('30%',P0(hero,1,9.2,1),t-th,-5,-10)}
 else if(t<S('h')){const k=sm(seg(S('g'),S('h')));
  sh(hero,hx0,4,.15,'worry');hero.pose(-1.5,-1.5,0,0,.1);hero.head.rotation.x=.2;
  cam_(hx0,mix(5.8,6.2,k),mix(17,11.5,k),hx0,6.4,46);if(t>=W('g',4)){tag(0,'THE WALL',V(hx0+2.2,7.6,-6),'#ffffff')}}
 else if(t<S('i')){const k=sm(seg(S('h'),S('i')));
  sh(hero,hx0,4,.7,'yell');hero.pose(0,-2.6,0,0,.4);hero.head.rotation.x=-.25;
  sh(lily,Hx+7,3.6,1.3,'smile');lily.pose(0,-.4,0,0,.1);
  cam_(Hx+1.4,6.6,mix(21,15,k),Hx+1.4,6.2,48);bubble('I LIKE YOU!',P0(hero,0,9.8,1),t-S('h'),-5,-10);flash('#1238d8',.12)}
 else if(t<S('j')){const tu=sm(seg(S('i'),S('i')+.7)),wk=sm(seg(S('i')+.5,W('i',5)));
  sh(hero,hx0,4,.8,'shock');hero.pose(0,0,0,0,.1);
  sh(lily,Hx+7-wk*5.1,3.8,mix(1.3,-1.0,tu),'smile');if(wk>0&&wk<1)step(lily,t*8,.35);lily.pose(0,-.5,0,0,.1);
  cam_(Hx+3.4,6.4,mix(19,14,tu),Hx+3.4,6.2,46);if(t>=W('i',2))tag(0,'SHE SEES ME?',P0(lily,-.8,9.4,0),'#8cc4ff');
  if(t>=S('i')+.3&&t<S('i')+.45)flash('#fff',.4)}
 else if(t<S('k')){const k=sm(seg(S('j'),S('k')));
  sh(hero,hx0,4,.9,'shock');hero.head.rotation.x=0;hero.pose(0,0,0,0,.1);
  sh(lily,Hx+1.9,3.8,-1.0,'smile');lily.pose(0,-.5,0,0,.1);
  cam_(Hx+.1,6.4,mix(21,15.5,k),Hx+.1,6.2,46);if(t>=W('j',4))bubble('WHY?',P0(hero,-.4,9.4,1),t-W('j',4),-5,-10)}
 else if(t<S('l')){const lk=W('k',3),k=sm(seg(S('k'),S('l')));
  sh(hero,hx0,4,.9,'shock');hero.pose(0,0,0,0,.1);
  sh(lily,Hx+1.9,3.8,-.9,t<lk?'worry':'worry');lily.pose(t<lk?0:-1.55,-.4,0,0,.1);
  cam_(Hx+1.4,6.2,mix(19,12.5,k),Hx+1.6,5.8,44);if(t>=lk-.2)tag(0,'HER TOO',P0(lily,-.2,9.4,0),'#ff7ac8')}
 else if(t<S('m')){const k=sm(seg(S('l'),S('m')));
  sh(hero,hx0,4,.8,t<W('l',8)?'worry':'shock');hero.head.rotation.x=t<W('l',8)?.6:0;hero.pose(0,0,0,0,.1);
  sh(lily,Hx+1.9,3.8,-.9,'worry');lily.pose(0,-.4,0,0,.1);
  if(t>=W('l',5)&&t<W('l',9))tag(0,'THE FLOOR',P0(hero,1.8,1,1),'#ffd21c');
  if(t>=W('l',0)&&t<W('l',1)+.4)tag(1,'SEE-THROUGH',P0(lily,-.2,9.4,0),'#8cc4ff');
  cam_(Hx+.2,5.8,mix(22,16,k),Hx+.2,5.6,46);flash('#c8b890',.1)}
 else if(t<S('n')){const tk=W('m',3),k=sm(seg(S('m'),tk)),b=W('m',6);
  sh(hero,mix(hx0,Hx-.6,k),4,.55,'smile');sh(lily,mix(Hx+1.9,Hx+.9,k),4,-.55,'smile');hero.pose(0,-.9,0,0,.1);lily.pose(-.9,0,0,0,.1);
  cam_(Hx+.2,6.2,mix(19,15.5,seg(S('m'),S('n'))),Hx+.2,5.8,46);if(t>=b&&t<b+.5){flash('#fff',.8-(t-b)*1.6);shake=.1}}
 else if(t<S('o')){const k=sm(seg(S('n'),S('o')));
  sh(hero,Hx-.6,4,.55,'smile');sh(lily,Hx+.9,4,-.55,'smile');hero.pose(0,-.9,0,0,.1);lily.pose(-.9,0,0,0,.1);lily.head.rotation.z=-.15;
  cam_(Hx+.2,6.2,mix(16,12.5,k),Hx+.2,6,44)}
 else{const m=W('o',3),k=sm(seg(S('o'),m));
  sh(hero,Hx-3.2,4,.55,'smile');sh(lily,Hx-1.4,4,.1,'smile');hero.pose(0,-.9,0,0,.1);lily.pose(-.9,0,0,0,.1);
  sh(mia,Hx+mix(13,3.8,sm(seg(S('o'),W('o',2)))),4,-.8,t<W('o',2)?'yell':'worry');if(t<W('o',2))step(mia,t*10,.6);else mia.pose(-.6,-.6,0,0,.1);
  if(t<W('o',6))cam_(Hx+mix(0,2,k),6.8,mix(26,24,k),Hx+mix(0,2,k),5.8);else cam_(Hx+1.2,6.6,19,Hx+1.2,5.8,48);
  tag(0,'MIA',P0(mia,0,7.3,1),'#ff7ac8');if(t>=W('o',10)){$('end').style.display='block'}}
 // ghost opacity
 gH.set(itp(OPH,t));gL.set(itp(OPL,t));gM.set(itp(OPM,t));
 if(t>=W('a',0)&&t<S('n')){const v=itp(HK,t),p=Math.round(itp(OPH,t)*100);hud('VISIBLE '+p+'%',(t<W('b',5)?'GONE IN ?':'GONE IN '+Math.ceil(v)+'s'),itp(OPH,t),itp(OPH,t)>.5?'#2bff7a':(itp(OPH,t)>.2?'#ffd21c':'#ff2a3c'))}
 if(t>=S('n')&&t<S('o')){hud('VISIBLE 100%','BOTH',1,'#2bff7a')}
 for(const e of HE){const u=(t-e.t0)/e.dur;if(u<0||u>1)continue;for(let k=0;k<e.n;k++){const m=hearts[e.b+k],ph=hash(k,e.b),uu=cl(u-ph*.35);if(uu<=0)continue;m.visible=true;m.position.set(e.x+(hash(k,7)-.5)*e.spread*2+Math.sin(uu*6+k)*.4,e.y+uu*7+hash(k,3)*2,e.z+(hash(k,5)-.5)*2);const s=(.7+hash(k,9)*.7)*Math.sin(Math.min(1,uu*3)*Math.PI/2)*(1-cl((uu-.75)/.25));m.scale.setScalar(Math.max(.01,s))}}
 {const LS=IDS.map(i=>L[i].start),li=LS.filter(x=>x<=t).length,u=t-LS[Math.max(li-1,0)],k=Math.max(0,Math.floor(u/1.2+1e-6)+li*2);
  const M=[[1,0,0],[.62,0,-.3],[.8,.5,0],[.55,-.45,-.8],[.7,.05,1.1],[.9,-.6,.3]][k%6];
  const d=cp.clone().sub(target);let len=Math.max(d.length()*M[0],13);const ang=Math.atan2(d.x,d.z)+M[1];const hz=Math.hypot(d.x,d.z)||1;const ratio=len/d.length();
  const hd=hz*ratio;cp=V(target.x+Math.sin(ang)*hd,cp.y*Math.max(ratio,.8)+M[2],target.z+Math.cos(ang)*hd);fov=fov*(M[0]<.7?.92:1)}
 look(cp,target,fov);cam.updateMatrixWorld();hearts.forEach(m=>{if(m.visible)m.quaternion.copy(cam.quaternion)});Qd.splice(0).forEach(f=>f());
 caption(t0>=BACKCUT?-1:t0);
 if(shake){cam.position.x+=Math.sin(t*97)*shake*.55;cam.position.y+=Math.sin(t*83+1)*shake*.55;cam.rotation.z+=Math.sin(t*61)*shake*.025}
 const sun=town.userData.sun;sun.target.position.set(cam.position.x,0,target.z);sun.position.copy(sun.target.position).add(V(40,50,30));
 fxWater(town,0,Hx+4,6.5,2.6);fxWater(town,1,Hx-9,7.5,2.1);
 FXR.render(t)}
addHearts(W('m',5),Hx,6,5,22,3.2,3);addHearts(S('n')+.4,Hx,5,5,24,3.5,3.5);
window.dbg=()=>1;window.ready=true;
