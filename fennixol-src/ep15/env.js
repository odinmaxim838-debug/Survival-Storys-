// ================= EP14: DIG A MUSEUM — Werbung (Roblox look: Ziegel-Museum, Schachbrett-Gras, Voxel-Baeume) =================
const hash=(a,b)=>{let x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x)};
const town=scene('#18bcd6','#b890f0');
// Himmel: tuerkis -> lila
town.background=canvasTex(4,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#10b4d4');g.addColorStop(.35,'#3fd0e0');g.addColorStop(.62,'#8f86ee');g.addColorStop(.85,'#c38af0');g.addColorStop(1,'#e8a8e8');x.fillStyle=g;x.fillRect(0,0,w,h)});
town.fog=new THREE.FogExp2(0xb9a0ee,.0052);
{const sun=town.userData.sun;sun.color.set(0xffd2b0);sun.intensity=3.2}
const mapTile=(w,h,fn,rx,ry)=>{const t=canvasTex(w,h,fn);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);return t};
const mapMat=(t,r=.85)=>new THREE.MeshStandardMaterial({map:t,roughness:r});
// Gras (Schachbrett) + Stein-Plaza
{const gt=mapTile(128,128,(x,w,h)=>{x.fillStyle='#3fbe3c';x.fillRect(0,0,w,h);x.fillStyle='#4fd048';x.fillRect(0,0,64,64);x.fillRect(64,64,64,64)},60,60);
 const gr=new THREE.Mesh(new THREE.PlaneGeometry(480,480),mapMat(gt));gr.rotation.x=-Math.PI/2;gr.position.set(0,-.02,-60);gr.receiveShadow=true;town.add(gr);
 const pt=mapTile(128,128,(x,w,h)=>{x.fillStyle='#b9b4d6';x.fillRect(0,0,w,h);x.fillStyle='#c9c4e6';x.fillRect(0,0,64,64);x.fillRect(64,64,64,64);x.strokeStyle='rgba(60,50,100,.18)';x.lineWidth=3;x.strokeRect(0,0,w,h)},14,11);
 const pl=new THREE.Mesh(new THREE.BoxGeometry(56,.5,44),mapMat(pt,.9));pl.position.set(0,-.2,-8);pl.receiveShadow=true;town.add(pl)}
