// ----- cast & props -----
function topHat(){const g=new THREE.Group();cyl(1.2,1.2,.16,0x16141c,0,0,0,g,24);cyl(.78,.82,1.25,0x1b1824,0,.7,0,g,24);cyl(.84,.84,.28,0x2ad0d8,0,.35,0,g,24);return g}
function shovelP(bl=0xc4cbd8,hd=0x8a5a30,bl2=0x8a92a4,hd2=0x6a4020){const g=new THREE.Group();cyl(.11,.11,4.4,hd,0,-2.2,0,g,8);box(.9,.22,.22,hd2,.05,0,-.1,0,g);const b=box(1.15,1.5,.14,bl,.05,0,-4.55,0,g);b.rotation.x=.0;box(1.0,.5,.2,bl2,.04,0,-3.9,0,g);return g}
function drillP(){const g=new THREE.Group();cyl(.14,.14,4.2,0xd8dce8,0,-2.1,0,g,10);cyl(.4,.4,1.4,0xc0c6d6,0,-.4,.0,g,12);cyl(.42,.42,.28,0xffc81c,0,-1.2,0,g,12);box(1.1,.2,.2,0x40485a,.04,0,.5,0,g);const bit=group(g,0,-4.5,0);const cn=new THREE.Mesh(new THREE.ConeGeometry(.5,1.6,10),M(0xe0e6f4));cn.rotation.x=Math.PI;bit.add(cn);g.userData.bit=bit;return g}
function tridentP(){const g=new THREE.Group();const gm=new THREE.MeshStandardMaterial({color:0xffc81c,emissive:0xff9a00,emissiveIntensity:1.4,roughness:.22,metalness:.7});
 const part=(geo,x,y,z,rx=0,rz=0)=>{const m=new THREE.Mesh(geo,gm);m.position.set(x,y,z);m.rotation.set(rx,0,rz);g.add(m);return m};
 part(new THREE.CylinderGeometry(.16,.2,6.2,14),0,0,0);
 part(new THREE.CylinderGeometry(0,.34,1.7,14),0,3.9,0);
 for(const s of[-1,1]){part(new THREE.BoxGeometry(.2,1.5,.28),s*1.0,2.75,0);part(new THREE.CylinderGeometry(0,.3,1.4,12),s*1.0,4.2,0);part(new THREE.BoxGeometry(1.1,.2,.28),s*.5,2.05,0)}
 part(new THREE.BoxGeometry(2.4,.22,.3),0,2.0,0);part(new THREE.SphereGeometry(.34,14,10),0,-3.2,0);part(new THREE.TorusGeometry(.32,.1,8,16),0,1.4,0,Math.PI/2);
 g.userData.mat=gm;return g}
