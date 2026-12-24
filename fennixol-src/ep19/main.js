// ---------- camera & overlays ----------
const cam=new THREE.PerspectiveCamera(48,1080/1920,.1,900);
const FXR=makeFX(town,cam,[...ALL.map(c=>c.g),gary,policeCar]);
mirror(50,110,0,.16,-60,town,.16);mirror(110,70,PX,.12,6,town,.08);mirror(80,50,CX,.12,8,town,.1);mirror(70,50,DNX,.12,6,town,.2);mirror(90,60,HLX,.12,6,town,.08);mirror(26,120,CRX,.12,-40,town,.22);mirror(56,46,VX,.12,6,town,.25);mirror(100,70,SX,.12,8,town,.08);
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
const RED=/^(dollar|dollars|one|zero|busted|million|millions|vault|proof|mayor|free|double|silence|forty|police|word|words|costs|pipe)$/i;
const words=[];for(const l of T.lines)for(const w of l.words)words.push({s:w.w.replace(/[.,:!?]+$/,'').replace(/\.\.\.$/,''),a:w.s,b:w.e});
function caption(t){const el=$('cap');let w=null;for(let i=0;i<words.length;i++){const q=words[i],n=words[i+1];if(t>=q.a-.02&&t<Math.min(n?n.a:99,q.b+.28))w=q}
 if(!w){el.textContent='';return}el.textContent=w.s.toUpperCase();const u=t-w.a;el.style.transform=`scale(${u<.09?.7+u/.09*.42:1.12-cl((u-.09)/.07)*.12})`;el.style.color=RED.test(w.s)?'#ff2a3c':'#ffe81f';el.style.fontSize=(w.s.length>9?104:128)+'px'}