// Ziegel-Textur
const brickT=canvasTex(256,256,(x,w,h)=>{x.fillStyle='#e6d6bd';x.fillRect(0,0,w,h);for(let r=0;r<8;r++){for(let c=0;c<4;c++){const o=r%2?32:0;x.fillStyle=['#b4523a','#a84a34','#bc5a40','#b04e38'][(r*3+c)%4];x.fillRect(c*64+o+2,r*32+2,60,28)}}});brickT.wrapS=brickT.wrapT=THREE.RepeatWrapping;
const brickM=(rx,ry)=>{const t=brickT.clone();t.repeat.set(rx,ry);t.needsUpdate=true;return new THREE.MeshStandardMaterial({map:t,roughness:.85})};
const CREAM=0xf1e6cf,ROOF=0xc23a28;
// ---------- Museum ----------
const MZ=-22;const museum=group(town,0,0,0);
{const g=museum;
 box(30,1.2,15,0xd8ceb8,.1,0,.6,MZ+.3,g);
 const body=new THREE.Mesh(new THREE.BoxGeometry(26,10,12),brickM(8,3));body.position.set(0,6.2,MZ);body.castShadow=body.receiveShadow=true;g.add(body);
 box(26.6,.7,12.6,CREAM,.1,0,1.55,MZ,g);box(26.6,.8,12.6,CREAM,.1,0,11.2,MZ,g);
 // Dach (Giebel entlang x)
 for(const s of[1,-1]){const r=box(27.6,.7,7.5,ROOF,.12,0,12.9,MZ+s*3.1,g);r.rotation.x=s*.46;r.position.y=13.2}
 box(27.8,.6,.9,0x8a2a1c,.1,0,14.55,MZ,g);
 // Giebel-Dreieck vorne (Portikus)
 {const sh=new THREE.Shape();sh.moveTo(-8,0);sh.lineTo(8,0);sh.lineTo(0,4.2);sh.closePath();const m=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:1,bevelEnabled:false}),M(CREAM));m.position.set(0,10.8,MZ+6.6);m.castShadow=true;g.add(m);
  const m2=new THREE.Mesh(new THREE.ExtrudeGeometry((()=>{const q=new THREE.Shape();q.moveTo(-6,.5);q.lineTo(6,.5);q.lineTo(0,3.3);q.closePath();return q})(),{depth:.2,bevelEnabled:false}),M(0xa24a34));m2.position.set(0,10.8,MZ+7.6);g.add(m2)}
 box(17,.9,3.4,CREAM,.08,0,10.4,MZ+8.3,g);
 box(18,.6,5,0xd8ceb8,.08,0,1.5,MZ+8.2,g);
 for(const x of[-6.3,-2.1,2.1,6.3]){const c=cyl(.72,.8,8.6,CREAM,x,6.0,MZ+9.2,g,18);cyl(1.05,1.05,.5,CREAM,x,1.9,MZ+9.2,g,18);cyl(1.05,1.05,.5,CREAM,x,10.0,MZ+9.2,g,18)}
 // Schild MUSEUM
 const sg=canvasTex(1024,256,(x,w,h)=>{x.fillStyle='#f1e6cf';x.fillRect(0,0,w,h);x.strokeStyle='#26325a';x.lineWidth=10;x.strokeRect(14,14,w-28,h-28);x.fillStyle='#26325a';x.font='bold 150px LG';x.textAlign='center';x.textBaseline='middle';x.fillText('MUSEUM',w/2,h/2+8)});
 const sp=new THREE.Mesh(new THREE.PlaneGeometry(10.4,2.6),new THREE.MeshBasicMaterial({map:sg}));sp.position.set(0,9.5,MZ+10.55);g.add(sp);
 // Tuer + Fenster
 box(4.4,6.2,.5,0x5a3420,.15,0,4.7,MZ+6.2,g);box(.18,6,.6,0x2c1810,0,0,4.7,MZ+6.25,g);for(const x of[-1.4,1.4])box(1.5,2.2,.64,0x7a4a2c,.1,x,5.2,MZ+6.25,g);
 const wt=canvasTex(128,256,(x,w,h)=>{x.fillStyle='#f1e6cf';x.fillRect(0,0,w,h);x.fillStyle='#3a5a8e';x.beginPath();x.moveTo(14,240);x.lineTo(14,90);x.arc(64,90,50,Math.PI,0);x.lineTo(114,240);x.closePath();x.fill();x.strokeStyle='#f1e6cf';x.lineWidth=7;x.beginPath();x.moveTo(64,40);x.lineTo(64,240);x.moveTo(14,130);x.lineTo(114,130);x.stroke()});
 for(const x of[-10.2,-6.2,6.2,10.2]){const w=new THREE.Mesh(new THREE.PlaneGeometry(2.3,4.6),new THREE.MeshBasicMaterial({map:wt}));w.position.set(x,6.2,MZ+6.05);g.add(w)}
 // Vitrine
 box(2.9,2.0,2.9,CREAM,.1,0,3.0,MZ+10.4,g);box(2.5,.25,2.5,0xc8bfa8,.05,0,4.1,MZ+10.4,g);
 const glass=new THREE.Mesh(new THREE.BoxGeometry(2.8,3.7,2.8),new THREE.MeshPhysicalMaterial({color:0xaeeeff,transparent:true,opacity:.1,roughness:.05,metalness:0,clearcoat:1,depthWrite:false}));glass.position.set(0,6.1,MZ+10.4);g.add(glass);museum.userData.glass=glass;
 // Treppe
 for(let i=0;i<3;i++)box(15-i*.6,.34,1.2,0xcfc6b0,.04,0,.4-i*.14,MZ+12.4+i*1.1,g)}