const max=avatar({id:'max',shirt:0x0f0f13,pants:0x111116,skin:0xefcfa6,hair:0x2b1d13});
const hat=topHat();
const tools=new Map();
const equip=(c,sh)=>{c.g.add(sh);sh.visible=false;tools.set(c,sh);return c};
const kid=(shirt,pants,skin,hair,o={})=>avatar({id:'kid',shirt,pants,skin,hair,...o});
// reiche Familie (lila/weiss, Diamant-Ausruestung)
const kl=(k,shirt,pants,skin,hair,o)=>avatar({id:'kid',look:1,fk:k,shirt,pants,skin,hair,...o});
const rd=kl('rd',0x241a42,0x1a1630,0xf0c090,0x17110f,{look:'suit',c2:0x2ad0d8,hs:'side',fs:{brow:'#111',bw:13,stache:1,es:.85},acc:['monocle']});const rdHat=topHat();rdHat.position.set(0,.8,-.05);rd.head.add(rdHat);
const rm=kl('rm',0x7a35d8,0xf2f2f8,0xffd7ae,0xd8a030,{look:'dress',c2:0xf2f2f8,hs:'long',fs:{glasses:1,lash:1,lip:'#d02060',es:.9},acc:['pearls']});
const rk=kl('rk',0xf2f2f8,0x1a1630,0xd99a5b,0x4a2a14,{look:'jersey',c2:0x5a2ac0,num:'1',hs:'bowl',fs:{es:.8,bw:13,brow:'#4a2a14'}});
const RICH=[rd,rm,rk];
// arme Familie (braun/grau, geflickt)
const pd=kl('pd',0x9a8a6a,0x3a3028,0xd99a5b,0x2b1d13,{look:'patch',c2:0x6a5a48,hs:'buzz',acc:['beanie'],cc:0x6a5a48,fs:{brow:'#2a1a10',bw:14,stub:1,wrink:1,es:.85}});
const pm=kl('pm',0x8a6a5a,0x4a3a34,0xf0c090,0x5a3418,{look:'apron',c2:0x6a3a2a,hs:'bun',acc:['bandana'],cc:0xb04a3a,fs:{lash:1,lip:'#a04050',es:1.05,brow:'#3a2010',bw:8}});
const pe=kl('pe',0x9a8a6a,0x6a5a48,0xf0c090,0xd8a030,{look:'dress',c2:0xb04a3a,hs:'pigs',acc:['flower'],fs:{freck:1,es:1.3,tooth:1,brow:'#a07020',bw:7}});pe.g.userData.sc=.74;
const POOR=[pd,pm,pe];
const VIL=[];{const V6=[
 ['v0',0x17b58a,0x20232e,0x8a5330,0x17110f,{look:'hoodie',c2:0xffffff,hs:'afro',acc:['goggles'],fs:{es:1.2,bw:9}}],
 ['v1',0xf2f2f2,0x333a55,0xf0c090,0xff2a6a,{look:'vest',c2:0x6b3b2a,hs:'mohawk',fs:{glasses:1,es:.9,bw:12}}],
 ['v2',0xe84a2a,0x1b4fd0,0xffd7ae,0x8a3a1c,{look:'sweater',c2:0xf0f0f0,hs:'curly',acc:['scarf'],cc:0xffd21c,fs:{anime:1}}],
 ['v3',0xf0c020,0x2a3a55,0xd99a5b,0xcfcfd8,{look:'overalls',c2:0x2a5ac0,hs:'buzz',acc:['cap','backpack'],cc:0x2a8cf0,fs:{stub:1,wrink:1,bw:14,es:.8,brow:'#8a8a90'}}],
 ['v4',0xe83b9c,0xf4f4f8,0x8a5330,0x17110f,{look:'dress',c2:0xffffff,hs:'long',acc:['bow'],fs:{lash:1,lip:'#ff5a7a',es:1.1}}],
 ['v5',0x2a8cf0,0x1a1a22,0xf0c090,0xd8a030,{look:'jersey',c2:0xffd21c,num:'7',hs:'tall',acc:['band'],cc:0xe8461c,fs:{scar:1,tooth:1,bw:12}}]];
 for(const[k,sh,pa,sk,ha,o]of V6)VIL.push(kl(k,sh,pa,sk,ha,o))}
