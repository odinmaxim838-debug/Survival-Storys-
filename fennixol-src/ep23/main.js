const T=window.TIMING,L=Object.fromEntries(T.lines.map(l=>[l.id,l]));
const S=i=>L[i].start,W=(i,k)=>L[i].words[k].s;
seed=23;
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
 const t=canvasTex(1024,1024,x=>{x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.font=(lines.length>1?250:(lines[0].length>4?235:300))+'px LG';const Y=i=>540+(i-(lines.length-1)/2)*250;
  if(NIGHT){const g=x.createRadialGradient(512,512,60,512,512,500);g.addColorStop(0,'#3a0a5a');g.addColorStop(1,'#12062a');x.fillStyle=g}else x.fillStyle='#fff';x.beginPath();x.arc(512,512,500,0,7);x.fill();
  lines.forEach((s,i)=>{if(NIGHT){x.shadowColor='#ffb000';x.shadowBlur=60;x.lineWidth=26;x.strokeStyle='#ff9a00';x.strokeText(s,512,Y(i));x.shadowBlur=0;x.fillStyle='#fff6c0'}else{x.lineWidth=50;x.strokeStyle='#16121e';x.strokeText(s,512,Y(i));x.fillStyle='#ffc400'}x.fillText(s,512,Y(i))})});
 const d=new THREE.Mesh(new THREE.CircleGeometry(4,64),new THREE.MeshBasicMaterial({map:t,transparent:true}));ban.add(d);const bk=new THREE.Mesh(new THREE.CylinderGeometry(4,4,.2,48),M(0xd8d8e0));bk.rotation.x=Math.PI/2;bk.position.z=-.16;ban.add(bk);
 const mk=()=>NIGHT?new THREE.MeshStandardMaterial({color:0xf00018,emissive:0xff0010,emissiveIntensity:.5,roughness:.3}):new THREE.MeshPhysicalMaterial({color:0xf00a18,roughness:.25,clearcoat:.8});const red=mk();
 const r=new THREE.Mesh(new THREE.TorusGeometry(4.05,.52,20,80),red);r.castShadow=true;ban.add(r);
 const b=new THREE.Mesh(new RoundedBoxGeometry(8,.78,.5,4,.2),red);b.castShadow=true;ban.add(b);
 ban.userData={red,bar:b,set(u){b.visible=u>0;const k=cl(u/.13);b.scale.setScalar(mix(2.6,1,k*k));b.rotation.z=-.72+(1-k)*.9;b.position.set(0,0,.35+(1-k)*5)}};return ban};