const CASE=V(0,5.6,MZ+10.4);
// ---------- Baeume, Staende, Huegel, Leuchtturm ----------
function vtree(x,z,s=1,k=0){const g=group(town,x,0,z);g.scale.setScalar(s);box(1,3.2,1,0x7a4a22,.1,0,1.6,0,g);const c=[0x2faa3a,0x3cc248,0x35b640][k%3];box(4.6,3.2,4.6,c,.8,0,4.4,0,g);box(3.6,2.6,3.6,0x4ad65a,.7,0,6.6,0,g);box(2.4,1.8,2.4,c,.5,0,8.2,0,g);return g}
function palm(x,z,s=1){const g=group(town,x,0,z);g.scale.setScalar(s);for(let i=0;i<5;i++)box(.8,1.5,.8,0x8a5a2a,.1,i*.08,.75+i*1.45,0,g);for(let i=0;i<6;i++){const a=i/6*Math.PI*2;const l=box(.9,.25,3.8,0x2fb84a,.08,Math.cos(a)*1.7,7.7,Math.sin(a)*1.7,g);l.rotation.y=-a+Math.PI/2;l.rotation.x=.4}return g}
[[-24,-6,1.2,1],[-30,-16,1.1,2],[-20,-30,1.2,0],[30,-18,1.1,0],[22,-32,1.25,1],[-36,-4,1.3,1],[38,-6,1.3,2],[-34,-26,1.2,2],[34,-30,1.2,0]].forEach(([x,z,s,k])=>vtree(x,z,s,k));
palm(-30,8,1.2);palm(32,9,1.2);
function stall(x,z,ry,flip){const g=group(town,x,0,z);g.rotation.y=ry;box(6,2.2,2.4,0xf2f2f6,.1,0,1.1,0,g);box(6.1,.3,2.5,0xd8d8e4,.05,0,2.3,0,g);for(const px of[-2.8,2.8])box(.3,5.6,.3,0x3a2630,.05,px,2.8,-1.0,g),box(.3,5.2,.3,0x3a2630,.05,px,2.6,1.0,g);
 for(let i=0;i<8;i++){const a=box(.8,.25,3.2,i%2?0xf6f6f8:0xe0302a,.04,-2.8+i*.8,5.25,0,g);a.rotation.x=.18}box(6.4,.4,.3,0x3a2630,.04,0,5.45,-1.7,g);
 for(let i=0;i<5;i++)box(.7,.9,.7,[0x8a4ad8,0x2ad0d8,0xe84a9a,0xf0f0f4,0x3a8ae8][i],.15,-2+i*1.0,2.95,.1,g);return g}
