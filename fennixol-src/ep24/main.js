const T=window.TIMING,L=Object.fromEntries(T.lines.map(l=>[l.id,l]));
const S=i=>L[i].start,W=(i,k)=>L[i].words[k].s;
seed=21;
const big=(a,k=1.22)=>{a.head.scale.setScalar(k);a.head.position.y=4.72+(k-1)*.55;return a};
const hero=big(avatar({id:'hero',shirt:0x0a3cff,stripe:0xffb400,hair:0x3a2214}));
const mayor=big(avatar({id:'mayor',shirt:0x0fae4e,stripe:0xffc81c,hair:0xe8e8f0}));const mCrown=crown3();mCrown.position.set(0,1.05,-.05);mayor.head.add(mCrown);
const teacher=big(avatar({shirt:0x9a18f0,pants:0x20232e,hair:0xe6e6f0,skin:0xe8b078,fit:'cardi',style:['back',{wisp:1}],fem:1,old:1,pearls:1,ears:1,eye:1}));
const man=big(avatar({shirt:0xff5a14,pants:0x3a5f98,skin:0xf0c090,hair:0xd8a030,fit:'hoodie',style:['messy'],eye:1,freck:1,shoe:0xf4f4f8}));
const gran=big(avatar({shirt:0xff4fb0,pants:0x7a35d8,skin:0xffd7ae,hair:0xf0f0f8,fit:'cardi',style:['back',{wisp:1}],fem:1,old:1,skirt:1,flower:1,pearls:1,glasses:0x5a1a6a,eye:2,shoe:0x7a35d8}));

const waiter=big(avatar({shirt:0xffffff,pants:0x15151c,skin:0xf0c090,hair:0x2a1a12,fit:'waiter',style:['crop'],eye:0}));
const cops=[0,1].map(i=>{const c=big(avatar({shirt:0x16309a,pants:0x101a4a,skin:i?0xf0c090:0x8a5330,hair:i?0x4a2a14:0x17110f,fit:'cop',style:['crop',{cap:1}],stubble:i,eye:i?4:3}));copHat(c.head);return c});
const NP=[['hoodie',0x17b58a,0x333a55,0xf0c090,0x17110f,['messy'],0],['jacket',0x2a5ab8,0x20232e,0xd99a5b,0x4a2a14,['long',{bangs:1}],1],['tee',0x1f9ab0,0x3a5f98,0x8a5330,0x17110f,['curls'],0],['knit',0xe8461c,0x333a55,0xffd7ae,0xb8501c,['messy'],0],['cardi',0x2a8cf0,0x6b3b2a,0xf0c090,0xe0b050,['back',{pony:1,wisp:1}],1],['plaid',0xd82a2a,0x3a5f98,0xd99a5b,0x2a1a12,['crop'],0],['hoodie',0xe83b9c,0x20232e,0x8a5330,0x241610,['long',{part:.02,flip:1}],1],['tee',0xf2f2f2,0x6b3b2a,0xffd7ae,0xd8a030,['sweep'],0],['knit',0x7a35d8,0x3a5f98,0xd99a5b,0x17110f,['curls'],1],['jacket',0x2f7a4a,0x333a55,0xf0c090,0x7a3a1a,['long',{bot:-.75}],1]];
const npcs=NP.map(([fit,shirt,pants,skin,hair,style,fem],i)=>big(avatar({fit,shirt,pants,skin,hair,style,fem,freck:i==3,stubble:i==5,print:i==2?1:0,ears:fem,glasses:i==7?0x20232e:0,watch:i%3==0})));
const ALL=[hero,mayor,teacher,man,gran,waiter,...cops,...npcs];ALL.forEach(c=>{town.add(c.g);c.g.visible=false});
// ---------- Schilder
const mkBan=lines=>{const ban=group(town);
 const t=canvasTex(1024,1024,x=>{x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.font=(lines.length>1?250:300)+'px LG';const Y=i=>540+(i-(lines.length-1)/2)*250;
  if(NIGHT){const g=x.createRadialGradient(512,512,60,512,512,500);g.addColorStop(0,'#3a0a5a');g.addColorStop(1,'#12062a');x.fillStyle=g}else x.fillStyle='#fff';x.beginPath();x.arc(512,512,500,0,7);x.fill();
  lines.forEach((s,i)=>{if(NIGHT){x.shadowColor='#ffb000';x.shadowBlur=60;x.lineWidth=26;x.strokeStyle='#ff9a00';x.strokeText(s,512,Y(i));x.shadowBlur=0;x.fillStyle='#fff6c0'}else{x.lineWidth=50;x.strokeStyle='#16121e';x.strokeText(s,512,Y(i));x.fillStyle='#ffc400'}x.fillText(s,512,Y(i))})});
 const d=new THREE.Mesh(new THREE.CircleGeometry(4,64),new THREE.MeshBasicMaterial({map:t,transparent:true}));ban.add(d);const bk=new THREE.Mesh(new THREE.CylinderGeometry(4,4,.2,48),M(0xd8d8e0));bk.rotation.x=Math.PI/2;bk.position.z=-.16;ban.add(bk);
 const mk=()=>NIGHT?new THREE.MeshStandardMaterial({color:0xf00018,emissive:0xff0010,emissiveIntensity:.5,roughness:.3}):new THREE.MeshPhysicalMaterial({color:0xf00a18,roughness:.25,clearcoat:.8});const red=mk();
 const r=new THREE.Mesh(new THREE.TorusGeometry(4.05,.52,20,80),red);r.castShadow=true;ban.add(r);
 const b=new THREE.Mesh(new RoundedBoxGeometry(8,.78,.5,4,.2),red);b.castShadow=true;ban.add(b);
 ban.userData={red,bar:b,set(u){b.visible=u>0;const k=cl(u/.13);b.scale.setScalar(mix(2.6,1,k*k));b.rotation.z=-.72+(1-k)*.9;b.position.set(0,0,.35+(1-k)*5)}};return ban};