const ban=mkBan(['DANCE']),ban2=mkBan(['CLAP']);
// ---------- Requisiten STOP
const polCar=car(0xffffff);box(4.06,.7,3,0x16309a,.1,0,1.5,0,polCar);town.add(polCar);const sir=[ell(.6,.4,.5,BAS(0xff1a1a),-.8,3.5,-.3,polCar),ell(.6,.4,.5,BAS(0x1a5aff),.8,3.5,-.3,polCar)];
const carA=car(0xff2030),carB=car(0x00b8e8);town.add(carA,carB);
const chalk=group(town);for(let i=0;i<9;i++)ell(.25,.25,.25,0xffffff,0,0,0,chalk);
// Burger (in der Hand)
const burger=group(town);cyl(.62,.62,.28,0xe8a850,0,.3,0,burger,22);cyl(.66,.66,.22,0x5a2a14,0,.05,0,burger,22);cyl(.7,.7,.1,0x3cc248,0,-.12,0,burger,22);cyl(.62,.62,.3,0xe8a850,0,-.3,0,burger,22);
const crumbs=Array.from({length:14},(_,i)=>ell(.12,.12,.12,0xe8a850,0,0,0,town));
// Eis-Wagen
const cart=group(town);box(7,3.4,4,0xff7ac8,.3,0,1.9,0,cart);box(7.6,.5,4.6,0xffffff,.15,0,3.8,0,cart);cyl(.12,.12,6.6,0xdddddd,-3,7,-1.6,cart,8);cyl(.12,.12,6.6,0xdddddd,3,7,-1.6,cart,8);box(8.4,.5,5.4,0xffe100,.15,0,10.3,-.8,cart);for(let i=0;i<5;i++)box(1.7,.5,5.4,i%2?0xffffff:0xe8261c,.1,-3.4+i*1.7,10.5,-.8,cart);
const bigCone=group(cart,0,6.2,2.4);cyl(.9,.1,2.6,0xe8a850,0,.6,0,bigCone,16);ell(1.15,1.05,1.15,0xff7ac8,0,2.2,0,bigCone);ell(.95,.9,.95,0xfff2d0,0,3.2,0,bigCone);ell(.3,.3,.3,0xe8261c,0,4.1,0,bigCone);
// Tablett im Diner
const tray=group(town);cyl(1.5,1.5,.14,0xc8d0dc,0,0,0,tray,28);{const h=new THREE.Mesh(new THREE.SphereGeometry(.9,24,12,0,6.3,0,Math.PI*.5),new THREE.MeshPhysicalMaterial({color:0xf01c3c,roughness:.25,clearcoat:.7,side:THREE.DoubleSide}));h.position.y=.1;h.castShadow=true;tray.add(h)}cyl(.55,.6,.14,0xffa020,0,.9,0,tray,18);
// Batterie
const bat=group(town);cyl(3.5,3.5,11.5,0x2a3040,0,5.75,0,bat,40);cyl(1.2,1.2,1.3,0xc8d0dc,0,12.2,0,bat,24);torus(3.5,.3,0xc8d0dc,0,.3,0,bat).rotation.x=Math.PI/2;torus(3.5,.3,0xc8d0dc,0,11.4,0,bat).rotation.x=Math.PI/2;
const bars=[0,1,2,3,4].map(i=>{const m=new THREE.MeshBasicMaterial({color:0x44ff77});const b=new THREE.Mesh(new RoundedBoxGeometry(5.2,1.1,.5,3,.2),m);b.position.set(0,1.6+i*1.5,3.3);b.rotation.x=0;bat.add(b);return b});
{const t=canvasTex(512,256,x=>{x.fillStyle='#10131d';x.fillRect(0,0,512,256);x.fillStyle='#ffe100';x.font='86px LG';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.font='62px LG';x.fillText('POWERED BY',256,80);x.fillStyle='#ffe100';x.font='92px LG';x.fillText('YOUR STEPS',256,176)});const q=new THREE.Mesh(new THREE.PlaneGeometry(5.6,2.8),new THREE.MeshBasicMaterial({map:t}));q.position.set(0,10.1,3.55);bat.add(q);bat.userData.q=q}
const bolt=group(bat,0,5.2,3.7);{const sh2=new THREE.Shape();sh2.moveTo(.6,1.6);sh2.lineTo(-.9,-.1);sh2.lineTo(-.1,-.1);sh2.lineTo(-.6,-1.7);sh2.lineTo(.9,.1);sh2.lineTo(.1,.1);sh2.closePath();const m=new THREE.Mesh(new THREE.ShapeGeometry(sh2),new THREE.MeshBasicMaterial({color:0xffe100}));m.scale.setScalar(1.15);bolt.add(m);bolt.visible=false}
const cabs=group(town,HLX+3,0,6.5);for(const[z,y]of[[0,.35],[1.6,.35]])tube([[-60,y,z+9],[-30,y,z+9.4],[-12,y,z+8],[-2,y,z+4.5],[3.5,y,z+1.2]],.3,0xffd400,cabs,60);
// Haengematte
const ham=group(town);for(const s of[-1,1]){cyl(.35,.35,7,0x8a5a30,s*6.4,3.5,0,ham,10)}ell(5.8,.22,1.5,0xff5a2a,0,2.9,0,ham);
const glass=group(town);cyl(.55,.3,1.3,0xffffff,0,.65,0,glass,14);cyl(.5,.5,.5,0xff8a1a,0,.8,0,glass,14);ell(.4,.2,.4,0xffe08a,0,1.5,0,glass);cyl(.05,.05,1.2,0xe8261c,.2,1.9,0,glass,6);
const conf=Array.from({length:110},(_,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(.5,.3),new THREE.MeshBasicMaterial({color:[0xff2f6a,0x20c8ff,0xffd400,0x3cff7a,0xb060ff,0xffffff][i%6],side:THREE.DoubleSide}));town.add(m);return m});
const pl=[0,1,2].map(()=>new THREE.PointLight(0xffffff,0,40,1.4));pl.forEach(l=>town.add(l));
const cam=new THREE.PerspectiveCamera(48,1080/1920,.1,900);
const FXR=makeFX(town,cam,ALL.map(c=>c.g));
mirror(22,190,0,.06,-20,town,NIGHT?.1:.04);mirror(110,60,CX,.1,8,town,.14);mirror(120,60,HLX,.06,14,town,.1);mirror(80,56,DNX,.08,8,town,.16);mirror(110,60,PX,.06,14,town,.1);
// ---------- Overlay
const $=id=>document.getElementById(id);
const back=k=>{k=cl(k);const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
const Qd=[];
function bub(txt,x,y,u,rot=-5,fs=120){if(u<0)return;const b=$('bub');b.style.display='block';b.textContent=txt;b.style.fontSize=fs+'px';b.style.left=x+'px';b.style.top=y+'px';b.style.transform=`translate(-50%,-50%) rotate(${rot+Math.sin(u*9)*1.2}deg) scale(${back(u/.18)})`}
const RED=/^(dancing|illegal|dance|banned|clapping|mayor|busted|cops|chased|cables|feet|disco|conga)$/i;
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
const jog=(c,t,ph=0,s=1,a=.9)=>{const w=Math.sin(t*15*s+ph);c.pose(-1.0+w*a,-1.0-w*a,-w*1.15,w*1.15,.18);c.body.position.y=Math.abs(w)*.42};
const statue=(c,ph=0)=>{c.pose(-1.55,-.35,-1.0,.8,.2);c.body.position.y=.3+ph*.1};
const dance=(c,t,ph=0,s=1)=>{const w=Math.sin(t*10*s+ph),j=Math.abs(Math.sin(t*5*s+ph));c.pose(-2.3+w*.8,-2.3-w*.8,w*.55,-w*.55,.5);c.body.position.y=j*.55;c.body.rotation.z=w*.1;c.head.rotation.z=-w*.12};
const flail=(c,t,ph=0)=>{c.pose(-1.0+Math.sin(t*13+ph)*1.5,-1.0+Math.cos(t*11+ph)*1.5,Math.sin(t*9+ph)*.9,Math.cos(t*9+1+ph)*.9,.55);c.body.position.y=Math.abs(Math.sin(t*6+ph))*.3;c.body.rotation.z=Math.sin(t*7+ph)*.22;c.head.rotation.z=Math.sin(t*9+ph)*.2};
const ball=group(town);{const m=new THREE.Mesh(new THREE.IcosahedronGeometry(2.2,1),new THREE.MeshStandardMaterial({color:0xf2f5ff,metalness:.25,roughness:.25,flatShading:true,emissive:0xa8b4e0,emissiveIntensity:.75}));m.castShadow=true;ball.add(m);cyl(.08,.08,8,0x888899,0,5.2,0,ball,6)}
const tv=group(town);box(7.6,5.4,1.2,0x15171f,.25,0,4.6,0,tv);box(.8,2.2,.8,0x15171f,.1,0,1.6,0,tv);box(3.4,.3,2.2,0x15171f,.1,0,.15,0,tv);{const t=canvasTex(512,384,x=>{x.fillStyle='#101a3a';x.fillRect(0,0,512,384);x.fillStyle='#ffe100';x.font='70px LG';x.textAlign='center';x.textBaseline='middle';x.fillText('DANCE',256,60);x.fillText('LESSON 1',256,135);x.fillStyle='#fff';x.strokeStyle='#fff';x.lineWidth=14;x.lineCap='round';x.beginPath();x.moveTo(256,225);x.lineTo(256,295);x.moveTo(256,245);x.lineTo(212,215);x.moveTo(256,245);x.lineTo(302,275);x.moveTo(256,295);x.lineTo(222,350);x.moveTo(256,295);x.lineTo(296,335);x.stroke();x.beginPath();x.arc(256,198,22,0,7);x.fill()});const q=new THREE.Mesh(new THREE.PlaneGeometry(6.9,4.7),new THREE.MeshBasicMaterial({map:t}));q.position.set(0,4.6,.64);tv.add(q)}
const mat=group(town);box(9,.25,9,0x20233a,.1,0,.12,0,mat);for(const[x,z,c]of[[-2.6,0,0xff3060],[2.6,0,0x30d0ff],[0,-2.6,0xffd400],[0,2.6,0x3cff7a]])box(2.6,.1,2.6,c,.1,x,.27,z,mat);
const props=[ball,tv,mat,ban,ban2,polCar,carA,carB,chalk,burger,...crumbs,cart,tray,bat,cabs,ham,glass,bolt,...conf];
const crowd=(t,list,f='smile')=>list.forEach(([i,x,z,ry,fa],k)=>{const c=npcs[i];sh(c,x,0,z,ry,fa||f)});
window.renderFrame=t=>{
 $('bub').style.display='none';$('flash').style.opacity=0;lx.clearRect(0,0,1080,1920);
 ALL.forEach(c=>{c.rest();c.g.visible=false;c.g.scale.setScalar(1);c.g.rotation.set(0,0,0);c.body.position.y=0;c.body.rotation.set(0,0,0)});props.forEach(p=>p.visible=false);burger.visible=false;pl.forEach(l=>l.intensity=0);for(const p of PUD)if(p)p.visible=false;shake=0;fo=16;
 const cur=T.lines.filter(l=>S(l.id)-.08<=t).pop().id,u=t-S(cur),I=(k)=>t-W(cur,k);let ax=0,az=30;
 const siren=()=>{const f=Math.floor(t*7)%2;sir[0].scale.setScalar(f?1.1:.35);sir[1].scale.setScalar(f?.35:1.1);if(NIGHT){pl[0].color.set(0xff2030);pl[1].color.set(0x2060ff);pl[0].intensity=f?170:30;pl[1].intensity=f?30:170}};
 const glow=(x,y,z,c=0xff3060,i=22)=>{if(NIGHT){pl[2].color.set(c);pl[2].position.set(x,y,z);pl[2].intensity=i}};
 const hamAt=(x,z)=>{ham.visible=true;ham.position.set(x,0,z);glass.visible=true;glass.position.set(x+7.6,0,z+.8)};
 const batAt=(x,z,fill)=>{bat.visible=true;bat.position.set(x,0,z);bars.forEach((b,i)=>{b.material.color.set(i<fill?0x44ff77:0x1c2a22)})};
 if(cur==='hook'){const Z=30,b=I(6),r=I(4);fxWater(town,0,-4.5,Z+5,2.2);
  sh(hero,0,0,Z,-.1,b>0?'shock':'happy');if(b>0){hero.pose(-2.5,-2.5,-.2,.2,.7);hero.body.position.y=.5*Math.max(0,1-b*4)}else dance(hero,t,0,1);hero.head.rotation.x=b>0?-.12:0;
  ban.visible=true;const k=cl(t/.28);ban.position.set(0,11.9+(1-back(k))*3,Z-1.5);ban.rotation.y=-.1+Math.sin(t*2.4)*.13;ban.scale.setScalar(.95*(1+hit(r,.16,.25)+hit(b,.12,.25)));ban.userData.set(-1);
  sh(npcs[0],-6.6,0,Z-13+t*1.5,.3,'happy');dance(npcs[0],t,1);sh(npcs[1],6.8,0,Z-17+t*1.5,-.3,'happy');dance(npcs[1],t,2);sh(npcs[2],-3.6,0,Z-30,.2,'happy');dance(npcs[2],t,3);sh(npcs[3],3.4,0,Z-24,-.2,'happy');dance(npcs[3],t,4);
  shake=hit(r,.5,.4)+hit(t,.25,.25);const z=mix(16,13.4,sm(t/2.4))-hit(r,1.6,.3);C(1.4-t*.25,3.8,Z+z,0,7.3,Z,60,t);flash(r,'#ffd400',.2);burst(r,540,560,560)}
 else if(cur==='a'){const Z=30,tw=W('a',2)-S('a'),sp=I(2),gr=I(3),ca=I(6);fxWater(town,0,3,Z+4,2);
  const xm=sp<0?mix(-9,-1.3,sm((u+.1)/(tw+.1))):-1.3;let mx=xm;
  if(sp<0){sh(man,mx,0,Z,1.2,'happy');dance(man,t,0,1)}
  else{sh(man,mx,0,Z,.15,gr>0?'shock':'worry');man.pose(-.12,-.12,0,0,.1);man.head.rotation.y=Math.sin(t*6)*.15;
   if(gr>0){const lift=sm(gr/.5);man.body.position.y=mix(0,1.4,lift);man.pose(-.5,-1.2,-1.4,-.3,.2);
    if(ca>0){const cq=sm(ca/1.0);mx=mix(-1.3,6.0,cq);man.g.position.x=mx;man.g.rotation.z=Math.sin(ca*8)*.04;man.g.rotation.y=.15+cq*.6}}}
  if(gr>-.35){const q=sm((gr+.35)/.45),qq=ca>0?sm(ca/1.0):0;for(const s of[0,1]){const sx=mix(s?16:-16,s?mx+3.0:mx-3.0,q);sh(cops[s],sx,0,Z-.2,s?-1.2:1.2,'angry');if(q<.97)dance(cops[s],t,s,1.5);else{cops[s].pose(s?-2.4:-.4,s?-.4:-2.4,0,0,.2)}if(qq>0)cops[s].g.position.x=mix(sx,mx+(s?3.0:-3.0),1)}
   polCar.visible=true;polCar.position.set(mix(-24,-10,sm((gr+.35)/.8)),0,Z-9);polCar.rotation.y=.9;siren()}
  sh(hero,7.2,0,Z-5,-.5,'shock');hero.pose(-.3,-.3,0,0,.2);breathe(hero,t);
  shake=hit(gr,.4,.35)+hit(sp,.15,.2);burst(gr,540,900,420);flash(gr,'#fff',.15);C(-.4+Math.min(mx,0)*.2,4,Z+mix(16,14.4,sm(u/2)),mx*.35,5.4,Z,56,t)}
 else if(cur==='b'){ax=CX;az=9;const z=9,sw=I(5);
  sh(teacher,CX+1.2,0,z-1.5,-.2,sw>0?'yell':'happy');dance(teacher,t,0,sw>0?1.5:1);
  [[-6.2,5],[-2.4,6],[2.4,7],[6.2,8]].forEach(([x,i],k)=>{const c=npcs[i];sh(c,CX+x,0,4.4,-x*.03,k%2?'happy':'shock');dance(c,t,k*1.7,1.1)});
  ball.visible=true;ball.position.set(CX+6.6,9.4,z-3);ball.rotation.y=t*1.6;ball.scale.setScalar(1.2);
  if(sw>=0)bub('5-6-7-8!',540,1010,sw,-5,112);shake=hit(sw,.4,.35)+(sw>0?.08:0);flash(sw,'#fff',.15);burst(sw,540,860,480);C(CX-.4+Math.sin(t*.7)*.3,4.4,z+mix(18.5,16.5,sm(u/2.2)),CX,5.3,z-1,56,t)}
 else if(cur==='c'){ax=DNX;az=8;const z=8,ch=I(2),ru=I(4);
  sh(hero,DNX-3.4,0,z,.3,ch>-.1&&ru<0?'shock':'happy');dance(hero,t,0,1);hero.pose(-1.6,-.6+Math.sin(t*10)*.5,Math.sin(t*10)*.9,-Math.sin(t*10)*.9,.25);burger.visible=true;burger.position.set(DNX-3.4+1.9,3.6+Math.abs(Math.sin(t*10))*.4,z+1.9);burger.scale.setScalar(1.3);if(ch>0)hero.head.rotation.x=Math.sin(t*26)*.1;
  const wx=DNX+7-Math.min(u*3,6);sh(waiter,wx,0,z-1.3,-1.1,'happy');dance(waiter,t,2,1.2);tray.visible=true;tray.position.set(wx-1.8,6.3,z-1.3+.6);tray.rotation.z=Math.sin(t*10)*.07;
  sh(npcs[4],DNX+3.4,0,z+.3,-.4,'happy');dance(npcs[4],t,.8);sh(npcs[7],DNX-9,0,z-.5,.5,'happy');dance(npcs[7],t,1.9);sh(npcs[9],DNX+9,0,z-4,-.5,'happy');dance(npcs[9],t,2.4);
  crumbs.forEach((q,i)=>{if(ch<0||ch>1.3){q.visible=false;return}q.visible=true;const k=ch,a=hash(i,2)*6.28,v=2+hash(i,3)*4;q.position.set(DNX-3.4+Math.cos(a)*v*k,6.4+(4+hash(i,4)*3)*k-14*k*k,z+1+Math.sin(a)*v*k*.6)});
  if(ch>=0)bub('MMPH!',400,500,ch,-6,120);shake=hit(ch,.4,.3)+hit(ru,.3,.25);flash(ru,'#ffb040',.16);burst(ru,540,820,480);C(DNX+.2,4.6,z+mix(15.4,13.6,sm(u/2.6)),DNX-.6,6,z,56,t)}
 else if(cur==='d'){ax=PX;az=8;const z=9,cd=I(5);
  cart.visible=true;cart.position.set(PX+9.5,0,z-4.5);cart.rotation.y=-.5;
  [[-6,0],[-3.4,1],[-.8,2],[1.8,9],[4.4,3]].forEach(([x,i],k)=>{const c=npcs[i];sh(c,PX+x,0,z+.6-k*.3,.8,cd>0?'happy':(k==4?'smile':'worry'));if(cd>0)jump(c,t,k*1.1,.9);else dance(c,t,k*1.3,.8)});
  sh(gran,PX-9,0,z+1.4,.8,'worry');dance(gran,t,.5,.7);
  if(cd>=0){bub('CONGA!',540,470,cd,5,120);burst(cd,540,860,500)}shake=hit(cd,.3,.3);C(PX+1.4,4.6,z+mix(23,21,sm(u/2.4)),PX+1.4,6.0,z-1,58,t)}
 else if(cur==='d2'){const Z=-28;az=Z;const t0=S('d2'),ta=W('d2',1)+.15,tb=W('d2',7)+.05,hx=t<ta?mix(-13,0,sm((t-t0)/(ta-t0))):(t<tb?0:mix(0,16,sm((t-tb)/1.1))),pant=t>=ta&&t<tb;
  carA.visible=carB.visible=true;carA.position.set(-30+((t*13)%60),0,Z-9);carA.rotation.y=Math.PI/2;carB.position.set(30-((t*10)%60),0,Z+9);carB.rotation.y=-Math.PI/2;
  sh(hero,hx,0,Z,pant?.1:1.3,pant?'worry':'happy');if(pant){hero.pose(-.3,-.3,-.5,-.1,.2);hero.body.rotation.x=.4;hero.head.rotation.x=.25;hero.body.position.y=Math.sin(t*20)*.1}else if(t<ta)dance(hero,t,0,1.3);else jog(hero,t,0,1.4);
  for(const s of[0,1]){const cx=-20-s*3+9*(t-t0);sh(cops[s],cx,0,Z+(s?1.4:-1.4),1.3,'angry');jog(cops[s],t,s*1.7,1.5)}
  polCar.visible=true;polCar.position.set(-26+8*(t-t0),0,Z-5);polCar.rotation.y=Math.PI/2;siren();
  sh(npcs[0],-6,0,Z-13,.3,'happy');dance(npcs[0],t,1);sh(npcs[2],8,0,Z-14,-.3,'happy');dance(npcs[2],t,2);
  shake=hit(I(7),.3,.3);C(1.5,4.6,Z+21,hx*.15,5.5,Z,54,t);if(I(7)>=0)bub('RUN!',540,520,I(7),6,130)}
 else if(cur==='e'){const Z=30;fxWater(town,0,3.6,Z+4.5,2);
  sh(hero,0,0,Z,-.12,'worry');hero.pose(.1,-2.35+Math.sin(t*14)*.12,0,0,.08);hero.head.rotation.z=.16+Math.sin(t*3)*.05;ban.visible=true;ban.position.set(0,11.7,Z-3);ban.scale.setScalar(.95+hit(I(3),.14,.25));ban.rotation.y=Math.sin(t*2)*.15;ban.userData.set(-1);glow(0,8.6,Z+4);
  sh(npcs[1],-6.8,0,Z-14,.3,'worry');sh(npcs[2],7,0,Z-13,-.3,'worry');breathe(npcs[1],t);breathe(npcs[2],t,2);if(I(1)>=0)bub('WHO?!',830,840,I(1),7,130);C(1-u*.5,4.2,Z+14.6-u*1.1,0,7.0,Z,60,t)}
 else if(cur==='f'){ax=HLX;az=12;const z=13,v=u+.1,x=HLX-16+v*3.4;cabs.visible=true;
  sh(hero,x,0,z+7,-.5,'worry');walk(hero,t*6,.45);hero.head.rotation.y=Math.sin(t*3)*.4;
  sh(npcs[1],HLX-30,0,z+5,.5,'worry');
  bub('SHHH...',820,780,I(1)+.4,-6,100);glow(x+5,3,z+8,0xffd060,40);if(I(5)>=0){C(HLX-2.6+I(5)*.3,4.6,z+16,HLX-2.2,6.2,z-10,52,t);sh(hero,HLX-3.6,0,z-1,-.45,'worry');hero.pose(-.3,-.3,0,0,.2);glow(HLX-3,6,z-6,0xffe080,60);fo=17;if(I(7)>=0)flash(I(7),'#ffe080',.2)}else{C(x+1.5,4.4,z+23,x+4.2,5.2,z+3,54,t);fo=22}}
 else if(cur==='g'){ax=HLX;az=12;const z=13,h5=I(5),mx=HLX-3;cabs.visible=true;
  mat.visible=true;mat.position.set(mx,0,z-4.5);tv.visible=true;tv.position.set(mx+11,0,z-6.5);tv.rotation.y=-.85;ball.visible=true;ball.position.set(mx,14.5,z-4.5);ball.rotation.y=t*1.5;
  sh(mayor,mx,.25,z-4.5,.35,'worry');flail(mayor,t);
  sh(hero,HLX-5.6,0,z+3.5,-.35,'shock');hero.pose(-.3,-1.2,0,0,.2);breathe(hero,t);
  glow(mx,9,z+3,0xffc070,26);C(mx+2+sm(u/2.4)*.6,6.4,z+mix(12.5,10.5,sm(u/2.4)),mx+3,4.8,z-5,60,t);fo=14;if(h5>=0){flash(h5,'#2a0a5a',.25);shake=hit(h5,.3,.3)}}
 else if(cur==='h'){ax=HLX;az=12;const z=13,fe=I(4),fk=sm(fe/.45),mx=HLX-3;cabs.visible=true;
  mat.visible=true;mat.position.set(mx,0,z-4.5);tv.visible=true;tv.position.set(mx+11,0,z-6.5);tv.rotation.y=-.85;ball.visible=true;ball.position.set(mx,14.5,z-4.5);ball.rotation.y=t*1.5;
  mayor.g.visible=true;mayor.g.position.set(mx,.25+1.3*fk,z-4.5);mayor.g.rotation.y=.35;mayor.g.rotation.z=-fk*1.5;mayor.set(fe>0?'shock':'worry');if(fe<0)flail(mayor,t,.7);else mayor.pose(-1.4,-.4,.3,-.5,.6);
  sh(hero,HLX-5.0,0,z+4.5,-.35,fe>0?'happy':'shock');hero.pose(-.3,-.3,0,0,.2);breathe(hero,t);
  if(fe>=0)bub('OOF!',560,640,fe,-6,130);shake=hit(fe,.5,.4);flash(fe,'#fff',.15);burst(fe,540,760,480);
  glow(mx,9,z+3,0xffc070,26);C(mx+2.2,5.2,z+mix(12.5,11,sm(u/2.2)),mx+2.6,4.6,z-5,56,t);fo=14}
 else if(cur==='i'){ax=HLX;az=12;const z=13,up=sm((I(2)+.2)/.55),mx=HLX-3;cabs.visible=true;
  mat.visible=true;mat.position.set(mx,0,z-4.5);tv.visible=true;tv.position.set(mx+11,0,z-6.5);tv.rotation.y=-.85;ball.visible=true;ball.position.set(mx,14.5,z-4.5);ball.rotation.y=t*1.5;
  mayor.g.visible=true;mayor.g.position.set(mx,mix(1.55,.25,up),z-4.5);mayor.g.rotation.y=.35;mayor.g.rotation.z=mix(-1.5,0,up);mayor.set(I(2)>0?'shock':'worry');if(I(2)>0)mayor.pose(-1.4,-1.4,.3,-.3,.9);else mayor.pose(-1.4,-.4,.3,-.5,.6);
  sh(hero,HLX-10,0,z+4.5,.5,'yell');hero.pose(-.3,-2.5,0,0,.2);breathe(hero,t);
  const cr=[[teacher,5.0,8.2],[man,-8.0,10.4],[gran,-6.4,5.6],[npcs[4],7.6,5.8],[npcs[5],3.6,11],[npcs[6],8.8,10.4],[waiter,-8.6,6.6]];
  cr.forEach(([c,x,zz],k)=>{const q=sm((u+.1)/1.3);sh(c,HLX+mix(x-16,x,q),0,z+zz,.1,'worry');if(q<.98)dance(c,t,k*1.1,1.3);else{c.pose(-2.2+Math.sin(t*14+k)*.15,-.5,0,0,.3);breathe(c,t,k)}});
  shake=hit(I(2),.4,.3);glow(HLX-2,9,z+3,0xffc070,24);if(I(2)>=0&&I(5)<0){C(mx+1.5,5.2,z+17,mx+.6,5.6,z-4.5,46,t);fo=13}else C(HLX-1,9.6,z+mix(27,25,sm(u/3)),HLX-1,5.0,z-1,56,t),fo=26}
 else if(cur==='i2'){ax=HLX;az=12;const z=13,s=I(3),fr=s>0,mx=HLX-3;mat.visible=true;mat.position.set(mx,0,z-4.5);tv.visible=true;tv.position.set(mx+11,0,z-6.5);tv.rotation.y=-.85;cabs.visible=true;ball.visible=true;ball.position.set(mx,14.5,z-4.5);ball.rotation.y=t*1.5;
  sh(mayor,mx,.25,z-4.5,.35,'shock');mayor.pose(-1.4,-1.4,.3,-.3,.9);mayor.body.position.y=fr?.5*hit(s,1,.3):0;
  sh(hero,HLX-9.2,0,z+8.5,.5,fr?'happy':'yell');if(fr)jump(hero,t,0,.8);else{hero.pose(-.3,-1.7,0,0,.2)}
  const cr=[[teacher,5.0,8.2],[man,-8.0,10.4],[gran,-6.4,5.6],[npcs[4],7.6,5.8],[npcs[5],3.6,11],[npcs[6],8.8,10.4],[waiter,-8.6,6.6]];
  cr.forEach(([c,x,zz],k)=>{sh(c,HLX+x,0,z+zz,.1,'angry');c.pose(-2.2+Math.sin(t*14+k)*.15,-.5,0,0,.3);breathe(c,t,k)});
  if(fr){const q=sm((s+.1)/.45);for(const k of[0,1]){sh(cops[k],mx+mix(k?30:-30,k?3.2:-3.2,q),0,z-4.5+.4,k?-1.2:1.2,'angry');if(q<.97)dance(cops[k],t,k,1.6);else{cops[k].pose(k?-2.4:-.4,k?-.4:-2.4,0,0,.2)}}}
  if(s>=0){bub('ILLEGAL!',540,520,s,-5,150);burst(s,540,860,560);flash(s,'#fff',.2);shake=hit(s,.5,.35)}C(HLX-2,7.6,z+mix(21,19,sm(u/1.8)),HLX-2.6,5.0,z-3.5,50,t);fo=20}
 else if(cur==='j'){ax=HLX;az=12;const z=13,mx=HLX-3;confetti(u,mx+2,z-1,13);mat.visible=true;mat.position.set(mx,0,z-4.5);cabs.visible=true;ball.visible=true;ball.position.set(mx+2,14.5,z-4.5);ball.rotation.y=t*1.5;
  sh(mayor,mx,.25,z-4.5,.35,'shock');mayor.pose(-1.4,-1.4,.3,-.3,.9);
  for(const k of[0,1]){sh(cops[k],mx+(k?3.2:-3.2),0,z-4.1,k?-.6:.6,'smile');cops[k].pose(k?-1.9:-.3,k?-.3:-1.9,0,0,.2)}
  sh(hero,HLX-4.8,0,z+7.5,.35,'happy');jump(hero,t,0,1.1);
  const cr=[[teacher,5.0,8.2],[man,-8.0,10.4],[gran,-6.4,5.6],[npcs[4],7.6,5.8],[npcs[5],3.6,11],[npcs[6],8.8,10.4],[waiter,-8.6,6.6]];
  cr.forEach(([c,x,zz],k)=>{sh(c,HLX+x,0,z+zz,.1,'happy');jump(c,t,k*1.3,.9)});
  if(I(0)>=0)bub('BUSTED!',540,420,I(0),-5,150);shake=hit(I(0),.5,.35);flash(I(0),'#fff',.2);C(HLX-1,9.6,z+26-u*.6,HLX-1,5.0,z-1,56,t);fo=26}
 else{ax=HLX;az=12;const z=13,m=I(8);
  confetti(Math.min(u,W('k',5)-S('k')),HLX,z-1,12);
  sh(mayor,HLX,0,z,.05,I(5)>0?'smug':'worry');mayor.pose(-1.0+Math.sin(u*3)*.1,-1.0,0,0,.45);
  if(m>0){mayor.pose(-.4,-.4,0,0,.8)}
  ban2.visible=m>0;ban2.position.set(HLX,13.4,z-2);ban2.rotation.y=0;ban2.scale.setScalar(.5*(1+hit(m,.15,.25)));ban2.userData.set(m+.06);
  sh(hero,HLX-5.6,0,z+2.4,.45,m>0?'shock':'happy');if(m>0)statue(hero);else jump(hero,t,0,.8);
  const cr=[[teacher,-3.2,-4.5],[man,2.8,-5],[gran,-7,-3],[npcs[4],6.8,-3],[npcs[5],4.6,-7.5],[npcs[6],-1,-7.5],[waiter,6.2,2.8]];
  cr.forEach(([c,x,zz],k)=>{sh(c,HLX+x,0,z+zz,0,m>0?'shock':'happy');if(m>0)statue(c,k%2);else jump(c,t,k*1.3,.8)});
  for(const k of[0,1]){sh(cops[k],HLX+(k?-3.8:3.8),0,z+.6,k?.7:-.7,m>0?'shock':'smile');if(m>0)statue(cops[k]);else cops[k].pose(0,0,0,0,.2)}
  if(m>0){shake=hit(m,.5,.4);flash(m,'#ff2030',.2);burst(m,540,520,560)}glow(HLX,9,z+5,0xffc070,24);C(HLX+.2,4.2,z+mix(17.5,15,sm(u/4.5)),HLX+.2,6.2,z,56,t);fo=17}
 if(cur!=='x')$('bub').style.background='#fff';
 caption(t);const d=town.userData.sun;d.position.set(ax+(NIGHT?-22:24),NIGHT?40:46,az+(NIGHT?46:42));d.target.position.set(ax,0,az);d.target.updateMatrixWorld();
 if(FXR.u&&FXR.u.focus)FXR.u.focus.value=fo;FXR.render(t)};
window.renderFrame(NIGHT?S('e')+1:1);window.ready=1;

window.LU={hero,mayor,teacher,man,gran,waiter,cop0:cops[0],cop1:cops[1],...Object.fromEntries(npcs.map((c,i)=>['n'+i,c]))};
