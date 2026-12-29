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
const ban=mkBan(['SORRY']),ban2=mkBan(['THANK','YOU']);
// ---------- Requisiten
const polCar=car(0xffffff);box(4.06,.7,3,0x16309a,.1,0,1.5,0,polCar);town.add(polCar);const sir=[ell(.6,.4,.5,BAS(0xff1a1a),-.8,3.5,-.3,polCar),ell(.6,.4,.5,BAS(0x1a5aff),.8,3.5,-.3,polCar)];
const carA=car(0xff2030),carB=car(0x00b8e8);town.add(carA,carB);
const puffs=group(town);for(let i=0;i<22;i++)ell(1,1,1,new THREE.MeshStandardMaterial({color:0xf4f6fc,roughness:1}),0,0,0,puffs).castShadow=false;
const cone=group(town);cyl(.42,.08,1.4,0xe8a850,0,0,0,cone,14);ell(.62,.6,.62,0xff7ac8,0,1,0,cone);ell(.5,.5,.5,0xfff2d0,0,1.7,0,cone);
const paint=0x00d060;const drips=(p,c,R,top,seedk)=>{for(let i=0;i<12;i++){const a=i/12*6.28,fr=Math.sin(a)>.2,ln=fr?.2+hash(i,3+seedk)*.32:.5+hash(i,3+seedk)*1.1;cap(.2,ln,c,Math.cos(a)*R,top-ln*.4,Math.sin(a)*R,p)}};
const bucket=group(town);cyl(1.18,.86,1.55,0xc8d0dc,0,.35,0,bucket,28);torus(1.16,.08,0x8a94a8,0,-.4,0,bucket).rotation.x=Math.PI/2;cyl(1.09,.98,.6,0x00d060,0,.35,0,bucket,28);torus(1.05,.12,0x00d060,0,-.42,0,bucket).rotation.x=Math.PI/2;const bDrip=group(bucket);drips(bDrip,paint,1.0,-.45,0);
const tSplat=group(teacher.body,0,3.3,.56);for(let i=0;i<14;i++)ell(.16+hash(i,7)*.3,.14+hash(i,8)*.2,.1,paint,(hash(i,9)-.5)*2,(hash(i,10)-.5)*2,0,tSplat);
const pool=group(town);for(let i=0;i<8;i++)ell(1+hash(i,1)*1.4,.08,.8+hash(i,2),paint,(hash(i,3)-.5)*5,.1,(hash(i,4)-.5)*4,pool);
const blobs=Array.from({length:26},(_,i)=>ell(.2+hash(i,1)*.22,.2+hash(i,1)*.22,.2,paint,0,0,0,town));
const soup=0xff8a1a,bowl=group(town);{const h=new THREE.Mesh(new THREE.SphereGeometry(1.35,30,16,0,6.3,0,Math.PI*.5),new THREE.MeshPhysicalMaterial({color:0xf01c3c,roughness:.25,clearcoat:.7,side:THREE.DoubleSide}));h.castShadow=true;bowl.add(h);torus(1.35,.12,0xffffff,0,0,0,bowl).rotation.x=Math.PI/2;cyl(.6,.7,.2,0xffffff,0,1.38,0,bowl,20)}
const sDrip=group(bowl);drips(sDrip,soup,1.14,-.05,5);for(let i=0;i<7;i++){const a=.5+i*.36,x=Math.cos(a)*1.18,z=Math.sin(a)*1.18;tube([[x,.05,z],[x*1.12,-.45,z*1.1],[x*.96+.12,-.95-hash(i,4)*.5,z*1.12]],.075,0xffe08a,sDrip,12)}
const heroSoup=group(hero.body,0,3.3,.56);for(let i=0;i<11;i++)ell(.15+hash(i,7)*.28,.14+hash(i,8)*.18,.1,soup,(hash(i,9)-.5)*1.8,(hash(i,10)-.5)*2,0,heroSoup);
const gold=new THREE.MeshPhysicalMaterial({color:0xffb400,roughness:.22,metalness:.35,clearcoat:.6,emissive:0x6a3a00,emissiveIntensity:.35});
const goldy=o=>o.traverse(m=>{if(m.isMesh&&!(m.material.map))m.material=gold});
const stat=avatar({id:'mayor',shirt:1});goldy(stat.g);stat.head.visible=false;stat.g.scale.setScalar(2.1);stat.pose(.1,-2.75,0,0,.15);town.add(stat.g);
const gh=avatar({id:'mayor',shirt:2}).head;gh.removeFromParent();goldy(gh);{const c2=crown3();goldy(c2);c2.position.set(0,1.05,-.05);gh.add(c2)}town.add(gh);
const ped=group(town);box(9,3.4,7,0xf4f0e4,.3,0,1.7,0,ped);box(10,.8,8,0xd8d0bc,.2,0,.4,0,ped);
const chunks=Array.from({length:18},(_,i)=>box(.4+hash(i,1)*.7,.4+hash(i,2)*.5,.5,gold,.1,0,0,0,town));
const ham=group(mayor.aR,0,-2.0,.2);box(.25,.25,3.2,0x8a5a30,.05,0,0,1,ham);box(1.1,1.1,1.7,0x596070,.15,0,0,2.6,ham).rotation.y=Math.PI/2;
const gift=group(town);box(2,1.7,2,0xff2f6a,.15,0,0,0,gift);box(2.06,1.74,.4,0xffffff,.05,0,0,0,gift);box(.4,1.74,2.06,0xffffff,.05,0,0,0,gift);for(const s of[-1,1])ell(.42,.26,.22,0xffffff,s*.38,1.0,0,gift);
const phone=box(.95,1.75,.16,0x111118,.12,0,-2.3,.35,hero.aR);{const t=canvasTex(128,256,x=>{x.fillStyle='#ff1430';x.fillRect(0,0,128,256);x.fillStyle='#fff';x.font='48px LG';x.textAlign='center';x.save();x.translate(64,128);x.rotate(Math.PI);x.fillText('LIVE',0,16);x.restore()});for(const s of[-1,1]){const q=new THREE.Mesh(new THREE.PlaneGeometry(.82,1.6),new THREE.MeshBasicMaterial({map:t}));q.position.z=s*.09;if(s<0)q.rotation.y=Math.PI;phone.add(q)}}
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
const RED=/^(sorry|banned|arrested|crash|fault|oops|soup|who|mayor|broke|statue|never|live|legal|hug|present|thank|you|welcome)$/i;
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
const props=[ban,ban2,polCar,carA,carB,puffs,cone,bucket,pool,bowl,stat.g,gh,ped,gift,...blobs,...chunks,...conf];
const crowd=(t,list,f='smile')=>list.forEach(([i,x,z,ry,fa],k)=>{const c=npcs[i];sh(c,x,0,z,ry,fa||f)});
window.renderFrame=t=>{
 $('bub').style.display='none';$('flash').style.opacity=0;lx.clearRect(0,0,1080,1920);
 ALL.forEach(c=>{c.rest();c.g.visible=false;c.g.scale.setScalar(1);c.g.rotation.set(0,0,0);c.body.position.y=0;c.body.rotation.set(0,0,0)});props.forEach(p=>p.visible=false);
 ham.visible=phone.visible=tSplat.visible=heroSoup.visible=false;pl.forEach(l=>l.intensity=0);for(const p of PUD)if(p)p.visible=false;shake=0;fo=16;
 const cur=T.lines.filter(l=>S(l.id)-.08<=t).pop().id,u=t-S(cur),I=(k)=>t-W(cur,k);let ax=0,az=30;
 const siren=()=>{const f=Math.floor(t*7)%2;sir[0].scale.setScalar(f?1.1:.35);sir[1].scale.setScalar(f?.35:1.1);if(NIGHT){pl[0].color.set(0xff2030);pl[1].color.set(0x2060ff);pl[0].intensity=f?170:30;pl[1].intensity=f?30:170}};
 const glow=(x,y,z,c=0xff3060,i=22)=>{if(NIGHT){pl[2].color.set(c);pl[2].position.set(x,y,z);pl[2].intensity=i}};
 if(cur==='hook'){const Z=30,b=I(7);fxWater(town,0,-4.5,Z+5,2.2);
  sh(hero,0,0,Z,-.1,b>0?'shock':'smile');walk(hero,t*9,.75);if(b>0){hero.pose(-2.5,-2.5,-.2,.2,.7);hero.body.position.y=.5*Math.max(0,1-b*4)}hero.head.rotation.x=b>0?-.12:0;
  ban.visible=true;const k=cl(t/.28);ban.position.set(0,11.9+(1-back(k))*3,Z-1.5);ban.rotation.y=-.1+Math.sin(t*2.4)*.13;ban.scale.setScalar(.95*(1+hit(I(5),.16,.25)+hit(b,.12,.25)));ban.userData.set(b+.06);
  sh(npcs[0],-6.6,0,Z-13+t*1.5,.3,b>0?'worry':'smile');walk(npcs[0],t*8);sh(npcs[1],6.8,0,Z-17+t*1.5,-.3,b>0?'shock':'smile');walk(npcs[1],t*8+1);sh(npcs[2],-3.6,0,Z-30,.2,'worry');walk(npcs[2],t*7);
  shake=hit(b,.5,.4)+hit(t,.25,.25);const z=mix(16,13.4,sm(t/2.4))-hit(b,1.6,.3);C(1.4-t*.25,3.8,Z+z,0,7.3,Z,60,t);flash(b,'#ff2030',.2);burst(b,540,560,560)}
 else if(cur==='a'){const Z=30,bp=I(2),so=I(5),ar=I(6);
  if(ar<-.12){// Rempler
   const x=mix(-6.5,-1.2,cl((bp+.55)/.55+.0));sh(man,bp<0?x:-1.2-Math.min(bp*2,.5),0,Z,bp<0?1.35:mix(1.2,.45,cl(bp*3)),bp<0?'smile':'shock');if(bp<0){walk(man,t*13,.9)}else man.pose(-1.9,-1.9,0,0,.5);
   const f=sm(bp/.4);sh(gran,1.7+f*1.1,0,Z,-.6-f*.3,bp<0?'smile':'yell');gran.g.rotation.z=-f*.42+Math.sin(cl(bp/.9)*9)*.08*f;gran.pose(bp<0?-1.3:-2.6,bp<0?-1.0:-2.6,-f*.4,f*.5,.35);
   cone.visible=true;if(bp<0)cone.position.set(.9,3.7,Z+1.1);else{const q=cl(bp/.75);cone.position.set(mix(.9,man.g.position.x,q),mix(3.7,6.9,q)+Math.sin(q*3.14)*3.4,mix(Z+1.1,Z,q));cone.rotation.set(0,0,q*Math.PI*3)}
   if(so>-.1){for(const s of[0,1]){const q=sm((so+.1)/.75);sh(cops[s],mix(s?15:-15,s?3.4:-4.6,q),0,Z-.3,s?-1.2:1.2,'angry');walk(cops[s],t*17,1)}polCar.visible=true;polCar.position.set(mix(-22,-5.6,sm((so+.1)/.6)),0,Z-10);polCar.rotation.y=.9;siren()}
   shake=hit(bp,.4,.3);burst(bp,560,900,420);if(so>=0)bub('SORRY!',470,455,so,-6,150);C(-.6,4,Z+mix(16,14.2,sm(u/2)),0,5.4,Z,56,t);
  }else{sh(man,0,2.0+Math.sin(t*9)*.15,Z,.05,'shock');man.pose(-2.5+Math.sin(t*20)*.15,-2.5+Math.cos(t*20)*.15,Math.sin(t*16)*.95,-Math.sin(t*16)*.95,.75);man.head.rotation.z=Math.sin(t*11)*.12;cone.visible=true;cone.position.set(man.g.position.x+man.head.rotation.z*-1,man.g.position.y+6.9,Z);cone.rotation.set(0,0,Math.PI+.2);
   sh(cops[0],-2.9,0,Z+.2,.5,'angry');cops[0].pose(0,-2.0,Math.sin(t*9)*.3,-Math.sin(t*9)*.3,.1);sh(cops[1],2.9,0,Z+.2,-.5,'angry');cops[1].pose(-2.0,0,-Math.sin(t*9)*.3,Math.sin(t*9)*.3,.1);polCar.visible=true;polCar.position.set(-6.4,0,Z-10);polCar.rotation.y=.55;siren();
   sh(gran,7,0,Z-8,-.5,'shock');gran.pose(-2.5,-2.5,0,0,.25);const q=ar+.12;shake=hit(q,.45,.35);flash(q,'#fff',.2);C(-1.2,3,Z+16.4-hit(q,2,.3),0,5.7,Z,56,t)}}
 else if(cur==='b'){const Z=-28,cr=I(2),f1=I(6),f2=I(8);az=Z;const q=cl((cr+.75)/.75),dx=mix(24,3.9,q*q),bo=cr>0?Math.abs(Math.sin(cr*11))*Math.exp(-cr*5)*1.6:0;
  carA.visible=carB.visible=true;carA.position.set(-dx-Math.min(cl(cr*4),1)*.3,bo,Z);carA.rotation.set(0,Math.PI/2,cr>0?.06+bo*.15:0);carB.position.set(dx+Math.min(cl(cr*4),1)*.3,bo*.8,Z);carB.rotation.set(0,-Math.PI/2,cr>0?-.06-bo*.15:0);if(cr>0)smoke(cr,0,2.0,Z-.8);
  if(cr>.35){const up=back((cr-.35)/.35);const A=npcs[3],B=npcs[5];sh(A,-4.2,3.05*up,Z,.62,f1>0&&f2<0?'yell':'angry');sh(B,4.2,3.05*up,Z,-.62,f2>0?'yell':'angry');const pa=f1>0&&f2<0?Math.sin(t*22)*.22:0,pb=f2>0?Math.sin(t*22)*.22:0;A.pose(.3,f1>0?-1.6+pa:-.6,0,0,.2);B.pose(f2>0?-1.6+pb:-.6,.3,0,0,.2);A.body.position.y=Math.abs(pa)*1.6;B.body.position.y=Math.abs(pb)*1.6;breathe(A,t);breathe(B,t,2)}
  [[0,-7.5,-12],[1,-2.4,-16],[2,2.6,-15],[6,7.4,-12]].forEach(([i,x,z])=>{const c=npcs[i];sh(c,x,0,Z+z,-x*.04,cr>0?'shock':'smile');if(cr>0)c.pose(-2.5,-2.5,0,0,.3);breathe(c,t,i)});
  shake=hit(cr,.8,.45);burst(cr,540,1010,700);flash(cr,'#fff',.16);
  if(f2>=0){bub('NO, YOUR FAULT!',540,420,f2,5,104);C(-1.6,7.2,Z+15.5-f2*1.2,2.2,7.2,Z,50,t)}else if(f1>=0){bub('YOUR FAULT!',560,420,f1,-5,122);C(1.6,7.2,Z+15.5-f1*1.2,-2.2,7.2,Z,50,t)}else C(-1.5,4.6,Z+mix(24,20.5,sm(u/2)),0,5.6,Z,54,t)}
 else if(cur==='c'){ax=CX;az=9;const z=9,im=I(5),oo=I(10),X=CX+2.1;const q=cl((im+.7)/.7);sh(teacher,X,0,z,-.2,im<0?'smile':(im<.5?'shock':'angry'));teacher.pose(im<0?-.3:.5,im<0?-1.9+Math.sin(t*9)*.3:.5,0,0,im<0?.1:.55);if(im>0){teacher.body.scale.y=1-hit(im,.3,.3)}
  const on=im>=0;bucket.visible=true;const by=on?5.72+.42-hit(im,.7,.3):mix(17,6.2,q*q);bucket.position.set(X,by+.75,z);bucket.rotation.set(0,-.2,on?.2+Math.sin(im*20)*.12*Math.exp(-im*4):Math.PI+q*Math.PI);bDrip.visible=on;tSplat.visible=on;if(!on&&I(1)<0){bucket.position.set(CX-1.0,7.6+Math.sin(t*20)*.15,z+1.0);bucket.rotation.z=Math.sin(t*18)*.25}
  if(on){pool.visible=true;pool.position.set(CX+2,0,z+1.2);pool.scale.setScalar(sm(im/.8));blobs.forEach((b,i)=>{const a=hash(i,2)*6.28,v=4+hash(i,3)*6;b.visible=im<1.1;b.position.set(X+Math.cos(a)*v*im,Math.max(.2,6+(5+hash(i,4)*7)*im-16*im*im),z+Math.sin(a)*v*im*.7)})}
  sh(hero,CX-2.5,0,z+1.2,.6,on?'worry':'shock');hero.pose(I(1)<0?-2.8:(on?-.35:-1.8),I(1)<0?-2.8:(on?-.6:-1.8),0,0,on?.5:.2);breathe(hero,t);
  [[-8.4],[-2.8],[2.8],[8.4]].forEach(([x],i)=>{const c=npcs[i+5];sh(c,CX+x,0,3.6,-x*.03,on?(i%2?'shock':'smile'):'smile');c.pose(on?-2.5+Math.sin(t*10+i)*.2:-.3,on?-2.5:-.3,-1.5,-1.5,.15);c.body.position.y=-.3});
  shake=hit(im,.6,.4);flash(im,'#50ff90',.18);burst(im,730,840,520);
  if(oo>-.75){const k=cl((oo+.75)/.5);C(CX-1.2+k*.1,5.4,z+mix(12.4,11.2,k),CX-1.6,5.3,z,48,t);if(oo>=-.05)bub('...OOPS',640,430,oo+.05,-6,150)}else if(on&&im<1.0)C(CX+1.1,5.0,z+13.2-im,CX+1.3,6.2,z,52,t);else C(CX-.9,4.4,z+15.6,CX-.1,on?6.4:7.0,z,on?56:60,t)}
 else if(cur==='d'){ax=DNX;az=8;const z=8,im=I(4),yw=I(9),X=DNX-1.6;const on=im>=0,q=cl((im+.45)/.45);
  sh(hero,X,0,z,.25,on?(im<.7?'shock':'worry'):'smile');hero.pose(on?.35:-.9,on?.35:-.9,0,0,on?.7:.15);if(on){hero.body.scale.y=1-hit(im,.25,.3);heroSoup.visible=true}else hero.body.scale.y=1;breathe(hero,t);
  const wx=mix(DNX+9,DNX+2.6,sm((u+.05)/.5));sh(waiter,wx,0,z-.3,on?mix(-.9,-.25,cl(im*2)):-.95,'smile');if(yw>-.5)face2(waiter,'smug');if(u<.45)walk(waiter,t*14);else if(yw>-.1){waiter.body.rotation.x=.32*Math.sin(cl((yw+.1)/.5)*3.14);waiter.pose(-.2,.5,0,0,.2)}else waiter.pose(on?-.9:-2.1-q*.5,on?-.9:-2.1-q*.5,0,0,.05);
  bowl.visible=true;const hx=X,hy=6.55;if(on){bowl.position.set(hx,hy-hit(im,.6,.3),z);bowl.rotation.set(.0,.25,.13+Math.sin(im*20)*.14*Math.exp(-im*4))}else{bowl.position.set(mix(wx-1.6,hx,q),mix(6.0,8.6,Math.sin(q*1.57))-(q>.8?(q-.8)*8:0),mix(z+1.1,z,q));bowl.rotation.set(0,0,Math.PI-q*Math.PI)}sDrip.visible=on;
  blobs.forEach((b,i)=>{if(!on||im>1)return;b.material=M(soup);const a=hash(i,2)*6.28,v=3+hash(i,3)*6;b.visible=true;b.position.set(hx+Math.cos(a)*v*im,Math.max(.2,6.4+(5+hash(i,4)*6)*im-16*im*im),z+Math.sin(a)*v*im*.7)});
  sh(npcs[4],DNX-6.5,0,0,.5,on?'shock':'smile');sh(npcs[7],DNX+6.8,0,-.5,-.5,on?'shock':'smile');if(on){npcs[4].pose(-2.5,-2.5,0,0,.3);npcs[7].pose(-2.5,-2.5,0,0,.3)}
  shake=hit(im,.6,.4);flash(im,'#ffb040',.18);burst(im,400,800,520);
  if(yw>-.45){bub("YOU'RE WELCOME!",540,470,yw,4,108);C(DNX+1.2,5.0,z+mix(13.4,12.4,sm(yw+.45)),DNX+.6,5.9,z,54,t)}else if(on)C(X+.6,5.2,z+12.2-im*.6,X+.4,6.0,z,50,t);else C(DNX-.2,4.4,z+15.4,DNX+.2,6.4,z,56,t)}
 else if(cur==='e'){const n=I(6);if(n<-.12){const Z=30;fxWater(town,0,3.6,Z+4.5,2);sh(hero,0,0,Z,-.12,'worry');hero.pose(.1,-2.35+Math.sin(t*14)*.12,0,0,.08);hero.head.rotation.z=.16+Math.sin(t*3)*.05;ban.visible=true;ban.position.set(0,11.7,Z-3);ban.scale.setScalar(.95+hit(I(5),.14,.25));ban.rotation.y=Math.sin(t*2)*.15;ban.userData.set(9);glow(0,8.6,Z+4);sh(npcs[1],-6.8,0,Z-14,.3,'worry');sh(npcs[2],7,0,Z-13,-.3,'worry');breathe(npcs[1],t);breathe(npcs[2],t,2);if(I(1)>=0)bub('WHO?!',830,840,I(1),7,130);C(1-u*.5,4.2,Z+14.6-u*1.1,0,7.0,Z,60,t)}
  else{ax=HLX;az=12;const z=13,v=n+.12,p=v*9,x=HLX+mix(-5,2.6,cl(v/2.2));sh(mayor,x+1.6,0,z-1,1.05+Math.sin(v*3)*.5,'worry');mayor.pose(-1.3,-.9,-Math.max(0,Math.sin(p))*1.1,-Math.max(0,-Math.sin(p))*1.1,.1);mayor.body.position.y=Math.abs(Math.cos(p))*.3;mayor.body.rotation.x=.12;mayor.head.rotation.y=Math.sin(v*5)*.7;ham.visible=true;ped.visible=stat.g.visible=true;ped.position.set(HLX+2.2,0,-1);stat.g.position.set(HLX+2.2,3.4,-1);stat.g.rotation.y=-.15;gh.visible=true;gh.scale.setScalar(2.35);gh.position.set(HLX+2.2,3.4+4.55*2.1+1.0,-1);gh.rotation.set(0,-.15,0);
   sh(hero,HLX-3.6+Math.sin(v*2.4)*.3,0,z+7,-.5,'shock');hero.pose(-.3,-.5,0,0,.1);hero.head.rotation.y=.9*sm(v*2)-.2;bub('SHHH...',270,800,v-.8,-6,100);glow(x,7,z+6,0xffd890,14);C(HLX-1.4+v*.4,4.8,z+20.5,HLX+.2,6.8,z-4,58,t);fo=22;flash(v,'#2a0a5a',.25)}}
 else if(cur==='f'){ax=HLX;az=8;const br=I(1),w2=I(6),nv=I(13);ped.visible=stat.g.visible=true;ped.position.set(HLX+2.2,0,0);stat.g.position.set(HLX+2.2,3.4,0);stat.g.rotation.y=-.15;gh.visible=true;gh.scale.setScalar(2.35);ham.visible=true;
  const hd=cl((br-.02)/.75),x0=HLX+2.2,y0=3.4+4.55*2.1+1.0;const bn=br>.77?Math.abs(Math.sin((br-.77)*8))*Math.exp(-(br-.77)*4)*2:0;gh.position.set(mix(x0,HLX+4.0,hd),br<0?y0:mix(y0,2.25,hd*hd)+Math.sin(hd*3.14)*2.2+bn,mix(0,11.5,hd));gh.rotation.set(-.1*hd-(1-hd)*hd*9,-.15-.15*hd,hd*.38+(1-hd)*hd*5);
  chunks.forEach((c,i)=>{if(br<0)return;c.visible=true;const a=hash(i,3)*6.28,v=3+hash(i,4)*6,q=Math.min(br,.95+hash(i,5)*.3);c.position.set(x0+Math.cos(a)*v*q,Math.max(.3,13+(3+hash(i,6)*5)*q-19*q*q),3+Math.abs(Math.sin(a))*v*q*1.3);c.rotation.set(q*8+i,q*6,i)});
  const sw=cl((br+.25)/.25);sh(mayor,HLX-3.1,0,12,br<0?1.2:.35,br<0?'yell':'shock');mayor.pose(br<0?-1.4:-.2,br<0?mix(-2.9,-.6,sw*sw):-.6,0,0,.2);if(br>0)mayor.body.position.y=.8*hit(br,1,.4);breathe(mayor,t);
  glow(HLX+1,9,18,0xffc070,10);shake=hit(br,.7,.45)+hit(br-.75,.4,.3);flash(br,'#fff',.18);burst(br,700,560,560);
  if(w2>-.1){// Buergermeister nah
   gh.position.set(HLX+4.4,2.25,8.5);sh(mayor,HLX-.6,0,14,.1,nv>0?'worry':'smug');ham.visible=nv<=0?false:false;ban.visible=nv<0;ban.scale.setScalar(.42*back((w2+.1)/.25));ban.position.set(HLX+2.15,7.6+Math.sin(t*5)*.12,14.6);ban.rotation.y=-.15;ban.userData.set(9);
   if(nv<0)mayor.pose(0,-2.6+Math.sin(t*8)*.08,0,0,.2);else{mayor.pose(-1.72,-1.72,0,0,-.42);mayor.head.rotation.y=Math.sin(nv*13)*.35}C(HLX+.4,5.0,14+mix(13.2,11.4,sm(w2/3.4)),HLX+.3,5.5,14,mix(52,50,cl(w2)),t);if(nv>0)bub('MMMH!',790,430,nv,7,120);fo=12}
  else C(HLX-.4,4.4,mix(33,30,sm(u/1.6)),HLX+.4,8.4,6,52,t),fo=26}
 else if(cur==='g'){const cut=I(8);phone.visible=true;ax=SX;az=8;const z=13;
  if(cut<-.1){sh(hero,SX,0,z,.12,I(7)>-.05?'yell':'angry');const q=back(cl((I(2)+.1)/.3));hero.pose(.1,mix(-.3,-2.35,q),0,0,.2);breathe(hero,t);glow(SX+2,8,z+4,0xff4060,40);if(I(7)>=0){bub('● LIVE',360,470,I(7),-6,140);$('bub').style.background='#ff1430';$('bub').style.color='#fff'}shake=hit(I(7),.35,.3);C(SX+.6,5.0,z+12.6-u*1.2,SX+.5,6.4,z,52,t);fo=12}
  else{sh(hero,SX-1.9,0,z,.35,'yell');hero.pose(.2,-2.7+Math.sin(t*16)*.1,0,0,.22);[[-9,2],[-5.6,.5],[5.4,1.5],[9.2,2.5],[1.9,0],[-1.6,-.5]].forEach(([x,q],i)=>{const c=npcs[i];sh(c,SX+x,0,q,Math.PI-.05*x,'shock');jump(c,t,i*1.3,.7)});C(SX+1.2,3.4,z+mix(16.5,14.2,sm((cut+.1)/1.2)),SX-.1,7.7,0,58,t);fo=27;glow(SX,10,-4,0xffc080,30);flash(cut+.1,'#fff',.18)}}
 else if(cur==='h'){ax=HLX;az=14;const z=14,ss=I(6),so=I(8);[[teacher,-4.6,-1.4,.55],[man,4.6,-1.4,-.55],[npcs[1],-7.8,-5,.5],[npcs[3],7.8,-5,-.5],[npcs[4],-3,-6,.25],[npcs[7],3.4,-6.2,-.25],[npcs[5],-9.4,-1,.7],[npcs[8],9.4,-1,-.7]].forEach(([c,x,q,r],i)=>{sh(c,HLX+x,0,z+q,r,so>0?'smile':(ss>0?'angry':'yell'));if(so>0)jump(c,t,i);else{const w=Math.abs(Math.sin(t*9.6));c.pose(-2.4-w*.4,i%2?-2.4-w*.4:-.2,0,0,.15);c.body.position.y=ss>0?0:w*.5}});
  sh(mayor,HLX,0,z,0,so>0?'worry':(ss>0?'sneeze':'worry'));if(ss>0&&so<0){const q=cl(ss/1.5);mayor.pose(-.9,-.9,0,0,-.1);mayor.g.position.x+=Math.sin(t*70)*.09*q;mayor.head.scale.setScalar(1.22*(1+q*.24))}else mayor.pose(-.35,-.35,0,0,.35);if(so>0){mayor.head.scale.setScalar(1.22);mayor.body.rotation.x=.35*sm(so/.25);mayor.pose(.2,.2,0,0,.1)}else if(ss<=0)mayor.head.scale.setScalar(1.22);
  const k=[0,2,4].map(I).filter(x=>x>=0).pop()??-1;
  if(so>=0){bub('SORRY.',560,520,so,-4,170);confetti(so,HLX,z-2,10);shake=hit(so,.5,.35);C(HLX+.6,4.4,z+14-so*1.0,HLX,6.2,z,55,t);flash(so,'#fff',.2)}
  else if(ss>=-.08){bub('SSS...',790,400,ss,7,130);C(HLX,5.4,z+mix(12.6,9.8,cl(ss/1.5)),HLX,5.3,z,48,t);fo=10}
  else{bub('SAY IT!',540,560,k,[-5,5,-5][[0,2,4].filter(q=>I(q)>=0).length-1]||0,150);shake=hit(k,.3,.25);C(HLX+.9,3.4,z+16-hit(k,1.8,.35)-u*.6,HLX,6.2,z,57,t)}}
 else if(cur==='i'){const Z=30,e=I(4);confetti(u+.5,0,Z-1,12);
  if(e<-.1){ban.visible=true;ban.position.set(0,11.9,Z-1.5);ban.rotation.y=Math.sin(t*3)*.15;ban.scale.setScalar(.95+hit(I(2),.18,.3));ban.userData.set(9);const q=I(2);if(q>0){const b=ban.userData.bar;b.position.set(q*7,-q*q*16+q*5,.4+q*7);b.rotation.z=-.72-q*9}sh(hero,0,0,Z,-.1,'happy');jump(hero,t);[[0,-6,-4],[1,6.2,-4],[2,-3.6,-11],[6,4,-11]].forEach(([i,x,dz])=>{sh(npcs[i],x,0,Z+dz,-x*.05,'smile');jump(npcs[i],t,i)});glow(0,8.6,Z+4,0xffd060,30);C(1.2,3.8,Z+14.6-u,0,7.3,Z,60,t);if(q>=0)burst(q,540,560,560)}
  else{const sw=Math.sin(t*7)*.12;sh(man,0,0,Z,0,'smile');man.pose(0,0,0,0,1.25);sh(cops[0],-2.5,0,Z-.25,.5,'smile');cops[0].pose(-.5,-1.5,0,0,.1);cops[0].head.rotation.z=-.22;sh(cops[1],2.5,0,Z-.25,-.5,'smile');cops[1].pose(-1.5,-.5,0,0,.1);cops[1].head.rotation.z=.22;for(const c of[man,...cops]){c.g.rotation.z=sw;c.body.position.y=Math.abs(Math.sin(t*7))*.7}sh(gran,-5.6,0,Z-2,.4,'smile');jump(gran,t,1);sh(npcs[3],5.8,0,Z-3,-.4,'smile');jump(npcs[3],t,2);polCar.visible=true;polCar.position.set(6.5,0,Z-12);polCar.rotation.y=-.5;siren();pl[0].position.set(-7,6,Z+4);pl[1].position.set(7,6,Z+4);pl[0].intensity*=.4;pl[1].intensity*=.4;if(I(7)>=0)bub('SORRY BRO!',540,470,I(7),-5,124);C(-1+e*.6,3.6,Z+15.4-e*.9,0,5.4,Z,54,t)}}
 else if(cur==='j'){const Z=30,g=I(5),th=I(8);const q=sm((g+.35)/.35);sh(hero,0,0,Z,.0,th>=0?'yell':(q>.5?'happy':'smile'));hero.pose(q>.5?-1.1:-1.6*q,q>.5?-1.1:-1.6*q,0,0,-.05);breathe(hero,t);gift.visible=true;gift.position.set(mix(-2.4,0,q),2.7+Math.sin(q*3.14)*1.6+hero.body.position.y,mix(Z+1,Z+2.2,q));gift.rotation.y=-.3+Math.sin(t*4)*.1;gift.scale.setScalar(1+hit(g,.25,.25));
  sh(gran,-3.5,0,Z+.2,.8,'smile');gran.pose(q<.6?-1.3:-2.4,q<.6?-1.3:-2.4,0,0,.1);breathe(gran,t);[[0,4.9,-1.5],[1,-7,-6],[2,7.2,-6],[6,2.8,-8],[8,-2.8,-8]].forEach(([i,x,dz])=>{sh(npcs[i],x,0,Z+dz,-x*.05,th>=0?'shock':'smile');if(th<0)jump(npcs[i],t,i,.8);else npcs[i].pose(-2.0,-2.0,0,0,-.2)});confetti(u+1.2,0,Z-3,12);
  if(th>=0){bub('THANK—',540,520,th,-5,160);C(0,5.0,Z+mix(13.5,12.2,cl(th/.3)),0,5.6,Z,52,t);fo=13;shake=hit(th-.18,.35,.25);const p=back((th-.14)/.14);if(th>.14)for(const s of[0,1]){sh(cops[s],s?2.75:-2.75,-6+6*p,Z+.4,s?-.6:.6,'angry')}if(th>.14)gran.g.visible=false}else C(-.6,4.0,Z+15-u*.7,-.2,6.0,Z,55,t)}
 else{const Z=30,b=I(4);ban2.visible=true;const k0=cl((u+.05)/.25);ban2.position.set(0,12.4+(1-back(k0))*6,Z-1.5);ban2.rotation.y=.08+Math.sin(t*2.5)*.12;ban2.scale.setScalar(.95+hit(I(1),.12,.25)+hit(b,.14,.25));ban2.userData.set(b+.06);
  sh(mayor,-2.7,0,Z,.25,'smug');mayor.pose(-.2,-2.7+Math.sin(t*10)*.1,0,0,.2);mayor.head.rotation.z=Math.sin(t*4)*.08;sh(hero,2.7,0,Z+.4,-.3,'shock');hero.pose(-1.0,-1.0,0,0,-.05);if(b>0)hero.body.position.y=hit(b,.7,.3);breathe(hero,t);gift.visible=true;gift.scale.setScalar(1);const dr=b>0?b:0;gift.position.set(2.2,Math.max(.85,2.5-dr*dr*9),Z+2.4+Math.min(dr,.4)*2);gift.rotation.set(dr>0?Math.min(dr,.4)*.6:0,-.3,0);
  sh(npcs[1],-7,0,Z-12,.3,'shock');sh(npcs[2],7,0,Z-13,-.3,'worry');breathe(npcs[1],t);if(b>0){sh(cops[0],5.6,0,Z-3.2,-.6,'angry');cops[0].pose(-1.5,-1.5,0,0,.1)}glow(0,8.6,Z+4);shake=hit(b,.6,.4);flash(b,'#ff2030',.2);burst(b,540,560,560);C(-.8,3.8,Z+mix(16,14.4,sm(u/2.6))-hit(b,1.4,.3),0,7.6,Z,58,t)}
 if(cur!=='g'||!$('bub').textContent.includes('LIVE')){$('bub').style.background='#fff';$('bub').style.color='#111'}
 if(cur!=='d')blobs.forEach(b=>b.material=M(paint));
 caption(t);const d=town.userData.sun;d.position.set(ax+(NIGHT?-22:24),NIGHT?40:46,az+(NIGHT?46:42));d.target.position.set(ax,0,az);d.target.updateMatrixWorld();
 if(FXR.u&&FXR.u.focus)FXR.u.focus.value=fo;FXR.render(t)};