const ban=mkBan(['LATE']),ban2=mkBan(['EARLY']);
// ---------- Requisiten (LATE): Leitobjekt = riesiger Wecker
const mkCap=(h,c)=>{const n=group(h,0,1.0,-.05);cyl(.05,.66,1.25,c,0,.55,0,n,18);ell(.2,.2,.2,0xffffff,0,1.2,0,n);n.rotation.z=.3;n.visible=false;return n};const ncap=mkCap(mayor.head,0xff3d7a),ncap2=mkCap(teacher.head,0x3d8aff);
const mkClock=(R=1,par=town)=>{const g=group(par),k=group(g);k.scale.setScalar(R);
 cyl(1,1,.8,0xff2436,0,0,0,k,40).rotation.x=Math.PI/2;
 const ft=canvasTex(512,512,x=>{x.fillStyle='#fffdf2';x.beginPath();x.arc(256,256,256,0,7);x.fill();x.fillStyle='#111';x.textAlign='center';x.textBaseline='middle';x.font='96px LG';for(const[n,a]of[['12',0],['3',3],['6',6],['9',9]]){const an=a/12*6.283;x.fillText(n,256+Math.sin(an)*185,256-Math.cos(an)*185+6)}for(let i=0;i<12;i++){const an=i/12*6.283;x.fillRect(256+Math.sin(an)*228-5,256-Math.cos(an)*228-5,10,10)}});
 const f=new THREE.Mesh(new THREE.CircleGeometry(.84,48),new THREE.MeshBasicMaterial({map:ft}));f.position.z=.42;k.add(f);
 const hh=group(k,0,0,.47),mh=group(k,0,0,.5);box(.14,.5,.05,0x111111,.03,0,.25,0,hh);box(.09,.74,.04,0x111111,.03,0,.37,0,mh);ell(.09,.09,.06,0xff2436,0,0,.52,k);
 const bl=[-1,1].map(s=>{const b=group(k,s*.56,.92,0);ell(.36,.24,.22,0xffd400,0,0,0,b);b.rotation.z=-s*.55;return b});
 for(const s of[-1,1])cyl(.1,.14,.42,0x222233,s*.55,-.98,0,k,10).rotation.z=s*.35;
 g.userData={hh,mh,bl,k,set(h,m){hh.rotation.z=-(h%12+m/60)/12*6.283;mh.rotation.z=-m/60*6.283},ring(t,a=1){k.rotation.z=Math.sin(t*64)*.07*a;bl[0].position.y=.92+Math.abs(Math.sin(t*64))*.13*a;bl[1].position.y=.92+Math.abs(Math.cos(t*64))*.13*a}};return g};
const clk=mkClock(1);const clkHero=mkClock(1,hero.aR);clkHero.position.set(0,-2.6,1.2);clkHero.scale.setScalar(.85);clkHero.rotation.x=1.7;const clkMay=mkClock(1,mayor.aR);clkMay.position.set(0,-1.6,1.0);clkMay.scale.setScalar(.6);clkMay.rotation.x=2.7;
const clks=Array.from({length:12},(_,i)=>mkClock(1));
const polCar=car(0xffffff);box(4.06,.7,3,0x16309a,.1,0,1.5,0,polCar);town.add(polCar);const sir=[ell(.6,.4,.5,BAS(0xff1a1a),-.8,3.5,-.3,polCar),ell(.6,.4,.5,BAS(0x1a5aff),.8,3.5,-.3,polCar)];
const bus=car(0xffc400);town.add(bus);
const bed=group(town);box(7,.8,9.6,0x8a5a30,.2,0,.5,0,bed);box(6.6,.7,9.2,0xf6f6fa,.25,0,1.1,0,bed);box(7.4,4.2,.6,0x8a5a30,.3,0,2.5,-4.9,bed);box(2.8,.6,1.8,0xffffff,.28,0,1.7,-3.2,bed);const blanket=box(6.7,.32,3.4,0x3a6bd8,.14,0,2.2,1.5,bed);box(6.72,.1,.5,0xffd400,.02,0,2.38,-.05,bed);
const table=group(town);cyl(2.3,2.3,.25,0x8a5a30,0,3.2,0,table,28);cyl(.4,.55,3.1,0x5a3a20,0,1.55,0,table);
const plate=group(town);cyl(1.2,1.2,.1,0xffffff,0,0,0,plate,24);ell(1,.78,1,0xd4d9e6,0,.38,0,plate);ell(.16,.16,.16,0xd4d9e6,0,1.15,0,plate);
const beard=group(man.head,0,-.25,.56);cyl(.8,.08,1,0xf4f4f8,0,-.5,0,beard,20);beard.visible=false;
const phone=box(.95,1.75,.16,0x111118,.12,0,-2.3,.35,hero.aR);{const t=canvasTex(128,256,x=>{x.fillStyle='#ff1430';x.fillRect(0,0,128,256);x.fillStyle='#fff';x.font='48px LG';x.textAlign='center';x.save();x.translate(64,128);x.rotate(Math.PI);x.fillText('LIVE',0,16);x.restore()});for(const s of[-1,1]){const q=new THREE.Mesh(new THREE.PlaneGeometry(.82,1.6),new THREE.MeshBasicMaterial({map:t}));q.position.z=s*.09;if(s<0)q.rotation.y=Math.PI;phone.add(q)}}