// ---------- timeline ----------
const IDS=['hook','a','b','c','d','e','f','g','h','i','j','k','l'];
const W=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)].s;
const S=id=>L[id].start, E=id=>L[id].end;
const BACKCUT=T.total-.8;
const P0=(c,dx,dy,dz)=>c.g.position.clone().add(V(dx,dy,dz));
const step=(c,w,amp=.75)=>{c.pose(Math.sin(w)*amp,-Math.sin(w)*amp,-Math.sin(w)*amp*.9,Math.sin(w)*amp*.9,.08);c.body.position.y=Math.abs(Math.sin(w))*.35};
const sit=(c)=>{c.pose(c.aL.rotation.x,c.aR.rotation.x,-1.5,-1.5,.1);c.body.position.y=-.3};
const money=(t0,t1,cx,cz,spread,n=NB)=>{for(let i=0;i<n;i++){const m=bills[i];const ph=hash(i,1)*1.6,u=(tNow-t0-ph)/2.6;if(u<0||u>1||tNow>t1){m.visible=false;continue}m.visible=true;m.position.set(cx+(hash(i,2)-.5)*spread*2+Math.sin(u*8+i)*.8,26-u*25.5,cz+(hash(i,3)-.5)*14);m.rotation.set(u*9+i,u*5,u*7);}};
let tNow=0;
window.renderFrame=function(t0){
 const t=t0>=BACKCUT?.05+(t0-BACKCUT):t0;tNow=t;
 for(const i of['hud','bub','tg0','tg1','tg2','tg3','tg4','tg5','hook'])$(i).style.display='none';lx.clearRect(0,0,1080,1920);flash('#fff',0);
 const seg=(a,b)=>cl((t-a)/(b-a));let shake=0,yaw=.45,minD=18;
 for(const c of ALL){c.rest();c.g.rotation.set(0,0,0);c.g.visible=false;c.body.position.y=0;c.g.scale.setScalar(1);c.body.scale.setScalar(1)}
 cup.visible=false;gary.visible=false;gary.scale.setScalar(.72);mCrown.visible=true;bills.forEach(b=>b.visible=false);pipeBills.forEach(b=>b.visible=false);
 let cp=V(0,7,60),target=V(0,5.2,36),fov=50;
 const sh=(c,x,z,ry,face,y=0)=>{c.g.visible=true;c.g.position.set(x,y,z);c.g.rotation.y=ry;c.set(face)};
 const cam_=(x,y,d,tx,ty,f=50,z=4)=>{cp=V(x,y,z+d);target=V(tx,ty,z);fov=f};
 const cur=IDS.filter(i=>S(i)<=t).pop()||'hook';const u=t-S(cur),dur=E(cur)+.25-S(cur),k=cl(u/dur);
 const GR='#6dff6d',RDc='#ff4a4a',GD='#ffd84a',WH='#ffffff';
 policeCar.visible=cur==='a';siren[0].visible=siren[1].visible=true;const sf=Math.floor(t*5)%2;siren[0].scale.setScalar(sf?1.6:.4);siren[1].scale.setScalar(sf?.4:1.6);
 // phone man counter: reaches zero at "Zero"
 const z0=W('a',6),PHC=t<S('a')?Math.max(2,9-Math.floor(t*2.2)):(t<z0?Math.max(1,Math.ceil(2*(1-(t-S('a'))/(z0-S('a'))))):0);
 // ===== hook: street =====
 if(cur==='hook'){const Z=36;yaw=.3;minD=18;
  sh(hero,1.6,Z,-.2,'smile');hero.pose(0,-.3,0,0,.1);
  sh(phoneMan,-3.2,Z+1,.5,'yell');phoneMan.pose(-.2,-2.5,0,0,.1);phoneMan.head.rotation.y=Math.sin(t*14)*.15;
  sh(npcs[0],5,Z+2,-.4,'shock');step(npcs[0],t*8,.45);sh(npcs[1],-.5,Z-5,.2,'worry');npcs[1].pose(0,-2.5,0,0,.4);
  sh(npcs[2],-7,Z-7,.7,'smile');step(npcs[2],t*7,.4);
  cam_(.5,7,mix(29,26,sm(seg(0,3.6))),0,5.6,50,Z);
  tag(0,'$100',P0(hero,0,8.6,0),GR);tag(1,'$'+PHC,P0(phoneMan,0,8.6,0),PHC<4?RDc:GR);tag(2,'$24',P0(npcs[0],0,8.6,0),GR);
  if(t<3.6){$('hook').style.display='block';$('hook').style.transform=`rotate(-3deg) scale(${t<.14?1.15-t:1.01})`}}
 // ===== a: arrest =====
 else if(cur==='a'){const Z=-72;yaw=.3;minD=20;
  const cc=sm(seg(z0-.5,z0+.9)),arrest=t>=W('a',8)-.1,lead=sm(seg(W('a',8)+.3,E('a')+.2));
  const px=arrest?mix(-1.5,6.5,lead):-1.5;
  sh(phoneMan,px,Z,arrest?1.3*lead+.1:.1,arrest?'worry':'yell');phoneMan.pose(arrest?.6:-.2,arrest?.6:-2.5,0,0,.1);if(arrest)step(phoneMan,t*7,.35);
  sh(cops[0],mix(20,arrest?px+3.2:2,cc),Z+.6,-1.2*(1-cc)+(arrest?-.8:-.3),'angry');sh(cops[1],mix(26,arrest?px-3.4:-5,cc),Z-.4,1.2*(1-cc)+.5,'angry');
  if(cc<1){step(cops[0],t*11,.8);step(cops[1],t*11+1,.8)}else if(arrest){step(cops[0],t*7,.4);step(cops[1],t*7,.4);cops[0].pose(-1,-.3,0,0,.2);cops[1].pose(-.3,-1,0,0,.2)}else{cops[0].pose(-1.2,0,0,0,.2);cops[1].pose(0,-1.2,0,0,.2)}
  sh(hero,3.5,Z-9,-.3,'shock');hero.pose(0,-.4,0,0,.1);
  cam_(px+2.5,7,mix(24,22,k),px+1.5,5.8,50,Z);
  if(t<z0+.3)tag(0,'$'+PHC,P0(phoneMan,0,8.6,0),PHC<2?RDc:GR);
  if(t>=z0&&t<W('a',8))tag(1,'$0 = ARREST',P0(phoneMan,0,10.4,0),RDc);
  if(t>=W('a',8)&&t<W('a',8)+.5){flash('#fff',.7-(t-W('a',8))*1.4);shake=.1}if(t>=W('a',8)&&t<E('a')+.3)tag(2,'BUSTED',P0(cops[0],0,8.8,0),'#6aa8ff');
}
 // ===== b: plaza, town goes silent =====
 else if(cur==='b'){const x0=PX,Z=6;yaw=.5;
  const poses=[[-8.5,'worry'],[-4.5,'smile'],[4.5,'shock'],[8.5,'smile'],[0,'worry']];
  poses.forEach(([dx,f],i)=>{const c=npcs[i+2];sh(c,x0+dx,Z+(i===4?-5:(i%2)*-2.5-1),(dx<0?.35:-.35),f);const w=Math.sin(t*6+i*1.7);c.pose(-2.4+w*.5,-.3,0,0,.2);c.body.position.y=Math.abs(w)*.2});
  sh(hero,x0+.5,Z+2.5,-.15,'shock');hero.pose(-2.5+Math.sin(t*7)*.5,-.3,0,0,.2);
    cam_(x0,8,mix(33,30,k),x0,5.8,50,Z);
  tag(0,'$52',P0(npcs[2],0,8.6,0),GR);tag(1,'$7',P0(npcs[4],0,8.6,0),RDc);tag(2,'$31',P0(npcs[5],0,8.6,0),GR);tag(3,'$12',P0(npcs[6],0,8.6,0),GR);
  if(t>=W('b',6)&&t<W('b',9)+.3)bubble('SHHH...',P0(hero,2.2,9.6,0),t-W('b',6),-5,-20)}
 // ===== c: classroom charades =====
 else if(cur==='c'){const x0=CX;yaw=.4;
  sh(teacher,x0,-9,0,'shock');teacher.pose(-2.6+Math.sin(t*8)*.6,-2.6+Math.sin(t*8+1.8)*.6,Math.sin(t*8)*.4,-Math.sin(t*8)*.4,1.2);teacher.body.position.y=Math.abs(Math.sin(t*4))*.4;
  [-8.4,-2.8,2.8,8.4].forEach((dx,i)=>{const c=npcs[i];sh(c,x0+dx,3.7,Math.PI,'smile',0);const w=Math.sin(t*6+i*2);c.pose(-2.6+(i===1?w*.3:0),-.2+(i===2?-2.4+w*.4:0),0,0,.1);sit(c)});
  cam_(x0,9.5,mix(32,29,k),x0,6.2,52,-1);
  if(t>=W('c',5))tag(0,'ACTING!',P0(teacher,0,8.8,0),GD);
  if(t>=W('c',7)){tag(1,'56!  -$2',V(x0+2.8,9.6,3.7),RDc);npcs[2].set('yell')}}
 // ===== d: diner =====
 else if(cur==='d'){const x0=DNX;yaw=.5;
  sh(hero,x0-3.6,-1,.35,'worry');hero.pose(0,-2.7,0,0,.2);hero.head.rotation.y=.3;
  sh(npcs[0],x0+3.8,-1,-.4,'smile');npcs[0].pose(0,-2.4,0,0,.1);
  
  sh(npcs[3],x0-1,-10,0,'smile');const wv=t>=W('d',5);npcs[3].pose(wv?-1.2:0,wv?-1.2:-.3,0,0,.1);
  cam_(x0,8,mix(27,24,k),x0,6,50,-2);
  tag(0,'$100',P0(hero,0,8.6,0),GR);if(t>=W('d',5)&&t<W('d',9)+.4)tag(1,'-$1',P0(hero,0,10.6,0),RDc);
  if(t>=W('d',5)){cup.visible=true;cup.position.set(x0-1.4,4.9+Math.abs(Math.sin(t*3))*.1,-6)}}
 // ===== e: mayor yells =====
 else if(cur==='e'){const x0=HLX;yaw=.35;minD=20;
  sh(mayor,x0,-7.6,0,'yell',9.9);const w=Math.sin(t*9);mayor.pose(-2.5+w*.6,-2.5-w*.6,0,0,.8);mayor.head.rotation.x=-.1+w*.05;
  sh(hero,x0-5.5,8,.3,'shock');hero.head.rotation.x=-.5;hero.pose(0,-.3,0,0,.1);
  sh(npcs[0],x0+5,7,-.3,'worry');npcs[0].pose(-2.3,-.3,0,0,.2);sh(npcs[1],x0+9,11,-.5,'worry');npcs[1].pose(0,-2.4,0,0,.2);
  cp=V(x0+1.5,5.5,29);target=V(x0,8,-3);fov=52+k*2;
  tag(0,'$999,999',P0(mayor,0,8.8,0),GD);if(t<W('e',9))bubble('BLAH BLAH BLAH!!',P0(mayor,9,6,0),(t-S('e'))%1.3,-4,60);
  if(t>=W('e',7))tag(1,'NEVER DROPS',P0(mayor,0,10.9,0),RDc)}
 // ===== f: corridor =====
 else if(cur==='f'){const x0=CRX;yaw=.45;minD=13;
  const wk=sm(seg(S('f'),W('f',7)));const hz=mix(22,-12,wk);
  sh(hero,x0-.5,hz,Math.PI,'worry');if(wk<1)step(hero,t*7,.5);else hero.pose(-1.2,0,0,0,.2);
  cp=V(x0+4,9,hz+17);target=V(x0-.5,6,hz-14);fov=52;
  pipeBills.forEach((b,i)=>{b.visible=true;const z=-(((i*7+t*18)%118))+14;b.position.set(x0+(i%2?12:-12),7.1,z);b.rotation.y=0});
  if(t>=W('f',3)&&t<W('f',8))tag(0,'$ $ $ >>>',V(x0+11,9,hz-8),GR);
  if(t>=W('f',7)){tag(1,'MAYOR',V(x0,14,-102),GD)}}
 // ===== g: vault =====
 else if(cur==='g'){const x0=VX;yaw=.55;minD=16;
  sh(hero,x0+2,10,-.35,'shock');const ph=t>=W('g',7);hero.pose(0,ph?-1.5:-.3,0,0,.2);
  cam_(x0+1,7.5,mix(24,20,k),x0,6,52,4);
  if(t>=W('g',1)&&t<W('g',3))tag(0,'$ $ $',V(x0,11,-9),GD);if(t>=W('g',2)&&t<W('g',8))tag(1,'MILLIONS',V(x0-2,12,-5),GD);
  if(t>=W('g',8)-.05){const q=t-(W('g',8)-.05);flash('#fff',Math.max(0,.9-q*3));shake=q<.3?.08:0;if(q<1.6)tag(2,'PROOF!',P0(hero,0,9.6,0),WH)}}
 // ===== h: stage speech =====
 else if(cur==='h'){const x0=SX;yaw=.4;minD=20;
  sh(hero,x0,-5,0,'yell',3.5);hero.pose(0,-2.8,0,0,.2);hero.body.position.y=Math.abs(Math.sin(t*5))*.12;
  [-8,-4,0,4,8,-6,6,-2,2].forEach((dx,i)=>{const c=npcs[i%12];const r=i>=5?12:8.5;sh(c,x0+dx*.8,r+(i%3)*.6,Math.PI+.02*dx,'smile');c.pose(-.2,-.2,0,0,.1);if(t>W('h',3))c.set('shock')});
  cam_(x0,10.5,mix(25,23,k),x0,7.4,52,-1);
  const sp=seg(W('h',5),W('h',10));tag(0,'$'+Math.round(100-40*sp),P0(hero,0,8.8,0),sp>0?RDc:GR);if(t>=W('h',9))tag(1,'WORTH IT',P0(hero,0,11,0),WH)}
 // ===== i: chase =====
 else if(cur==='i'){yaw=.5;minD=16;
  const kk=sm(k),zm=mix(-26,-45,kk);const sp=t*10;
  sh(mayor,-1,zm,Math.PI,'shock');step(mayor,sp,.85);mayor.pose(-1.2+Math.sin(sp)*.6,-1.2-Math.sin(sp)*.6,Math.sin(sp)*.8,-Math.sin(sp)*.8,.5);
  sh(cops[0],-3.4,zm+9,Math.PI,'angry');step(cops[0],sp+1,.85);sh(cops[1],2.8,zm+10,Math.PI,'angry');step(cops[1],sp+2,.85);
  sh(hero,-.4,zm+16,Math.PI,'yell');step(hero,sp+.5,.85);
  [[5,18],[-6,20],[1,23]].forEach(([x,dz],i)=>{sh(npcs[i],x,zm+dz,Math.PI,'yell');step(npcs[i],sp+i,.8);npcs[i].pose(-2.6,-2.6,Math.sin(sp+i)*.8,-Math.sin(sp+i)*.8,.4)});
  gary.visible=true;gary.position.set(-1,0,zm+32);gary.rotation.y=Math.PI;gary.userData.legs.forEach((l,i)=>l.rotation.x=Math.sin(sp*.9+i*1.7)*.6);
  cp=V(1.5,7.2,-60);target=V(0,5.5,-30);fov=52;speedLines(.18,t);
  if(t>=W('i',7)&&t<E('i'))bubble('NO!',P0(mayor,1.8,9.6,0),t-W('i',7),5,0)}
 // ===== j: arrest + money =====
 else if(cur==='j'){const x0=PX,Z=6;yaw=.5;minD=20;
  sh(mayor,x0,Z,.1,'worry');mayor.pose(.7,.7,0,0,.1);mCrown.visible=false;
  sh(cops[0],x0-3.8,Z,.5,'smile');cops[0].pose(-.8,0,0,0,.2);sh(cops[1],x0+3.8,Z,-.5,'smile');cops[1].pose(0,-.8,0,0,.2);
  sh(hero,x0+6.5,Z+4,-.5,'yell');hero.pose(-2.7,-2.7,0,0,.5);hero.body.position.y=Math.abs(Math.sin(t*8))*.5;
  [-7,-10.5,10.5,-8.5,9,-4,4].forEach((dx,i)=>{const c=npcs[3+i];sh(c,x0+dx,Z+(i<2?4:i<5?-3:-6),dx<0?.4:-.4,'yell');const w=Math.abs(Math.sin(t*7+i));c.pose(-2.7,-2.7,0,0,.5);c.body.position.y=w*.9});
  cam_(x0,8,mix(32,28,k),x0,6,52,Z);
  money(S('j')+.2,E('j')+.8,x0,Z,11);if(t>=W('j',4))tag(0,'$ $ $',V(x0,14,Z),GR);
  if(t>=W('j',4))flash('#7dffa0',.12)}
 // ===== k: Mia catches =====
 else if(cur==='k'){const x0=PX,Z=6;yaw=.5;minD=13;
  sh(mia,x0+Math.sin(t*2.2)*1.2,Z,0,t<W('k',4)?'shock':'smile');const jp=Math.abs(Math.sin(t*5));mia.pose(-2.8,-2.8,0,0,.6);mia.body.position.y=jp*1.4;
  if(t>=W('k',5)){mia.pose(-1.1,-1.1,0,0,.2);mia.body.position.y=0}
  cam_(x0,6.8,mix(17,14.5,k),x0,5.8,48,Z);
  money(S('j')+.2,E('k')+.5,x0,Z,7);
  tag(0,'$1,000,000',P0(mia,0,9.2,0),GD);if(t>=W('k',6))bubble('. . .',P0(mia,2,9.6,0),t-W('k',6),-5,-10)}
 // ===== l: final decree =====
 else{const x0=HLX,Z=8;yaw=.4;minD=20;
  const fk=sm(seg(S('l')+.3,S('l')+1.1));
  sh(hero,x0-1.5,Z+2.5,.1,'yell',0);hero.pose(-2.8,0,0,0,.2);
  [-8,-5.5,-3.5,5.5,8,3.5].forEach((dx,i)=>{const c=npcs[i];sh(c,x0+dx,Z+(i<2||i==3||i==4?0:-4),dx<0?.35:-.35,'yell');const w=Math.abs(Math.sin(t*8+i));c.pose(-2.7,-2.6,0,0,.5);c.body.position.y=w*.7});
  sh(npcs[11],x0+2,Z+1,-.2,'worry');npcs[11].pose(0,0,0,0,.1);
  cam_(x0,8.5,mix(34,31,k),x0,6.2,52,Z);
  if(t>=S('l')+.2){const q=sm(seg(S('l')+.2,S('l')+.9));tag(2,'WORDS = FREE',V(x0-3,15.5,Z-4),'#5cff8a');tag(3,'SILENCE = $2',V(x0-3,13.2,Z-4),RDc);}
  if(t>=W('l',6)){tag(4,'-$2',P0(npcs[11],0,8.6,0),RDc);npcs[11].set('worry')}
  if(t>=W('l',7)){shake=.05}}
 // camera variation (min distances kept)
 {const LS=IDS.map(i=>L[i].start),li=LS.filter(x=>x<=t).length,uu=t-LS[Math.max(li-1,0)],kk=Math.max(0,Math.floor(uu/1.5+1e-6)+li*2);
  const M=[[1,0,0],[.9,0,-.3],[.95,.5,0],[.88,-.45,-.6],[.92,.05,.9],[.9,-.6,.3]][kk%6];
  const d=cp.clone().sub(target);let len=Math.max(d.length()*M[0],minD);const ang=Math.atan2(d.x,d.z)+M[1]*yaw/.45*.5;const hz=Math.hypot(d.x,d.z)||1;const ratio=len/d.length();
  const hd=hz*ratio;cp=V(target.x+Math.sin(ang)*hd,cp.y*Math.max(ratio,.8)+M[2],target.z+Math.cos(ang)*hd)}
 look(cp,target,fov);cam.updateMatrixWorld();Qd.splice(0).forEach(f=>f());
 caption(t0>=BACKCUT?-1:t0);
 if(shake){cam.position.x+=Math.sin(t*97)*shake*.55;cam.position.y+=Math.sin(t*83+1)*shake*.55;cam.rotation.z+=Math.sin(t*61)*shake*.025}
 const sun=town.userData.sun;sun.target.position.set(cam.position.x,0,target.z);sun.position.copy(sun.target.position).add(V(40,50,30));
 fxWater(town,0,PX+9,10,3);fxWater(town,1,PX-11,12,2.4);fxWater(town,2,5,-60,2.6);
 FXR.render(t)}
window.dbg=()=>1;window.ready=true;
