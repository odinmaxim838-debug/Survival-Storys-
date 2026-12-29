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
const mkBan=(lines,fs)=>{const ban=group(town);
 const t=canvasTex(1024,1024,x=>{x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.font=(fs||(lines.length>1?250:300))+'px LG';const Y=i=>540+(i-(lines.length-1)/2)*250;
  if(NIGHT){const g=x.createRadialGradient(512,512,60,512,512,500);g.addColorStop(0,'#3a0a5a');g.addColorStop(1,'#12062a');x.fillStyle=g}else x.fillStyle='#fff';x.beginPath();x.arc(512,512,500,0,7);x.fill();
  lines.forEach((s,i)=>{if(NIGHT){x.shadowColor='#ffb000';x.shadowBlur=60;x.lineWidth=26;x.strokeStyle='#ff9a00';x.strokeText(s,512,Y(i));x.shadowBlur=0;x.fillStyle='#fff6c0'}else{x.lineWidth=50;x.strokeStyle='#16121e';x.strokeText(s,512,Y(i));x.fillStyle='#ffc400'}x.fillText(s,512,Y(i))})});
 const d=new THREE.Mesh(new THREE.CircleGeometry(4,64),new THREE.MeshBasicMaterial({map:t,transparent:true}));ban.add(d);const bk=new THREE.Mesh(new THREE.CylinderGeometry(4,4,.2,48),M(0xd8d8e0));bk.rotation.x=Math.PI/2;bk.position.z=-.16;ban.add(bk);
 const mk=()=>NIGHT?new THREE.MeshStandardMaterial({color:0xf00018,emissive:0xff0010,emissiveIntensity:.5,roughness:.3}):new THREE.MeshPhysicalMaterial({color:0xf00a18,roughness:.25,clearcoat:.8});const red=mk();
 const r=new THREE.Mesh(new THREE.TorusGeometry(4.05,.52,20,80),red);r.castShadow=true;ban.add(r);
 const b=new THREE.Mesh(new RoundedBoxGeometry(8,.78,.5,4,.2),red);b.castShadow=true;ban.add(b);
 ban.userData={red,bar:b,set(u){b.visible=u>0;const k=cl(u/.13);b.scale.setScalar(mix(2.6,1,k*k));b.rotation.z=-.72+(1-k)*.9;b.position.set(0,0,.35+(1-k)*5)}};return ban};
const ban=mkBan(['ZZZ'],330),ban2=mkBan(['WAKING','UP'],205);
// ---------- Requisiten
const polCar=car(0xffffff);box(4.06,.7,3,0x16309a,.1,0,1.5,0,polCar);town.add(polCar);const sir=[ell(.6,.4,.5,BAS(0xff1a1a),-.8,3.5,-.3,polCar),ell(.6,.4,.5,BAS(0x1a5aff),.8,3.5,-.3,polCar)];
const gold=new THREE.MeshPhysicalMaterial({color:0xffb400,roughness:.22,metalness:.35,clearcoat:.6,emissive:0x6a3a00,emissiveIntensity:.35});
// Betten: 0 = grosses goldenes Buergermeisterbett, 1..6 = Strassenbetten
const mkBed=(wood,matt,pil,blk2,trim)=>{const g=group(town);
 box(8.8,.9,4.6,wood,.15,0,.9,0,g);box(8.2,.8,4.1,matt,.3,0,1.75,0,g);box(.5,3.2,4.6,wood,.15,-4.5,2.45,0,g);box(.4,1.7,4.4,wood,.15,4.5,1.65,0,g);
 for(const s of[-1,1]){cyl(.3,.3,3.9,wood,-4.5,2.4,s*2.2,g,14);ell(.42,.42,.42,wood,-4.5,4.3,s*2.2,g)}
 box(1.9,.6,2.8,pil,.28,-3.3,2.5,0,g);
 const bl=group(g);box(5.6,1.5,4.3,blk2,.5,1.7,3.05,0,bl);for(const x of[.3,1.7,3.1])box(.38,1.54,4.34,trim,.1,x,3.05,0,bl);g.userData.bl=bl;return g};
const BEDS=[mkBed(gold,0xfff2fa,0xff5aa0,0x6a2ad8,0xffd23c),
 mkBed(0xa8723c,0xf4f4fa,0xffffff,0x20c8ff,0xffffff),mkBed(0xa8723c,0xf4f4fa,0xffffff,0xff4fa0,0xffffff),mkBed(0x7a4a22,0xf4f4fa,0xfff0a0,0x3cd070,0xffffff),
 mkBed(0xa8723c,0xf4f4fa,0xffffff,0xffa020,0xffffff),mkBed(0x7a4a22,0xf4f4fa,0xffffff,0xb060ff,0xffffff),mkBed(0xa8723c,0xf4f4fa,0xffffff,0xf04040,0xffffff)];