const rustSh=shovelP(0x8a4a2a,0x6a4a2a,0x5a3018,0x4a3018);
equip(max,rustSh);const shovel=rustSh;
equip(pd,shovelP(0x8a4a2a,0x6a4a2a,0x5a3018,0x4a3018));equip(pm,shovelP(0x7a5a3a,0x6a4a2a,0x5a3018,0x4a3018));equip(pe,shovelP(0x7a5a3a,0x6a4a2a,0x5a3018,0x4a3018));
const dr=drillP();equip(rd,dr);
const dshov=()=>shovelP(0x7ff8f0,0xf4f4f8,0xb8fff8,0xffc81c);
equip(rm,dshov());equip(rk,dshov());
VIL.forEach(v=>equip(v,shovelP()));
const ALL=[max,...RICH,...POOR,...VIL];
const trident=tridentP();trident.visible=false;town.add(trident);
const tGlow=new THREE.Mesh(new THREE.SphereGeometry(1.9,20,14),new THREE.MeshBasicMaterial({color:0xffb830,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));tGlow.visible=false;town.add(tGlow);
town.add(...ALL.map(v=>v.g));
const iceBox=box(3.6,7.6,3.6,new THREE.MeshBasicMaterial({color:0xa8ecff,transparent:true,opacity:.42,depthWrite:false}),.5,0,3.8,0);iceBox.visible=false;iceBox.castShadow=false;town.add(iceBox);

// ---------- echte Relikt-Modelle ----------
const sm_=(col,o={})=>new THREE.MeshStandardMaterial({color:col,roughness:.4,metalness:0,flatShading:false,...o});
const goldM=()=>sm_(0xffc81c,{metalness:.8,roughness:.25,emissive:0x6a3a00,emissiveIntensity:.5});
const mk=(g,m,p,x=0,y=0,z=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;p.add(o);return o};
function mkCrown(){const g=new THREE.Group();const gm=goldM();
 mk(new THREE.CylinderGeometry(.9,.78,.55,28,1,true),gm,g,0,.28,0).material.side=THREE.DoubleSide;
 mk(new THREE.TorusGeometry(.84,.07,8,28),gm,g,0,.02,0).rotation.x=Math.PI/2;mk(new THREE.TorusGeometry(.9,.07,8,28),gm,g,0,.56,0).rotation.x=Math.PI/2;
 for(let i=0;i<6;i++){const a=i/6*Math.PI*2;const x=Math.cos(a)*.86,z=Math.sin(a)*.86;mk(new THREE.ConeGeometry(.2,.75,8),gm,g,x,.9,z);mk(new THREE.SphereGeometry(.12,10,8),sm_(0xfff4f8,{roughness:.15}),g,x,1.32,z);
  mk(new THREE.OctahedronGeometry(.13),sm_(i%2?0xe8203a:0x2ad0f0,{roughness:.1,emissive:i%2?0x600010:0x105870,emissiveIntensity:.8}),g,Math.cos(a+.5)*.88,.3,Math.sin(a+.5)*.88)}
 mk(new THREE.SphereGeometry(.42,16,10,0,7,0,Math.PI/2),sm_(0x7a1a8a,{roughness:.8}),g,0,.52,0);g.scale.setScalar(1.35);return g}
function mkDiamond(){const g=new THREE.Group();const m=sm_(0xc8fbff,{roughness:.05,metalness:.1,emissive:0x30c0e0,emissiveIntensity:.7,flatShading:true});
 mk(new THREE.ConeGeometry(1,1.1,8),m,g,0,-.55,0).rotation.x=Math.PI;mk(new THREE.CylinderGeometry(.62,1,.45,8),m,g,0,.22,0);mk(new THREE.CylinderGeometry(.62,.62,.04,8),sm_(0xffffff,{emissive:0xffffff,emissiveIntensity:.6}),g,0,.45,0);g.scale.setScalar(1.15);return g}
function mkChalice(){const g=new THREE.Group();const gm=goldM();const pts=[[0.001,0],[.62,0],[.66,.12],[.2,.34],[.14,.5],[.2,.95],[.78,1.25],[.86,2.0],[.78,2.0],[.7,1.3],[.001,1.2]].map(p=>new THREE.Vector2(p[0],p[1]));
 const l=mk(new THREE.LatheGeometry(pts,28),gm,g,0,-1,0);l.material.side=THREE.DoubleSide;
 for(let i=0;i<5;i++){const a=i/5*Math.PI*2;mk(new THREE.SphereGeometry(.11,10,8),sm_(i%2?0xe8203a:0x2ad0f0,{roughness:.1}),g,Math.cos(a)*.84,.62,Math.sin(a)*.84)}
 mk(new THREE.TorusGeometry(.16,.05,8,16),gm,g,0,-.5,0).rotation.x=Math.PI/2;g.scale.setScalar(1.05);return g}
function mkBone(){const g=new THREE.Group();const m=sm_(0xe8e0c8,{roughness:.9});mk(new THREE.CylinderGeometry(.14,.14,1.6,10),m,g).rotation.z=Math.PI/2;
 for(const sx of[-1,1])for(const sz of[-1,1])mk(new THREE.SphereGeometry(.23,12,10),m,g,sx*.86,0,sz*.13);g.scale.setScalar(1.25);return g}
function mkShell(){const g=new THREE.Group();const geo=new THREE.SphereGeometry(.9,32,14,0,Math.PI*2,0,Math.PI/2);const p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);const a=Math.atan2(z,x);const k=1+.09*Math.sin(a*10);p.setX(i,x*k);p.setZ(i,z*k)}geo.computeVertexNormals();
 const s=mk(geo,sm_(0xf4cdb8,{roughness:.55}),g);s.scale.set(1,.5,1);mk(new THREE.BoxGeometry(.55,.12,.2),sm_(0xd8a890),g,0,.02,-.86);g.rotation.x=-.25;return g}