const puffs=group(town);for(let i=0;i<22;i++)ell(1,1,1,new THREE.MeshStandardMaterial({color:0xf4f6fc,roughness:1}),0,0,0,puffs).castShadow=false;
const conf=Array.from({length:110},(_,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(.5,.3),new THREE.MeshBasicMaterial({color:[0xff2f6a,0x20c8ff,0xffd400,0x3cff7a,0xb060ff,0xffffff][i%6],side:THREE.DoubleSide}));town.add(m);return m});
const pl=[0,1,2].map(()=>new THREE.PointLight(0xffffff,0,40,1.4));pl.forEach(l=>town.add(l));
const cam=new THREE.PerspectiveCamera(48,1080/1920,.1,900);
const FXR=makeFX(town,cam,ALL.map(c=>c.g));
mirror(22,190,0,.06,-20,town,NIGHT?.1:.04);mirror(110,60,CX,.1,8,town,.14);mirror(120,60,HLX,.06,14,town,.1);mirror(80,56,DNX,.08,8,town,.16);mirror(110,60,SX,.06,14,town,.1);
// ---------- Overlay
const $=id=>document.getElementById(id);
const back=k=>{k=cl(k);const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
const Qd=[];
function bub(txt,x,y,u,rot=-5,fs=120){if(u<0)return;const b=$('bub');b.style.display='block';b.textContent=txt;b.style.fontSize=fs+'px';b.style.left=x+'px';b.style.top=y+'px';b.style.transform=`translate(-50%,-50%) rotate(${rot+Math.sin(u*9)*1.2}deg) scale(${back(u/.18)})`}
const RED=/^(late|illegal|busted|early|mayor|asleep|banned|clocks|five|nine|eight|time|live|ringing|oversleeps|hide|noon)$/i;
const words=[];for(const l of T.lines)for(const w of l.words)words.push({s:w.w.replace(/[.,:!?"“”—]+/g,''),a:w.s,b:w.e});
function caption(t){const el=$('cap');let w=null;const ln=T.lines.filter(l=>l.start-.02<=t).pop();for(let i=0;i<words.length;i++){const q=words[i],n=words[i+1];if(ln&&q.a>=ln.start-.03&&t>=q.a-.02&&t<Math.min(n?n.a:99,q.b+.3))w=q}
 if(!w){el.textContent='';return}el.textContent=w.s.toUpperCase();const u=t-w.a;el.style.transform=`scale(${u<.09?.7+u/.09*.42:1.12-cl((u-.09)/.07)*.12})`;el.style.color=RED.test(w.s)?'#ff2a3c':'#ffe100'}
const lx=$('lines').getContext('2d');
const burst=(u,cx,cy,r=620)=>{if(u<0||u>.34)return;const k=u/.34;lx.save();lx.translate(cx,cy);lx.globalAlpha=1-k*k;for(let i=0;i<18;i++){const a=i/18*6.283+.1,r0=r*(.35+k*.5),r1=r*(.62+k*.6+hash(i,2)*.3);lx.fillStyle=i%2?'#ffe100':'#fff';lx.beginPath();lx.moveTo(Math.cos(a-.035)*r0,Math.sin(a-.035)*r0);lx.lineTo(Math.cos(a)*r1,Math.sin(a)*r1);lx.lineTo(Math.cos(a+.035)*r0,Math.sin(a+.035)*r0);lx.fill()}lx.restore()};
const flash=(u,c='#fff',d=.22)=>{if(u>=0&&u<d){$('flash').style.background=c;$('flash').style.opacity=.75*(1-u/d)}};
// ---------- Helfer
const face2=(c,k)=>{c.face.material=facesFor('hero')[k]};
const sh=(c,x,y,z,ry,f)=>{c.g.visible=true;c.g.position.set(x,y,z);c.g.rotation.y=ry;c.set(f)};
const walk=(c,p,a=.8)=>{c.pose(Math.sin(p)*a,-Math.sin(p)*a,-Math.sin(p)*a,Math.sin(p)*a,.1);c.body.position.y=Math.abs(Math.sin(p))*.35};
const jump=(c,t,ph=0,h=1.1)=>{const j=Math.abs(Math.sin(t*6+ph));c.body.position.y=j*h;const w=Math.sin(t*12+ph)*.25;c.pose(-2.7+w,-2.7-w,j*.4,-j*.4,.35)};
const breathe=(c,t,ph=0)=>{c.body.position.y+=Math.sin(t*5+ph)*.06;c.head.rotation.z+=Math.sin(t*3+ph)*.04};
const confetti=(u,cx,cz,sp=9)=>{conf.forEach((m,i)=>{if(u<0){m.visible=false;return}const q=u-hash(i,1)*.5;m.visible=q>0;const a=hash(i,2)*6.28,v=sp*(.3+hash(i,3)*.8);m.position.set(cx+Math.cos(a)*v*Math.min(q,1.4)*.9,3+(15+hash(i,4)*9)*q-11*q*q,cz+Math.sin(a)*v*Math.min(q,1.4)*.5);if(m.position.y<.2)m.position.y=.2;m.rotation.set(q*9+i,q*7,i)})};
let shake=0,fo=16;const C=(px,py,pz,tx,ty,tz,f,t)=>{const s=shake,a=t*47;cam.position.set(px+Math.sin(a*1.7)*s,py+Math.cos(a*2.3)*s,pz);cam.fov=f;cam.updateProjectionMatrix();cam.lookAt(tx+Math.sin(a*1.3)*s,ty+Math.cos(a)*s,tz)};
const hit=(u,a=.35,d=.35)=>u>=0&&u<d?a*Math.pow(1-u/d,2):0;
const smoke=(u,x,y,z)=>{puffs.visible=u>0;puffs.children.forEach((p,i)=>{const life=((u*.55+i/22)%1),on=u*.55>i/22*0+0&&u>.0;const h=u<1.8*life?0:life;const r=(.25+life*1.0)*cl(u*3);p.visible=on;p.scale.set(r,r*.9,r);p.position.set(x+(hash(i,3)-.5)*(1+life*3.4),y+life*6.2*cl(u*1.6),z+(hash(i,5)-.5)*2)})};
const props=[ban,ban2,polCar,bus,puffs,clk,bed,table,plate,...clks,...conf];
const placeClocks=(x0,z0,t,k0=0)=>{const P=[[-2.4,-5,5.6,1],[0,-5,5.6,1],[2.4,-5,5.6,1],[-4.6,-1,1.3,1.25],[4.6,-1,1.3,1.25],[-4.6,3.6,1.3,1.25],[4.6,3.6,1.3,1.25],[-5.6,-4.2,1.2,1.15],[5.6,-4.2,1.2,1.15],[-2.5,6.2,1.15,1.1],[2.5,6.2,1.15,1.1],[0,7.8,1.05,1]];clks.forEach((c,i)=>{const q=k0+i*.07;c.visible=q>0;if(q<=0)return;const [dx,dz,y,sc]=P[i];c.position.set(x0+dx,y,z0+dz);c.scale.setScalar(sc*back(q/.2));c.userData.set(5+i%3,i*7%60);c.userData.ring(t+i*.013,1.3)})};
window.renderFrame=t=>{
 $('bub').style.display='none';$('flash').style.opacity=0;lx.clearRect(0,0,1080,1920);
 ALL.forEach(c=>{c.rest();c.g.visible=false;c.g.scale.setScalar(1);c.g.rotation.set(0,0,0);c.body.position.y=0;c.body.rotation.set(0,0,0)});props.forEach(p=>p.visible=false);
 phone.visible=clkHero.visible=clkMay.visible=beard.visible=ncap.visible=ncap2.visible=false;ncap.rotation.x=0;mCrown.visible=true;pl.forEach(l=>l.intensity=0);for(const p of PUD)if(p)p.visible=false;shake=0;fo=16;
 const cur=T.lines.filter(l=>S(l.id)-.08<=t).pop().id,u=t-S(cur),I=(k)=>t-W(cur,k);let ax=0,az=30;
 const siren=()=>{const f=Math.floor(t*7)%2;sir[0].scale.setScalar(f?1.1:.35);sir[1].scale.setScalar(f?.35:1.1);if(NIGHT){pl[0].color.set(0xff2030);pl[1].color.set(0x2060ff);pl[0].intensity=f?170:30;pl[1].intensity=f?30:170}};
 const glow=(x,y,z,c=0xff3060,i=22)=>{if(NIGHT){pl[2].color.set(c);pl[2].position.set(x,y,z);pl[2].intensity=i}};
 if(cur==='hook'){const Z=30,b=I(6);fxWater(town,0,-4.5,Z+5,2.2);
  sh(hero,0,0,Z,-.1,b>0?'shock':'smile');walk(hero,t*9,.75);hero.pose(Math.sin(t*9)*.75,-1.7,-Math.sin(t*9)*.75,Math.sin(t*9)*.75,.1);if(b>0){hero.pose(-2.5,-2.5,-.2,.2,.7);hero.body.position.y=.5*Math.max(0,1-b*4)}hero.head.rotation.x=b>0?-.12:0;
  clkHero.visible=true;clkHero.userData.set(8,1);clkHero.userData.ring(t,1);
  ban.visible=true;const k=cl(t/.28);ban.position.set(0,11.9+(1-back(k))*3,Z-1.5);ban.rotation.y=-.1+Math.sin(t*2.4)*.13;ban.scale.setScalar(.95*(1+hit(I(4),.16,.25)+hit(b,.12,.25)));ban.userData.set(b+.06);
  sh(npcs[0],-6.6,0,Z-13+t*1.5,.3,b>0?'worry':'smile');walk(npcs[0],t*8);sh(npcs[1],6.8,0,Z-17+t*1.5,-.3,b>0?'shock':'smile');walk(npcs[1],t*8+1);sh(npcs[2],-3.6,0,Z-30,.2,'worry');walk(npcs[2],t*7);
  shake=hit(b,.5,.4)+hit(t,.25,.25);const z=mix(16,13.4,sm(t/2.4))-hit(b,1.6,.3);C(1.4-t*.25,3.8,Z+z,0,7.3,Z,60,t);flash(b,'#ff2030',.2);burst(b,540,560,560)}
 else if(cur==='a'){const Z=30,so=I(1),ar=I(4);
  clk.visible=true;clk.position.set(0,11.4,Z-2);clk.scale.setScalar(2.3);clk.userData.set(8,ar>=-.12?1:0);if(ar>=-.12)clk.userData.ring(t,1.5);
  if(ar<-.12){const x=mix(-3.8,0,sm(u/1.5));sh(man,x,0,Z,1.3,'worry');walk(man,t*14,.95);
   bus.visible=true;bus.position.set(mix(3,42,Math.pow(cl(u/2.4),2)),0,Z-3);bus.rotation.set(0,Math.PI/2,0);
   if(so>-.15){for(const s of[0,1]){const q=sm((so+.15)/.8);sh(cops[s],mix(s?15:-15,s?3.4:-3.6,q),0,Z+.3,s?-1.2:1.2,'angry');walk(cops[s],t*17,1)}polCar.visible=true;polCar.position.set(mix(-22,-6,sm((so+.15)/.7)),0,Z-10);polCar.rotation.y=.9;siren()}
   C(-.6,4.2,Z+mix(16,14.2,sm(u/2)),0,5.6,Z,56,t)}
  else{const q=ar+.12;sh(man,0,2.0+Math.sin(t*9)*.15,Z,.05,'shock');man.pose(-2.5+Math.sin(t*20)*.15,-2.5+Math.cos(t*20)*.15,Math.sin(t*16)*.95,-Math.sin(t*16)*.95,.75);man.head.rotation.z=Math.sin(t*11)*.12;
   sh(cops[0],-2.9,0,Z+.2,.5,'angry');cops[0].pose(0,-2.0,Math.sin(t*9)*.3,-Math.sin(t*9)*.3,.1);sh(cops[1],2.9,0,Z+.2,-.5,'angry');cops[1].pose(-2.0,0,-Math.sin(t*9)*.3,Math.sin(t*9)*.3,.1);polCar.visible=true;polCar.position.set(-6.4,0,Z-10);polCar.rotation.y=.55;siren();
   sh(npcs[4],7,0,Z-8,-.5,'shock');npcs[4].pose(-2.5,-2.5,0,0,.25);shake=hit(q,.45,.35);flash(q,'#fff',.2);burst(q,540,980,460);C(-1.2,3.4,Z+16.4-hit(q,2,.3),0,5.7,Z,56,t)}}
 else if(cur==='b'){ax=CX;az=9;const z=9,e5=I(4),f5=I(8),X=CX+2.1;
  clk.visible=true;clk.position.set(CX-1.2,11.2,z-3.4);clk.scale.setScalar(2.0);clk.userData.set(e5<0?8:mix(8,5,sm(e5/.9)),0);if(f5>=0)clk.userData.ring(t,1.5);
  sh(teacher,CX+4.6,0,z+1,-.35,f5>=0?'shock':'ah');ncap2.visible=true;teacher.pose(f5>=0?-2.3:-.3,f5>=0?-2.3:-.3,0,0,.1);teacher.head.rotation.x=f5>=0?0:.35+Math.sin(t*2.3)*.06;breathe(teacher,t);
  [-6.6,-3.3,0,3.3].forEach((x,i)=>{const c=npcs[i+5];sh(c,CX+x,0,3.6,-x*.03,f5>=0?'shock':(e5>=0?'ah':'smile'));if(f5>=0){c.pose(-2.5,-2.5,0,0,.3);c.body.position.y=Math.abs(Math.sin((f5)*9+i))*.5*Math.exp(-f5*2)}else{c.pose(-.2,-.2,0,0,.1);c.head.rotation.x=e5>=0?.55+Math.sin(t*2.2+i)*.07:0;c.g.rotation.z=e5>=0?Math.sin(t*2+i)*.05:0}});
  if(f5>=0){shake=hit(f5,.6,.4);flash(f5,'#ffd060',.18);burst(f5,540,760,520);bub('5 A.M.!',640,430,f5,-6,150)}else if(e5>=.3)bub('ZZZ...',790,560,e5-.3,7,110);
  C(CX-.6,4.6,z+mix(19.4,17.6,sm(u/3)),CX-.4,6.0,z,56,t)}
 else if(cur==='c'){ax=DNX;az=8;const z=8,E=L[cur].end,p=cl(I(2)/(E-W(cur,2)-.12));
  table.visible=true;table.position.set(DNX,0,z-3.2);
  clk.visible=true;clk.position.set(DNX,10.3,z-2.6);clk.scale.setScalar(1.5);clk.userData.set(9+3*sm(p),0);if(p>=1)clk.userData.ring(t,1.4);
  sh(man,DNX,0,z+.4,0,p>=1?'happy':(p>.35?'worry':'smile'));man.pose(-1.2,-1.2,0,0,.2);breathe(man,t);
  beard.visible=p>.02;beard.scale.set(1,mix(.15,7.2,sm(p)),1);
  const wx=mix(DNX+10,DNX+2.6,sm((p-.82)/.18));sh(waiter,wx,0,z+1.2,-1.0,'smile');walk(waiter,t*12,.7);waiter.g.visible=p>.8;if(p>=1){waiter.pose(-.6,-.6,0,0,.1);waiter.body.position.y=0}
  plate.visible=p>.8;  if(p>=1)plate.position.set(DNX+2.0,3.4,z-3.2);else plate.position.set(wx-.6,4.9,z+1.2);
  if(p>=1){shake=hit(p-1+.0001,0,.1)}
  C(DNX,5.2,z+mix(13.6,12.2,sm(u/3)),DNX,5.9,z,54,t)}
 else if(cur==='d'){const Z=-28,tm=I(9);az=Z;const on=tm>=0;
  clk.visible=true;clk.position.set(0,3.2,Z-9);clk.scale.setScalar(3.1);clk.userData.set(on?8:4,0);if(on)clk.userData.ring(t,1.8);
  [[0,-3.6,7],[1,3.6,4.4],[2,-3.6,1.8],[3,3.6,-.8]].forEach(([i,x,dz])=>{const c=npcs[i];
   if(!on){sh(c,x+2.9,.55,Z+dz,Math.PI/2,'ah');c.body.rotation.x=-1.52;c.pose(0,0,0,0,0)}else{sh(c,x,0,Z+dz,i%2?-.2:.2,'shock');jump(c,tm,i*.7,.9);c.pose(-2.7,-2.7,.3,-.3,.3)}});
  if(!on&&I(1)>=0)bub('ZZZ...',300+((Math.floor(t*2.2))%2)*60,520,I(1)%.5+.05,-6,110);
  if(on){shake=hit(tm,.7,.4);flash(tm,'#ffd060',.18);burst(tm,540,1000,700);bub('8:00!',540,430,tm,-5,150)}
  C(-1.2,6.4,Z+mix(24,21,sm(u/3.6)),0,3.2,Z,54,t)}
 else if(cur==='e'){const n=I(6);if(n<-.12){const Z=30;fxWater(town,0,3.6,Z+4.5,2);sh(hero,0,0,Z,-.12,'worry');hero.pose(.1,-2.35+Math.sin(t*14)*.12,0,0,.08);hero.head.rotation.z=.16+Math.sin(t*3)*.05;ban.visible=true;ban.position.set(0,11.7,Z-3);ban.scale.setScalar(.95+hit(I(4),.14,.25));ban.rotation.y=Math.sin(t*2)*.15;ban.userData.set(9);glow(0,8.6,Z+4);sh(npcs[1],-6.8,0,Z-14,.3,'worry');sh(npcs[2],7,0,Z-13,-.3,'worry');breathe(npcs[1],t);breathe(npcs[2],t,2);if(I(1)>=0)bub('WHO?!',830,840,I(1),7,130);C(1-u*.5,4.2,Z+14.6-u*1.1,0,7.0,Z,60,t)}
  else{ax=HLX;az=12;const z=13,v=n+.12;sh(hero,HLX-1.8+v*.5,0,z+5.5-v*.9,-.25,'worry');walk(hero,t*5,.35);
   clk.visible=true;clk.position.set(HLX+1,13.4,z-6);clk.scale.setScalar(2.8);clk.userData.set(8,0);clk.userData.ring(t,.9);
   bub('SHHH...',270,800,v-.4,-6,100);if(I(7)>=0)bub('TICK TOCK',760,560,I(7),6,110);glow(HLX,7,z+6,0xffd890,14);C(HLX-1.2+v*.3,4.8,z+19.5,HLX+.6,7.4,z-4,58,t);fo=22;flash(v,'#2a0a5a',.25)}}
 else if(cur==='f'){ax=HLX;az=8;const z=8,cf=I(3);
  bed.visible=true;bed.position.set(HLX,0,z);sh(mayor,HLX,1.55+Math.sin(t*3)*.05,z+2.0,0,'ah');mayor.body.rotation.x=-1.52;mayor.pose(.05,.05,0,0,0);ncap.visible=true;ncap.rotation.x=1.15;mCrown.visible=false;
  placeClocks(HLX,z,t,cf+.0);
  sh(hero,HLX-4.4,0,z+7.4,.6,'shock');hero.pose(-.3,-.5,0,0,.1);breathe(hero,t);
  if(cf<0)bub('ZZZ...',700,560,I(2)+.3,5,130);else{shake=hit(cf,.5,.4)}glow(HLX,9,z+6,0xffc070,14);flash(cf,'#fff',.16);
  C(HLX+.2,10.6,z+mix(12.5,9.5,sm(u/4)),HLX,1.8,z-.6,60,t);fo=14}

 else if(cur==='j'){ax=HLX;az=8;const z=8,bn=I(4),bb=I(6),hd=I(9);
  bed.visible=true;bed.position.set(HLX,0,z);sh(mayor,HLX,1.55+Math.sin(t*3)*.05,z+2.0,0,hd>=0?'smug':'ah');mayor.body.rotation.x=-1.52;mayor.pose(.05,.05,0,0,0);ncap.visible=true;ncap.rotation.x=1.15;mCrown.visible=false;
  placeClocks(HLX,z,t,9);sh(hero,HLX-4.4,0,z+7.4,.6,'worry');hero.pose(-.3,-.5,0,0,.1);breathe(hero,t);
  if(bn>=0){ban.visible=true;ban.position.set(HLX+.2,9.6,z-1);ban.scale.setScalar(.5*back(bn/.2)+hit(bb,.1,.25));ban.rotation.y=Math.sin(t*2)*.1;ban.userData.set(bb+.06);shake=hit(bb,.5,.35);flash(bb,'#ff2030',.18);burst(bb,540,640,420)}
  else if(I(1)>=0)bub('ZZZ...',700,560,I(1)%1.2+.05,5,130);
  if(hd>=0)bub('SHHH!',300,560,hd,-6,120);
  glow(HLX,9,z+6,0xffc070,14);C(HLX+.2,9.6,z+mix(11.5,8.8,sm(u/4)),HLX,2.0,z-.6,58,t);fo=13}
 else if(cur==='g'){const cut=I(4);phone.visible=true;ax=SX;az=8;const z=13;
  if(cut<-.1){sh(hero,SX,0,z,.12,I(2)>-.05?'yell':'angry');const q=back(cl((I(1)+.1)/.3));hero.pose(.1,mix(-.3,-2.35,q),0,0,.2);breathe(hero,t);glow(SX+2,8,z+4,0xff4060,40);if(I(2)>=0){bub('● LIVE',360,470,I(2),-6,140);$('bub').style.background='#ff1430';$('bub').style.color='#fff'}shake=hit(I(2),.35,.3);C(SX+.6,5.0,z+12.6-u*1.2,SX+.5,6.4,z,52,t);fo=12}
  else{sh(hero,SX-1.9,0,z,.35,'yell');hero.pose(.2,-2.7+Math.sin(t*16)*.1,0,0,.22);[[-9,2],[-5.6,.5],[5.4,1.5],[9.2,2.5],[1.9,0],[-1.6,-.5]].forEach(([x,q],i)=>{const c=npcs[i];sh(c,SX+x,0,q,Math.PI-.05*x,'shock');jump(c,t,i*1.3,.7)});C(SX+1.2,3.4,z+mix(16.5,14.2,sm((cut+.1)/1.2)),SX-.1,7.7,0,58,t);fo=27;glow(SX,10,-4,0xffc080,30);flash(cut+.1,'#fff',.18)}}
 else if(cur==='h'){ax=HLX;az=9;const z=8,lt=I(2),aw=lt>=0;
  bed.visible=true;bed.position.set(HLX,0,z);ncap.visible=true;mCrown.visible=false;placeClocks(HLX,z,t,9);
  if(!aw){sh(mayor,HLX,1.55+Math.sin(t*3)*.05,z+2.0,0,'ah');mayor.body.rotation.x=-1.52;mayor.pose(.05,.05,0,0,0);ncap.rotation.x=1.15}else{sh(mayor,HLX,1.0,z+.6,0,'shock');mayor.body.rotation.x=-.12;mayor.pose(-2.7,-2.7,-1.45,-1.45,.3);mayor.body.position.y=hit(lt,.8,.3)}
  [[teacher,-5.2,1.6,.7],[man,5.2,1.6,-.7],[npcs[1],-5.8,6.0,.5],[npcs[3],5.8,6.0,-.5],[npcs[4],-6.6,-2.4,.6],[npcs[7],6.6,-2.4,-.6],[npcs[5],-2.8,-6.8,.2],[npcs[8],2.8,-6.8,-.2]].forEach(([c,x,q,r],i)=>{sh(c,HLX+x,0,z+q,r,aw?'shock':'yell');if(aw)c.pose(-2.6,-2.6,0,0,.3);else{const w=Math.abs(Math.sin(t*9.6));c.pose(-2.4-w*.4,i%2?-2.4-w*.4:-.2,0,0,.15);c.body.position.y=w*.5}});
  if(I(0)>=0&&!aw)bub(['EVERY','BODY!','SHOUTED'][Math.min(2,Math.floor(I(0)*2.4))],540,500,(I(0)*2.4)%1*.4,-4,140);
  if(aw){bub("YOU'RE LATE!",540,470,lt,-4,112);shake=hit(lt,.6,.4);flash(lt,'#fff',.2);burst(lt,540,980,560)}
  glow(HLX,9,z+6,0xffc070,12);C(HLX+.4,11.5,z+mix(16,14,sm(u/2.5)),HLX,1.6,z-.6,64,t)}
 else if(cur==='i'){const Z=30,e=I(0);confetti(u+.2,0,Z-1,12);
  sh(mayor,0,2.0+Math.sin(t*9)*.15,Z,.05,'shock');ncap.visible=true;mCrown.visible=false;mayor.pose(-2.5+Math.sin(t*20)*.15,-2.5+Math.cos(t*20)*.15,Math.sin(t*16)*.95,-Math.sin(t*16)*.95,.75);mayor.head.rotation.z=Math.sin(t*11)*.12;
  sh(cops[0],-2.9,0,Z+.2,.5,'smile');cops[0].pose(0,-2.0,Math.sin(t*9)*.3,-Math.sin(t*9)*.3,.1);sh(cops[1],2.9,0,Z+.2,-.5,'smile');cops[1].pose(-2.0,0,-Math.sin(t*9)*.3,Math.sin(t*9)*.3,.1);
  sh(man,-6.2,0,Z-2,.4,'happy');jump(man,t,1);sh(hero,6.2,0,Z-1,-.4,'happy');jump(hero,t,2);sh(npcs[3],-3.4,0,Z-8,.2,'smile');jump(npcs[3],t,3);sh(npcs[6],3.6,0,Z-9,-.2,'smile');jump(npcs[6],t,4);
  polCar.visible=true;polCar.position.set(7,0,Z-13);polCar.rotation.y=-.5;siren();pl[0].position.set(-7,6,Z+4);pl[1].position.set(7,6,Z+4);pl[0].intensity*=.4;pl[1].intensity*=.4;
  clk.visible=true;clk.position.set(0,12.2,Z-3);clk.scale.setScalar(2.2);clk.userData.set(8,0);clk.userData.ring(t,1.2);
  if(e>=0){bub('BUSTED!',540,470,e,-5,150);shake=hit(e,.5,.35);flash(e,'#fff',.2);burst(e,540,980,560)}C(-1+u*.5,3.8,Z+15.6-u*.9,0,5.6,Z,54,t)}
 else{const Z=30,b=I(6);ban2.visible=true;const k0=cl((u+.05)/.25);ban2.position.set(0,12.4+(1-back(k0))*6,Z-1.5);ban2.rotation.y=.08+Math.sin(t*2.5)*.12;ban2.scale.setScalar(.95+hit(I(1),.12,.25)+hit(b,.14,.25));ban2.userData.set(b+.06);
  sh(mayor,-2.7,0,Z,.25,'smug');mayor.pose(-.2,-2.7+Math.sin(t*10)*.1,0,0,.2);mayor.head.rotation.z=Math.sin(t*4)*.08;clkMay.visible=true;clkMay.userData.set(8,0);clkMay.userData.ring(t,1);
  sh(hero,2.7,0,Z+.4,-.3,'shock');hero.pose(-1.0,-1.0,0,0,-.05);if(b>0)hero.body.position.y=hit(b,.7,.3);breathe(hero,t);
  sh(npcs[1],-7,0,Z-12,.3,'shock');sh(npcs[2],7,0,Z-13,-.3,'worry');breathe(npcs[1],t);if(b>0){sh(cops[0],5.6,0,Z-3.2,-.6,'angry');cops[0].pose(-1.5,-1.5,0,0,.1)}glow(0,8.6,Z+4);shake=hit(b,.6,.4);flash(b,'#ff2030',.2);burst(b,540,560,560);C(-.8,3.8,Z+mix(16,14.4,sm(u/2.6))-hit(b,1.4,.3),0,7.6,Z,58,t)}
 if(cur!=='g'||!$('bub').textContent.includes('LIVE')){$('bub').style.background='#fff';$('bub').style.color='#111'}
 caption(t);const d=town.userData.sun;d.position.set(ax+(NIGHT?-22:24),NIGHT?40:46,az+(NIGHT?46:42));d.target.position.set(ax,0,az);d.target.updateMatrixWorld();
 if(FXR.u&&FXR.u.focus)FXR.u.focus.value=fo;FXR.render(t)};
window.renderFrame(NIGHT?S('e')+1:1);window.ready=1;

// Aufstellung zum Pruefen: Liste [Figur, Gesicht, x, Drehung, z, Pose]
window.LU={hero,mayor,teacher,man,gran,waiter,cop0:cops[0],cop1:cops[1],...Object.fromEntries(npcs.map((c,i)=>['n'+i,c]))};
window.lineup=(L,c,X=0,Z=30)=>{ALL.forEach(c=>{c.rest();c.g.visible=false;c.g.scale.setScalar(1);c.g.rotation.set(0,0,0);c.body.position.y=0});props.forEach(p=>p.visible=false);phone.visible=false;pl.forEach(l=>l.intensity=0);['bub','flash'].forEach(i=>$(i).style.display='none');$('cap').textContent='';lx.clearRect(0,0,1080,1920);shake=0;
 for(const[n,f,x,r,z=0,P=[-.1,-.1,0,0,.08],y=0]of L){const q=LU[n];sh(q,X+x,y,Z+z,r,f);q.pose(...P)}
 C(X+c[0],c[1],Z+c[2],X+c[3],c[4],Z+(c[6]||0),c[5],0);const d=town.userData.sun;d.position.set(X+(NIGHT?-22:24),NIGHT?40:46,Z+(NIGHT?46:42));d.target.position.set(X,0,Z);d.target.updateMatrixWorld();if(FXR.u&&FXR.u.focus)FXR.u.focus.value=c[2];FXR.render(1)};