const GB=BEDS[0];
// Nachtmuetze + Teddy
const ncap=group(mayor.head,0,.95,-.12);cyl(.02,.62,1.5,0x3c6cf0,0,.55,0,ncap,20).rotation.z=.45;ell(.2,.2,.2,0xffffff,.42,1.28,0,ncap);torus(.62,.12,0xffffff,0,0,0,ncap).rotation.x=Math.PI/2;
const mkBear=()=>{const g=group(town);const B=0xb8742c,L=0xe8b878;ell(.9,1.0,.7,B,0,0,0,g);ell(.55,.6,.1,L,0,-.05,.62,g);ell(.72,.66,.62,B,0,1.18,.05,g);for(const s of[-1,1]){ell(.26,.26,.16,B,s*.55,1.7,0,g);ell(.15,.15,.08,L,s*.55,1.7,.1,g);ell(.1,.1,.08,0x14100e,s*.28,1.3,.6,g);ell(.26,.5,.26,B,s*.95,-.1,.2,g);ell(.3,.3,.3,B,s*.45,-1.0,.3,g)}ell(.3,.22,.2,L,0,1.1,.62,g);ell(.1,.07,.06,0x14100e,0,1.2,.8,g);return g};
const bear=mkBear();
const curt=[-1,1].map(s=>{const g=group(town);box(7.4,13,.7,0xb0102a,.2,0,6.5,0,g);for(let i=-3;i<=3;i++)box(.5,13,.9,0x8a0a20,.2,i*1.0,6.5,.1,g);return g});
const rod=box(18,.5,.6,gold,.1,0,13.2,0,town);
// Kaffee
const cup=group(town);cyl(2.1,1.7,4.2,0xffffff,0,2.1,0,cup,32);cyl(2.14,1.74,1.6,0x1fa05a,0,2.1,0,cup,32);torus(1.1,.3,0xffffff,2.4,2.2,0,cup).rotation.z=Math.PI/2;cyl(1.95,1.95,.12,0x5a2e12,0,4.2,0,cup,32);
const mini=()=>{const g=group();cyl(.5,.38,.9,0xffffff,0,0,0,g,14);cyl(.52,.4,.35,0x1fa05a,0,0,0,g,14);return g};
const minis=Array.from({length:5},()=>mini());
const hands=[hero,npcs[0],npcs[1],npcs[2],npcs[3]];hands.forEach((c,i)=>{minis[i].position.set(0,-2.3,.45);c.aR.add(minis[i])});
const tower=group(town);for(let i=0;i<10;i++){cyl(.8,.62,1.0,0xffffff,0,.5+i*.82,0,tower,18);cyl(.82,.64,.4,0x1fa05a,0,.5+i*.82,0,tower,18)}
// Pinsel + Torte
const brush=group(town);cyl(.14,.18,3.6,0xe8a820,0,1.8,0,brush,10);cyl(.24,.24,.8,0xb0b8c8,0,3.8,0,brush,10);ell(.34,.8,.34,0x14100e,0,4.5,0,brush);brush.scale.setScalar(.42);brush.position.set(0,-2.3,.5);brush.rotation.set(0,0,-Math.PI/2);teacher.aL.add(brush);
const pie=group(town);cyl(1.8,1.6,.6,0xd8a050,0,0,0,pie,28);ell(1.7,.42,1.7,0xffffff,0,.35,0,pie);ell(.35,.35,.35,0xe0102a,.3,.7,.1,pie);for(let i=0;i<8;i++){const a=i/8*6.28;ell(.34,.3,.34,0xfffaf2,Math.cos(a)*1.3,.5,Math.sin(a)*1.3,pie)}
const creamC=0xfff6ee;const pieDrip=group(town);for(let i=0;i<9;i++){const x=(i-4)*.34,ln=.5+hash(i,3)*1.2;cap(.17,ln,creamC,x,-ln*.5,hash(i,4)*.3,pieDrip)}ell(1.5,1.2,.5,creamC,0,.3,0,pieDrip);
const blobs=Array.from({length:22},(_,i)=>ell(.2+hash(i,1)*.22,.2+hash(i,1)*.22,.2,creamC,0,0,0,town));
const phone=box(.95,1.75,.16,0x111118,.12,0,-2.3,.35,hero.aR);{const t=canvasTex(128,256,x=>{x.fillStyle='#ff1430';x.fillRect(0,0,128,256);x.fillStyle='#fff';x.font='48px LG';x.textAlign='center';x.save();x.translate(64,128);x.rotate(Math.PI);x.fillText('LIVE',0,16);x.restore()});for(const s of[-1,1]){const q=new THREE.Mesh(new THREE.PlaneGeometry(.82,1.6),new THREE.MeshBasicMaterial({map:t}));q.position.z=s*.09;if(s<0)q.rotation.y=Math.PI;phone.add(q)}}
const conf=Array.from({length:110},(_,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(.5,.3),new THREE.MeshBasicMaterial({color:[0xff2f6a,0x20c8ff,0xffd400,0x3cff7a,0xb060ff,0xffffff][i%6],side:THREE.DoubleSide}));town.add(m);return m});
const puffs=group(town);for(let i=0;i<22;i++)ell(1,1,1,new THREE.MeshStandardMaterial({color:0xf4f6fc,roughness:1}),0,0,0,puffs).castShadow=false;
const pl=[0,1,2].map(()=>new THREE.PointLight(0xffffff,0,40,1.4));pl.forEach(l=>town.add(l));
const cam=new THREE.PerspectiveCamera(48,1080/1920,.1,900);
const FXR=makeFX(town,cam,ALL.map(c=>c.g));
mirror(22,190,0,.06,-20,town,NIGHT?.1:.04);mirror(110,60,CX,.1,8,town,.14);mirror(120,60,HLX,.06,14,town,.1);mirror(80,56,DNX,.08,8,town,.16);mirror(110,60,SX,.06,14,town,.1);
const $=id=>document.getElementById(id);
const back=k=>{k=cl(k);const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
const Qd=[];
function bub(txt,x,y,u,rot=-5,fs=120){if(u<0)return;const b=$('bub');b.style.display='block';b.textContent=txt;b.style.fontSize=fs+'px';b.style.left=x+'px';b.style.top=y+'px';b.style.transform=`translate(-50%,-50%) rotate(${rot+Math.sin(u*9)*1.2}deg) scale(${back(u/.18)})`}
const RED=/^(sleeping|sleep|illegal|yawned|arrested|bed|coffee|cups|eyes|eyelids|cake|face|mayor|rule|who|snores|live|wake|waking|up|legal|naps|night|teddy|fine)$/i;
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
const bedsReset=()=>BEDS.forEach(b=>{b.visible=false;b.rotation.y=0;b.scale.setScalar(1);b.scale.y=1;b.position.set(0,0,0);b.userData.bl.position.set(0,0,0)});
const props=[ban,ban2,polCar,puffs,cup,tower,brush,pie,pieDrip,bear,...curt,rod,...BEDS,...blobs,...conf,...minis];
const lie=(c,bed,s,ox=2.9,oy=3.05,fa='sleep',dz=0)=>{sh(c,bed.position.x+ox*s,bed.position.y+oy*s,bed.position.z+dz,0,fa);c.g.rotation.z=Math.PI/2;c.pose(-.15,-.15,0,0,.14)};
const bedAt=(i,x,y,z,s=.85,ry=0)=>{const b=BEDS[i];b.visible=true;b.position.set(x,y,z);b.scale.setScalar(s);b.rotation.y=ry;return b};
const zz=(t,x,y,u,rot=-5,fs=110)=>bub(Math.floor(t*2.2)%3==0?'Z':Math.floor(t*2.2)%3==1?'ZZ':'ZZZ',x,y,u,rot,fs);
const crowd=(t,list,f='smile')=>list.forEach(([i,x,z,ry,fa],k)=>{const c=npcs[i];sh(c,x,0,z,ry,fa||f)});
window.renderFrame=t=>{
 $('bub').style.display='none';$('flash').style.opacity=0;lx.clearRect(0,0,1080,1920);
 ALL.forEach(c=>{c.rest();c.g.visible=false;c.g.scale.setScalar(1);c.g.rotation.set(0,0,0);c.body.position.y=0;c.body.rotation.set(0,0,0)});props.forEach(p=>p.visible=false);bedsReset();
 phone.visible=false;pl.forEach(l=>l.intensity=0);for(const p of PUD)if(p)p.visible=false;shake=0;fo=16;
 const cur=T.lines.filter(l=>S(l.id)-.08<=t).pop().id,u=t-S(cur),I=(k)=>t-W(cur,k);let ax=0,az=30;
 const nap=['e2','f','f2','h','m'].includes(cur);mCrown.visible=!nap;ncap.visible=nap;
 const siren=()=>{const f=Math.floor(t*7)%2;sir[0].scale.setScalar(f?1.1:.35);sir[1].scale.setScalar(f?.35:1.1);if(NIGHT){pl[0].color.set(0xff2030);pl[1].color.set(0x2060ff);pl[0].intensity=f?170:30;pl[1].intensity=f?30:170}};
 const glow=(x,y,z,c=0xff3060,i=22)=>{if(NIGHT){pl[2].color.set(c);pl[2].position.set(x,y,z);pl[2].intensity=i}};
 minis.forEach(m=>m.visible=false);
 if(cur==='hook'){const Z=30,b=I(5),k=I(3);fxWater(town,0,-4.5,Z+5,2.2);
  sh(hero,0,0,Z,-.1,b>0?'shock':'smile');walk(hero,t*9,.75);if(b>0){hero.pose(-2.5,-2.5,-.2,.2,.7);hero.body.position.y=.5*Math.max(0,1-b*4)}hero.head.rotation.x=b>0?-.12:0;
  ban.visible=true;const kk=cl(t/.28);ban.position.set(0,11.9+(1-back(kk))*3,Z-1.5);ban.rotation.y=-.1+Math.sin(t*2.4)*.13;ban.scale.setScalar(.95*(1+hit(k,.16,.25)+hit(b,.12,.25)));ban.userData.set(b+.06);
  sh(npcs[0],-6.6,0,Z-13+t*1.5,.3,b>0?'worry':'yawn');walk(npcs[0],t*8);sh(npcs[1],6.8,0,Z-17+t*1.5,-.3,b>0?'shock':'sleep');walk(npcs[1],t*8+1);npcs[1].head.rotation.z=.3;sh(npcs[2],-3.6,0,Z-30,.2,'worry');walk(npcs[2],t*7);
  shake=hit(b,.5,.4)+hit(t,.25,.25);const z=mix(16,13.4,sm(t/2.4))-hit(b,1.6,.3);C(1.4-t*.25,3.8,Z+z,0,7.3,Z,60,t);flash(b,'#ff2030',.2);burst(b,540,560,560)}
 else if(cur==='a'){const Z=30,y0=I(3),ar=I(4),bd=I(5),sc=.78;
  const q=cl((y0-.1)/.42),st=Math.min(1,Math.max(0,1-Math.abs(0)));
  const lift=ar>.12?2.3*sm((ar-.12)/.35):0,carry=bd>-.2?sm((bd+.2)/1.1):0,bx=-.2+carry*11;
  if(y0<-.1){sh(man,mix(-3.6,-.4,cl((t-S('a'))/.7)),0,Z,1.35,'smile');walk(man,t*13,.9);C(-.4,4.6,Z+17,0,4.6,Z,56,t)}
  else{
   const b=bedAt(1,bx,lift,Z,sc);b.visible=q>0;b.scale.setScalar(sc*back(cl((y0-.1)/.25)));
   if(q<1){sh(man,-.4,0,Z,.05,'yawn');man.pose(-2.7,-2.7,0,0,.5+Math.sin(t*10)*.05);man.g.rotation.z=q*Math.PI/2*q;man.g.position.x+=q*1.6;man.g.position.y=q*2.2}
   else lie(man,b,sc,2.9,3.05,'sleep');
   const cx=ar>-.3?sm((ar+.3)/.55):0;for(const s of[0,1]){const e=s?1:-1;sh(cops[s],mix(e*17,bx+e*3.95,cx),lift*.0,Z-.2,s?-1.4:1.4,'angry');cops[s].pose(-1.55,-1.55,Math.sin(t*17)*.9*(1-cx),-Math.sin(t*17)*.9*(1-cx),.1);cops[s].g.position.y=lift*.7;if(cx>=1&&bd>-.2)walk(cops[s],t*14,.6),cops[s].pose(-1.55,-1.55,Math.sin(t*14)*.6,-Math.sin(t*14)*.6,.1)}
   if(ar>-.3){polCar.visible=true;polCar.position.set(mix(26,15,sm((ar+.3)/1.5)),0,Z-9);polCar.rotation.y=-.9;siren()}
   shake=hit(ar,.4,.3);burst(ar,540,760,420);if(ar>=0)bub('ARRESTED!',540,440,ar,-6,128);if(q>=1&&ar<0&&0)zz(t,700,600,0);
   C(-.3+carry*3.2,4.8,Z+mix(21,23,sm(u/2.6)),carry*5.2,4.0,Z,56,t)}}
 else if(cur==='b'){const Z=-28,dk=I(2),tn=I(4);az=Z;
  cup.visible=true;cup.position.set(0,0+Math.max(0,Math.sin(t*20))*.2,Z-3);cup.scale.setScalar(1.7);cup.rotation.y=.4+Math.sin(t*3)*.1;
  const J=(c,i)=>{c.g.position.x+=Math.sin(t*75+i*2)*.14;c.body.position.y+=Math.abs(Math.sin(t*38+i))*.28};
  [[hero,-3.6,4.6,.4,0],[npcs[0],-7.2,1.6,.5,1],[npcs[1],7.4,.6,-.5,2],[npcs[2],-9.4,-3,.5,3],[npcs[3],1.6,7.0,.1,4]].forEach(([c,x,dz,ry,i])=>{sh(c,x,0,Z+dz,ry,dk>0?'shock':'smile');c.pose(-.2,-2.0+Math.sin(t*9+i)*.35,0,0,.15);minis[i].visible=true;J(c,i)});
  if(tn>-.1){tower.visible=true;tower.position.set(4.4,0,Z+2.8);tower.rotation.z=Math.sin(t*9)*.07+Math.sin(t*23)*.02}
  shake=hit(dk,.5,.4)+(tn>0?.25:0);if(tn>=0)bub('10 CUPS!',720,520,tn,5,112);else if(dk>=0)bub('COFFEE!',420,500,dk,-5,120);
  C(-.6,5.2,Z+mix(24,21,sm(u/3)),0,5.0,Z,56,t)}
 else if(cur==='c'){ax=CX;az=9;const z=9,pt=I(2),op=I(4),X=CX+2.1;
  sh(teacher,X,0,z,-.2,op>-.05?'paint':'sleep');teacher.head.rotation.z=.12+Math.sin(t*3)*.05;teacher.pose(pt>-.1&&I(7)<.9?-2.45:-.3,.1,0,0,.2);breathe(teacher,t);
  brush.visible=pt>-.15&&I(7)<.9;if(brush.visible)brush.rotation.set(0,Math.sin(t*16)*.25,-Math.PI/2+Math.sin(t*13)*.12);
  sh(hero,CX-2.5,0,z+1.2,.6,op>0?'shock':'smile');hero.pose(-.3,-.3,0,0,.2);breathe(hero,t);
  [[-8.4],[-2.8],[2.8],[8.4]].forEach(([x],i)=>{const c=npcs[i+5];sh(c,CX+x,0,3.6,-x*.03,op>0?'shock':'smile');c.pose(-.3,-.3,-1.5,-1.5,.15);c.body.position.y=-.3});
  shake=hit(op,.45,.35);flash(op,'#fff',.14);if(op>=.25)zz(t,700,430,op-.25,-6,130);
  C(CX-.4+Math.sin(u)*.2,5.0,z+mix(15.5,12.2,sm(u/2.6)),CX+.9,5.6,z,mix(58,50,sm(u/2.6)),t)}
 else if(cur==='d'){ax=DNX;az=8;const z=8,im=I(6),fl=I(3),X=DNX-1.6;const on=im>=0,q=cl((im+.5)/.5),pf=cl(fl/.5);
  sh(hero,X,0,z,.25,on?'shock':'smile');hero.pose(on?.35:-.4,on?.35:-.4,0,0,on?.7:.15);if(on)hero.body.scale.y=1-hit(im,.25,.3);breathe(hero,t);
  const wx=fl<0?mix(DNX+8,DNX+2.0,sm((u+.05)/.9)):DNX+2.0;sh(waiter,wx,0,z-.3,-.95,'sleep');waiter.pose(-1.55,-1.55,Math.sin(t*10)*.5*(fl<0?1:.2),-Math.sin(t*10)*.5*(fl<0?1:.2),.08);waiter.body.rotation.x=.08;waiter.head.rotation.z=.2+Math.sin(t*4)*.08;if(fl>=.1)zz(t,820,500,fl-.1,6,100);
  pie.visible=true;const hx=X;if(fl<0){pie.position.set(wx-1.7,4.6,z+.8);pie.rotation.set(0,0,0)}else if(!on){const k=cl((im+.5)/.5);pie.position.set(mix(wx-1.7,hx,k),mix(4.6,5.7,Math.sin(k*1.4))+Math.sin(k*3.14)*1.2,mix(z+.8,z+1.2,k));pie.rotation.set(k*1.57,0,k*3)}else{pie.position.set(hx+hit(im,.1,.2),5.5-hit(im,.4,.3),z+1.25);pie.rotation.set(1.57,0,.3);pieDrip.visible=true;pieDrip.position.set(hx,5.0+Math.min(0,-im*.3),z+1.5)}
  blobs.forEach((b,i)=>{if(!on||im>1)return;b.visible=true;const a=hash(i,2)*6.28,v=3+hash(i,3)*6;b.position.set(hx+Math.cos(a)*v*im,Math.max(.2,5.6+(5+hash(i,4)*6)*im-16*im*im),z+Math.sin(a)*v*im*.7)});
  sh(npcs[4],DNX-6.5,0,0,.5,on?'shock':'smile');sh(npcs[7],DNX+6.8,0,-.5,-.5,on?'shock':'smile');if(on){npcs[4].pose(-2.5,-2.5,0,0,.3);npcs[7].pose(-2.5,-2.5,0,0,.3)}
  shake=hit(im,.6,.4);flash(im,'#fff4f8',.18);burst(im,540,800,520);
  if(on)C(X+.6,5.2,z+12.4-im*.6,X+.5,5.8,z,50,t);else C(DNX+.5,4.6,z+mix(17.6,15.6,sm(u/2)),DNX+.4,5.8,z,56,t)}
 else if(cur==='e'){const Z=30;fxWater(town,0,3.6,Z+4.5,2);sh(hero,0,0,Z,-.12,'worry');hero.pose(.1,-2.35+Math.sin(t*14)*.12,0,0,.08);hero.head.rotation.z=.16+Math.sin(t*3)*.05;ban.visible=true;ban.position.set(0,11.7,Z-3);ban.scale.setScalar(.95+hit(I(4),.14,.25));ban.rotation.y=Math.sin(t*2)*.15;ban.userData.set(9);glow(0,8.6,Z+4);sh(npcs[1],-6.8,0,Z-14,.3,'yawn');sh(npcs[2],7,0,Z-13,-.3,'sleep');npcs[2].head.rotation.z=.25;breathe(npcs[1],t);breathe(npcs[2],t,2);if(I(1)>=0)bub('WHO?!',830,840,I(1),7,130);C(1-u*.5,4.2,Z+14.6-u*1.1,0,7.0,Z,60,t)}
 else if(cur==='e2'){ax=HLX;az=12;const z=13,v=u+.12,p=v*9,x=HLX+mix(-5,2.6,cl(v/2.2));
  sh(mayor,x+1.6,0,z-1,1.05+Math.sin(v*3)*.5,'worry');mayor.pose(-1.3,-.9,-Math.max(0,Math.sin(p))*1.1,-Math.max(0,-Math.sin(p))*1.1,.1);mayor.body.position.y=Math.abs(Math.cos(p))*.3;mayor.body.rotation.x=.12;mayor.head.rotation.y=Math.sin(v*5)*.7;
  curt.forEach((c,i)=>{c.visible=true;c.position.set(HLX+2.2+(i?3.7:-3.7),0,10)});rod.visible=true;rod.position.set(HLX+2.2,0,10);
  sh(hero,HLX-3.6+Math.sin(v*2.4)*.3,0,z+7,-.5,'shock');hero.pose(-.3,-.5,0,0,.1);hero.head.rotation.y=.9*sm(v*2)-.2;bub('SHHH...',270,800,v-.8,-6,100);glow(x,7,z+6,0xffd890,14);C(HLX-1.4+v*.4,4.8,z+20.5,HLX+.2,6.8,z-4,58,t);fo=22;flash(v,'#2a0a5a',.25)}
 else if(cur==='f'){ax=HLX;az=8;const lk=I(5),bb=I(9),z=13,BZ=6.5;const open=cl(lk/.5);const BX=HLX+2.2;
  rod.visible=true;rod.position.set(BX,0,10);curt.forEach((c,i)=>{c.visible=true;c.position.set(BX+(i?1:-1)*mix(3.7,10.8,sm(open)),0,10)});
  const b=bedAt(0,BX,0,BZ,.88);b.visible=lk>-.15;
  if(lk<-.1){const x=mix(HLX+5.2,BX+.8,cl(u/2.2));if(I(3)<0){sh(mayor,x,0,z,Math.PI-.7,'smug');mayor.pose(-1.3,-.9,Math.sin(t*9)*1.0,-Math.sin(t*9)*1.0,.1);mayor.body.position.y=Math.abs(Math.cos(t*9))*.3;mayor.head.rotation.y=Math.sin(t*5)*.7}
   sh(hero,HLX-3.4+Math.sin(t*2.4)*.3,0,z+7,-.45,'shock');hero.pose(-.3,-.5,0,0,.1);hero.head.rotation.y=I(3)>=0?.9:.5;bub('SHHH...',270,820,u-.1,-6,100);glow(HLX+2,7,z+4,0xffd890,14);C(HLX-.4,4.8,z+mix(21,19.5,sm(u/2.6)),HLX+1.4,6.0,z-6,56,t);fo=22}
  else{lie(mayor,b,.88,2.9,3.05,'sleep');mayor.head.rotation.z=Math.sin(t*3)*.04;b.scale.y=.88*(1+Math.sin(t*3.2)*.012);
   sh(hero,BX-5.6,0,BZ+10.5,-.45,'shock');hero.pose(-.3,-.5,0,0,.1);hero.head.rotation.y=.7;
   zz(t,760,420,lk+.1,-5,120);glow(BX,8,BZ,0xffc070,12);shake=hit(lk,.5,.4);flash(lk,'#fff',.16);
   C(BX-.3,4.3,BZ+mix(18.5,mix(17.5,14.5,cl(bb)),1),BX-.5,3.5,BZ,mix(54,50,cl(bb)),t);fo=17}}
 else if(cur==='f2'){ax=HLX;az=8;const sn=I(7),BX=HLX+2.2,BZ=6.5;rod.visible=true;rod.position.set(BX,0,10);curt.forEach((c,i)=>{c.visible=true;c.position.set(BX+(i?1:-1)*10.8,0,10)});
  const b=bedAt(0,BX,0,BZ,.88);lie(mayor,b,.88,2.9,3.05,'sleep');mayor.head.rotation.z=Math.sin(t*3)*.05;const sw=sn>0?1:.35;b.scale.y=.88*(1+Math.sin(t*(sn>0?14:3.2))*.012*sw);
  bear.visible=true;const hg=cl((I(1)+.1)/.4);bear.position.set(BX+.4,3.95+(1-hg)*2+Math.sin(t*3.2)*.06,BZ+1.7);bear.scale.setScalar(.95);bear.rotation.set(-.1,-.1,.35);
  if(sn>=0){shake=.2+hit(sn,.4,.3);bub('ZZZZZ!',540,430,sn,-6,170)}else if(I(5)>=0)zz(t,760,420,I(5),-5,120);
  glow(BX,8,BZ,0xffc070,12);C(BX-1.4+Math.sin(t*.8)*.2,4.9,BZ+mix(14.5,11.6,sm(u/3.4)),BX-1.5,4.2,BZ,mix(52,46,sm(u/3.4)),t);fo=11}
 else if(cur==='g'){ax=SX;az=8;const z=13,lv=I(7);phone.visible=true;
  sh(hero,SX,0,z,.12,lv>-.05?'yell':'angry');const q=back(cl((I(4)+.1)/.3));hero.pose(.1,mix(-.3,-2.35,q),0,0,.2);breathe(hero,t);glow(SX+2,8,z+4,0xff4060,40);
  if(lv>=0){bub('● LIVE',360,470,lv,-6,140);$('bub').style.background='#ff1430';$('bub').style.color='#fff'}shake=hit(lv,.35,.3);
  C(SX+.6,5.0,z+12.6-u*1.2,SX+.5,6.4,z,52,t);fo=12;crowd(t,[[0,SX-8,3,.3,'shock'],[1,SX+8.5,2,-.3,'shock']])}
 else if(cur==='h'){ax=HLX;az=14;const BX=HLX,z=6,w1=I(0),w2=I(3);
  rod.visible=false;const b=bedAt(0,BX,0,z,.95);lie(mayor,b,.95,2.9,3.05,'sleep');b.scale.y=.95*(1+Math.sin(t*3.2)*.012);
  [[teacher,-7.4,6.5,.6],[man,7.6,6.5,-.6],[npcs[1],-9.6,2,.5],[npcs[3],9.8,2,-.5],[npcs[4],-5.2,-3,.3],[npcs[7],5.6,-3,-.3],[npcs[5],-11.6,-3,.7],[npcs[8],11.8,-3,-.7]].forEach(([c,x,q,r],i)=>{sh(c,BX+x,0,z+q+4,r,w2>-.1||w1>0?'yell':'worry');const w=Math.abs(Math.sin(t*9.6+i));c.pose(-2.4-w*.4,i%2?-2.4-w*.4:-.2,0,0,.15);c.body.position.y=w2>-.1?w*.7:w*.35});
  sh(hero,BX-6.6,0,z+8,.5,'yell');phone.visible=true;hero.pose(.2,-2.4+Math.sin(t*13)*.08,0,0,.2);
  const k=w2>=0?w2:w1;bub(w2>=0?'WAKE UP!!':'WAKE UP!',540,w2>=0?520:470,k,w2>=0?4:-5,w2>=0?170:150);shake=hit(k,.4,.3)+(w2>=0?.25:0);flash(k,'#fff',.12);
  glow(BX,9,z+4,0xffc070,14);C(BX+.3,5.4,z+mix(24,21.5,sm(u/2.4)),BX,4.8,z,54,t)}
 else if(cur==='m'){ax=HLX;az=14;const BX=HLX,z=6,up=cl(I(0)/.4);
  const b=bedAt(0,BX,0,z,.95);
  if(up<=0)lie(mayor,b,.95,2.9,3.05,'sleep');else{sh(mayor,BX+.2*up,1.5-.2*(1-up),z,.0,I(1)>0?'worry':'shock');mayor.g.rotation.z=(1-sm(up))*Math.PI/2;mayor.pose(-.6,-.6,0,0,.5);mayor.head.rotation.z=Math.sin(t*5)*.12}
  if(up>0){mayor.g.position.x=BX+2.9*.95*(1-sm(up));mayor.g.position.y=mix(3.05*.95,1.5,sm(up))}
  bear.visible=true;const bt=I(0);bear.position.set(BX-.6+bt*3,bt<0?3.9:3.9+bt*9-bt*bt*9,z+1.6-bt*2);bear.scale.setScalar(1.25);bear.rotation.set(bt*5,0,.5+bt*7);
  [[teacher,-7.4,6.5,.6],[man,7.6,6.5,-.6],[npcs[1],-9.6,2,.5],[npcs[3],9.8,2,-.5],[npcs[4],-5.2,-3,.3],[npcs[7],5.6,-3,-.3]].forEach(([c,x,q,r],i)=>{sh(c,BX+x,0,z+q+4,r,I(2)>-.3?'yell':'smile');jump(c,t,i,.5)});
  sh(hero,BX-6.6,0,z+8,.5,'happy');phone.visible=true;hero.pose(.2,-2.4,0,0,.2);
  if(I(2)>=0)bub('WHO WOKE ME UP?',540,520,I(2),-4,86);else if(I(1)>=0)bub('WHAT?!',720,470,I(1),5,140);else if(I(0)>=0)bub('HUH?',380,470,I(0),-6,150);
  shake=hit(I(0),.5,.35);flash(I(0),'#fff',.14);glow(BX,9,z+4,0xffc070,14);C(BX+.4,5.2,z+mix(21.5,19,sm(u/2.6)),BX+.2,5.0,z,52,t)}
 else if(cur==='i'){const Z=30,lg=I(2),ev=I(4);confetti(Math.max(0,lg)+.0,0,Z-1,12);
  ban.visible=true;ban.position.set(0,11.9,Z-3);ban.rotation.y=Math.sin(t*3)*.15;ban.scale.setScalar(.95+hit(I(2),.18,.3));ban.userData.set(9);if(lg>0){const b=ban.userData.bar,q=lg;b.position.set(q*7,-q*q*16+q*5,.4+q*7);b.rotation.z=-.72-q*9;burst(q,540,560,560)}
  [[1,-7.4,-3,0,'sleep'],[2,7.8,-4,0,'sleep'],[3,-5.8,-11,0,'sleep'],[4,6.4,-11,0,'sleep']].forEach(([bi,x,dz],k)=>{const q=back(cl((ev-k*.12)/.2));const b=bedAt(bi,x,0,Z+dz,.6*q,0);b.visible=ev>k*.12;const o=npcs[[0,1,2,6][k]];lie(o,b,.6*q,2.9,3.05,'sleep');o.g.scale.setScalar(.62*q)});
  sh(hero,0,0,Z,-.1,ev>.45?'sleep':'happy');if(ev>.45){const b=bedAt(5,0,0,Z+2,.7);lie(hero,b,.7,2.9,3.05,'sleep');hero.g.scale.setScalar(.72)}else jump(hero,t);
  glow(0,8.6,Z+4,0xffd060,30);if(ev>.2)zz(t,740,880,ev-.2,-5,100);C(1.2,4.8,Z+mix(18.4,17,sm(u/2.8)),0,6.0,Z,60,t)}
 else if(cur==='j'){const Z=30,tk=I(2),gn=I(5);
  const b=bedAt(5,0,0,Z,.95);const tuck=sm(cl((tk+.1)/.5));b.userData.bl.position.set(-1.0*(1-tuck)*0-0,0,0);b.userData.bl.scale.set(1,1,1);
  lie(hero,b,.95,2.9,3.05,gn>0?'sleep':'happy');hero.g.position.y+=.0;
  sh(gran,-6.2,0,Z+1.4,.7,'smile');gran.pose(tk>-.1?-1.5:-.3,tk>-.1?-1.2:-.3,0,0,.2);breathe(gran,t);sh(npcs[3],6.6,0,Z+1.2,-.7,'smile');npcs[3].pose(-1.3,-1.5,0,0,.2);breathe(npcs[3],t,1);
  [[0,-9,-5],[1,9.4,-6],[2,-4,-9],[6,4.6,-9]].forEach(([i,x,dz],k)=>{sh(npcs[i],x,0,Z+dz,-x*.05,'smile');npcs[i].pose(-.3,gn>0?-2.4:-.3,0,0,.15);breathe(npcs[i],t,k)});
  confetti(u+1.2,0,Z-3,10);if(gn>=0)bub('GOOD NIGHT',540,500,gn,-4,132);glow(0,8.6,Z+4,0xffd060,24);C(-.4,5.2,Z+mix(18.5,16.5,sm(u/2.4)),0,3.8,Z,56,t)}
 else if(cur==='l'){const Z=30,mx=mix(7.6,2.4,sm(u/1.6));
  const b=bedAt(5,-1.4,0,Z,.9);lie(hero,b,.9,2.9,3.05,'sleep');
  sh(mayor,mx,0,Z+1.5,-1.5,'smug');mayor.pose(-.35,-.35,Math.sin(t*9)*.9,-Math.sin(t*9)*.9,.2);mayor.body.position.y=Math.abs(Math.cos(t*9))*.3;if(mx<4)mayor.pose(-.35,-.35,0,0,.2);
  sh(cops[0],mx+4.2,0,Z-1.5,-1.4,'angry');walk(cops[0],t*12);sh(cops[1],mx+6.6,0,Z-.2,-1.4,'angry');walk(cops[1],t*12+1);
  sh(gran,-7.4,0,Z-2,.5,'shock');gran.pose(-2.4,-2.4,0,0,.3);sh(npcs[3],-9.6,0,Z-1.4,.5,'shock');npcs[3].pose(-2.4,-2.4,0,0,.3);
  zz(t,330,820,u,-5,100);glow(0,8.6,Z+4,0xffd060,18);C(1.0,4.6,Z+mix(18,15.6,sm(u/1.7)),1.2,4.6,Z,58,t)}
 else{const Z=30,b=I(8);ban2.visible=true;const k0=cl((u+.05)/.25);ban2.position.set(0,12.4+(1-back(k0))*6,Z-1.5);ban2.rotation.y=.08+Math.sin(t*2.5)*.12;ban2.scale.setScalar(.95+hit(I(1),.12,.25)+hit(b,.14,.25));ban2.userData.set(b+.06);
  sh(mayor,-3.6,0,Z,.25,'smug');mayor.pose(-.2,-2.7+Math.sin(t*10)*.1,0,0,.2);mayor.head.rotation.z=Math.sin(t*4)*.08;
  const bd=bedAt(5,2.6,0,Z+1.8,.62,-.25);const aw=sm(cl(I(0)/.5));if(aw<.5)lie(hero,bd,.62,2.9,3.05,'sleep');else{sh(hero,2.3,1.0,Z+1.8,-.3,'shock');hero.pose(-1.0,-1.0,0,0,-.05)}hero.g.scale.setScalar(.8);if(b>0)hero.body.position.y+=hit(b,.7,.3);
  sh(npcs[1],-7.4,0,Z-12,.3,'shock');sh(npcs[2],7,0,Z-13,-.3,'worry');breathe(npcs[1],t);if(b>0){sh(cops[0],5.8,0,Z-3.2,-.6,'angry');cops[0].pose(-1.5,-1.5,0,0,.1)}
  glow(0,8.6,Z+4);shake=hit(b,.6,.4);flash(b,'#ff2030',.2);burst(b,540,560,560);C(-.8,3.8,Z+mix(16,14.4,sm(u/3.4))-hit(b,1.4,.3),0,7.6,Z,58,t)}
 if(cur!=='g'||!$('bub').textContent.includes('LIVE')){$('bub').style.background='#fff';$('bub').style.color='#111'}
 caption(t);const d=town.userData.sun;d.position.set(ax+(NIGHT?-22:24),NIGHT?40:46,az+(NIGHT?46:42));d.target.position.set(ax,0,az);d.target.updateMatrixWorld();
 if(FXR.u&&FXR.u.focus)FXR.u.focus.value=fo;FXR.render(t)};
window.renderFrame(NIGHT?S('e2')+1:1);window.ready=1;

// Aufstellung zum Pruefen
window.LU={hero,mayor,teacher,man,gran,waiter,cop0:cops[0],cop1:cops[1],...Object.fromEntries(npcs.map((c,i)=>['n'+i,c]))};
window.lineup=(L,c,X=0,Z=30)=>{ALL.forEach(c=>{c.rest();c.g.visible=false;c.g.scale.setScalar(1);c.g.rotation.set(0,0,0);c.body.position.y=0});props.forEach(p=>p.visible=false);phone.visible=false;pl.forEach(l=>l.intensity=0);['bub','flash'].forEach(i=>$(i).style.display='none');$('cap').textContent='';lx.clearRect(0,0,1080,1920);shake=0;
 for(const[n,f,x,r,z=0,P=[-.1,-.1,0,0,.08],y=0]of L){const q=LU[n];sh(q,X+x,y,Z+z,r,f);q.pose(...P)}
 C(X+c[0],c[1],Z+c[2],X+c[3],c[4],Z+(c[6]||0),c[5],0);const d=town.userData.sun;d.position.set(X+(NIGHT?-22:24),NIGHT?40:46,Z+(NIGHT?46:42));d.target.position.set(X,0,Z);d.target.updateMatrixWorld();if(FXR.u&&FXR.u.focus)FXR.u.focus.value=c[2];FXR.render(1)};