stall(-12,-5,.55);stall(15,-13,-.5);
// Huegel (Voxel-Klippen) als Kulisse
{seed=77;for(let i=0;i<26;i++){const x=-110+i*8.6+rnd()*3,h=7+rnd()*16,w=7+rnd()*5;const z=-64-rnd()*18;const g=group(town,x,0,z);box(w,h,9,0xdd7a2c,.2,0,h/2,0,g);box(w+.4,1.4,9.4,0x4fd048,.2,0,h+.5,0,g);box(w*.7,1.4,9.2,0x3fbe3c,.2,0,h+1.6,0,g)}}
{const lh=group(town,-46,0,-44);for(let i=0;i<5;i++)cyl(3.4-i*.3,3.6-i*.3,3,i%2?0xf6f6f8:0xe0302a,0,1.5+i*3,0,lh,16);cyl(3.2,3.2,.6,0xf6f6f8,0,15.3,0,lh,16);cyl(2.2,2.2,2.6,0xcfeaff,0,16.9,0,lh,14);cyl(0,3.2,2.6,0xe0302a,0,19.5,0,lh,16);ell(.9,.9,.9,0xfff6d0,0,16.9,0,lh)}
// Voxel-Wolken
{seed=12;for(let i=0;i<16;i++){const c=group(town,-120+i*16+rnd()*6,55+rnd()*28,-110-rnd()*40);for(let k=0;k<4;k++){const m=box(9-k,3.6,6,new THREE.MeshBasicMaterial({color:0xffffff,fog:false}),1,k*5-8,(k%2)*1.6,0,c);m.castShadow=false}}}
// ---------- Grube ----------
const PIT=V(1.2,0,0);const pit=group(town,PIT.x,0,PIT.z);
{const d=new THREE.Mesh(new THREE.PlaneGeometry(5.4,5.4),new THREE.MeshBasicMaterial({color:0x120a14,fog:false}));d.rotation.x=-Math.PI/2;d.position.y=.06;pit.add(d);
 const gl=new THREE.Mesh(new THREE.PlaneGeometry(5.2,5.2),new THREE.MeshBasicMaterial({color:0x40f0e8,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));gl.rotation.x=-Math.PI/2;gl.position.y=.12;pit.add(gl);pit.userData.gl=gl;
 for(const[x,z,w,dd]of[[0,-3.1,7,1.4],[0,3.1,7,1.4],[-3.1,0,1.4,5],[3.1,0,1.4,5]])box(w,.32,dd,0x5a3820,.12,x,.16,z,pit);
 seed=5;for(let i=0;i<14;i++){const a=rnd()*7,r=3.6+rnd()*1.6;box(.6+rnd()*.7,.4+rnd()*.5,.6+rnd()*.7,[0x6a3e22,0x8a5a34,0x5a3418][i%3],.1,Math.cos(a)*r,.3,Math.sin(a)*r,pit)}}
// Strahl + Ringe
const beamMat=new THREE.MeshBasicMaterial({color:0x7ffcf4,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false});
const beam=new THREE.Mesh(new THREE.CylinderGeometry(1.4,2.4,70,28,1,true),beamMat);beam.position.set(PIT.x,35,PIT.z);town.add(beam);
const beam2=new THREE.Mesh(new THREE.CylinderGeometry(.6,1.1,70,20,1,true),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));beam2.position.copy(beam.position);town.add(beam2);
const rings=[0,1,2].map(i=>{const r=new THREE.Mesh(new THREE.RingGeometry(.9,1.15,40),new THREE.MeshBasicMaterial({color:0xa8fff8,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));r.rotation.x=-Math.PI/2;r.position.set(PIT.x,.2,PIT.z);town.add(r);return r});
const caseLight=new THREE.PointLight(0xffc060,0,34,1.6);caseLight.position.set(CASE.x,CASE.y+1.2,CASE.z+3);town.add(caseLight);
const pitLight=new THREE.PointLight(0x50f0e8,0,38,1.4);pitLight.position.set(PIT.x,3,PIT.z);town.add(pitLight);
// Bank (Max schlaeft)
const BENCH=V(-3.2,0,5.6);
const benchG=group(town,BENCH.x,0,BENCH.z);
{const g=benchG;box(8,.5,2.4,0x8a5a30,.1,0,2.0,0,g);box(8,2.4,.35,0x7a4a24,.1,0,3.3,-1.1,g);for(const x of[-3.4,3.4]){box(.5,2,2.2,0x3a2630,.05,x,1,0,g)}}
// ---------- Schacht (Strata) fuer "je tiefer, desto seltener" ----------
const SX=-700;const shaft=group(town,SX,0,0);const gems=[];
{const layers=[[0,-2,0x4fd048],[-2,-26,0x8a5a34],[-26,-48,0x7d8396],[-48,-70,0x3d4560],[-70,-96,0x6a2ad0]];
 seed=21;
 for(const[y0,y1,c]of layers){const h=y0-y1,cy=(y0+y1)/2;
  box(16,h,1,c,0,0,cy,-9,shaft);box(1,h,18,tn(c,-.04),0,-8.5,cy,0,shaft);box(1,h,18,tn(c,-.04),0,8.5,cy,0,shaft);
  for(let i=0;i<Math.floor(h*1.6);i++){const w=rnd()*.9+.5;const side=rnd()*3|0;const px=side===0?(rnd()-.5)*14:(side===1?-8:8),pz=side===0?-8.5:(rnd()-.5)*16;const py=y1+rnd()*h;box(side?1.2:w,w,side?w:1.2,tn(c,(rnd()-.5)*.14),.05,px+(side===1?.45:side===2?-.45:0),py,pz+(side===0?.35:0),shaft)}}
 // Schichtgrenzen-Streifen
 for(const y of[-2,-26,-48,-70])for(const[w,d,x,z]of[[16,.5,0,-8.4],[.5,17,-8.4,0],[.5,17,8.4,0]])box(w,.7,d,0x201a2e,.05,x,y,z,shaft);
 // Edelsteine: nach unten seltener/leuchtender
 const gc=[0xff7a4a,0x40f0e8,0xb058ff,0x40f0e8,0xff58d8];
 for(let i=0;i<56;i++){const y=-30-i*1.25-rnd()*1.2;const t=Math.min(1,(-y-30)/66);const side=rnd()*3|0;const px=side===0?(rnd()-.5)*13:(side===1?-7.6:7.6),pz=side===0?-8.1:(rnd()-.5)*15;
  const col=gc[Math.min(4,(t*5)|0)];const s=.5+t*1.1+rnd()*.5;const m=new THREE.Mesh(new THREE.OctahedronGeometry(s),new THREE.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:.8+t*2.2,roughness:.25}));m.scale.y=1.6;m.position.set(px,y,pz);shaft.add(m);gems.push(m)}
 // Riesen-Kristall am Ende
 const big=group(shaft,0,-94,-3);for(let i=0;i<7;i++){const col=i%2?0xb058ff:0x40f0e8;const m=new THREE.Mesh(new THREE.OctahedronGeometry(1.4+i%3*.6),new THREE.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:3,roughness:.2}));m.scale.y=2.2;m.position.set((i-3)*1.6,(i%3)*.5,(i%2)*1.6);m.rotation.z=(i-3)*.12;big.add(m)}
 shaft.userData.big=big;
 box(16,1,18,0x1a1226,0,0,-97,0,shaft);
 const sl=new THREE.PointLight(0xffffff,0,60,1.2);town.add(sl);shaft.userData.light=sl}