function mkBoot(){const g=new THREE.Group();const m=sm_(0x6a4a2a,{roughness:.95});mk(new RoundedBoxGeometry(1.7,.34,.8,3,.12),sm_(0x2a1a10,{roughness:1}),g,.25,-.35,0);
 mk(new THREE.CylinderGeometry(.42,.48,1.2,14),m,g,-.2,.3,0);mk(new THREE.SphereGeometry(.5,14,10),m,g,.65,-.1,0).scale.set(1.1,.7,.9);
 mk(new THREE.TorusGeometry(.3,.06,8,14),sm_(0x2a1a10),g,-.2,.92,0).rotation.x=Math.PI/2;g.scale.setScalar(1.1);return g}
function mkCan(){const g=new THREE.Group();const m=sm_(0x9ea2ac,{metalness:.6,roughness:.45});mk(new THREE.CylinderGeometry(.5,.5,1.1,20),m,g);
 for(const y of[-.3,0,.3])mk(new THREE.TorusGeometry(.5,.03,6,20),sm_(0x7a7e88,{metalness:.6}),g,0,y,0).rotation.x=Math.PI/2;
 mk(new THREE.CylinderGeometry(.44,.44,.04,20),sm_(0x3a3a44),g,0,.56,0);mk(new THREE.BoxGeometry(.34,.5,.03),sm_(0xb04a2a),g,.2,.1,.5).rotation.z=.2;g.rotation.z=.5;return g}
const RARE=[mkCrown(),mkDiamond(),mkChalice()],JUNK=[mkBone(),mkShell(),mkBoot(),mkCan()];
[...RARE,...JUNK].forEach(o=>{o.visible=false;town.add(o)});
const show=(o,x,y,z,s,t)=>{o.visible=true;o.position.set(x,y,z);o.scale.setScalar(s);o.rotation.y=t*2.2};
// Fels
const rock=group(town,PIT.x,0,PIT.z);{box(2.2,1.6,2,0x8a8e9c,.3,0,.8,0,rock);box(1.4,1.1,1.5,0x9a9eac,.25,.6,1.5,.2,rock);box(1.2,.9,1.2,0x70747f,.2,-.7,1.2,.3,rock)}rock.visible=false;
// Partikel: Erde, Muenzen, schwebende Wuerfel
const DN=520;const dirt=[];for(let i=0;i<DN;i++){const m=new THREE.Mesh(new THREE.DodecahedronGeometry(.3,0),sm_([0x6a3e22,0x8a5a34,0x5a3418,0x4fa83a][i%4],{roughness:1,flatShading:true}));m.visible=false;town.add(m);dirt.push(m)}
const DB=[];let dbN=0;function burst(t0,x,y,z,n,spd,life=1.1){DB.push({t0,x,y,z,n,spd,life,b:dbN});dbN+=n;if(dbN>DN)throw new Error('dirt '+dbN)}
const CN=220;const coins=[];for(let i=0;i<CN;i++){const m=cyl(.5,.5,.12,0xfff0b0,0,0,0,undefined,18);m.rotation.z=Math.PI/2;m.castShadow=false;m.visible=false;town.add(m);coins.push(m)}
const CB=[];let cbN=0;function coinBurst(t0,n,ox=0,oy=CASE.y+1.6,oz=CASE.z+1.6){CB.push({t0,n,b:cbN,ox,oy,oz});cbN+=n;if(cbN>CN)throw new Error('coins '+cbN)}
const FN=26;const flt=[];for(let i=0;i<FN;i++){const m=new THREE.Mesh(i%3==2?new THREE.OctahedronGeometry(.4):new THREE.IcosahedronGeometry(.28,0),sm_([0xb058ff,0xffd24a,0x7ff8f0][i%3],{roughness:.2,emissive:[0x5a20a0,0x805000,0x108090][i%3],emissiveIntensity:.8,flatShading:true}));m.visible=false;town.add(m);flt.push(m)}
const zT=[0,1,2];