window.renderFrame(NIGHT?S('e')+1:1);window.ready=1;

// Aufstellung zum Pruefen: Liste [Figur, Gesicht, x, Drehung, z, Pose]
window.LU={hero,mayor,teacher,man,gran,waiter,cop0:cops[0],cop1:cops[1],...Object.fromEntries(npcs.map((c,i)=>['n'+i,c]))};
window.lineup=(L,c,X=0,Z=30)=>{ALL.forEach(c=>{c.rest();c.g.visible=false;c.g.scale.setScalar(1);c.g.rotation.set(0,0,0);c.body.position.y=0});props.forEach(p=>p.visible=false);ham.visible=phone.visible=tSplat.visible=heroSoup.visible=false;pl.forEach(l=>l.intensity=0);['bub','flash'].forEach(i=>$(i).style.display='none');$('cap').textContent='';lx.clearRect(0,0,1080,1920);shake=0;
 for(const[n,f,x,r,z=0,P=[-.1,-.1,0,0,.08],y=0]of L){const q=LU[n];sh(q,X+x,y,Z+z,r,f);q.pose(...P)}
 C(X+c[0],c[1],Z+c[2],X+c[3],c[4],Z+(c[6]||0),c[5],0);const d=town.userData.sun;d.position.set(X+(NIGHT?-22:24),NIGHT?40:46,Z+(NIGHT?46:42));d.target.position.set(X,0,Z);d.target.updateMatrixWorld();if(FXR.u&&FXR.u.focus)FXR.u.focus.value=c[2];FXR.render(1)};