// ---------- Villa der Reichen ----------
const MAN=group(town,-19,0,-15);MAN.rotation.y=.5;
{const g=MAN;box(15,8,10,0xf2f0fa,.4,0,4,0,g);box(16.4,.9,11.4,0x5a2ac0,.3,0,8.4,0,g);box(12,4,8,0xf8f6ff,.4,0,10.8,0,g);box(13.2,.8,9.2,0x5a2ac0,.3,0,13,0,g);
 for(const x of[-5,-1.6,1.6,5]){box(1.8,2.6,.3,0x7ff8f0,.1,x,5.2,5.1,g);box(1.8,2.2,.3,0x7ff8f0,.1,x,10.6,4.1,g)}
 box(2.6,4,.4,0x3a2a6a,.1,0,2,5.1,g);box(7,.5,3,0xd8d6e8,.1,0,.25,6.4,g);
 for(const x of[-4,4]){cyl(.45,.45,7.6,0xffffff,x,3.8,5.6,g,14);ell(.6,.6,.6,0xffc81c,x,7.8,5.6,g)}
 for(let i=0;i<6;i++){box(.4,3,.4,0xd0d4e4,.05,-9+i*3.6,1.5,12,g)}box(18,.3,.3,0xd0d4e4,.05,0,3,12,g);
 const gh=ell(1.3,1.3,1.3,0x7ff8f0,0,16,0,g);}
