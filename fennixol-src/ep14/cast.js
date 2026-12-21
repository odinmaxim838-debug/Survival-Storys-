// ----- cast & props -----
function topHat(){const g=new THREE.Group();cyl(1.2,1.2,.16,0x16141c,0,0,0,g,24);cyl(.78,.82,1.25,0x1b1824,0,.7,0,g,24);cyl(.84,.84,.28,0x2ad0d8,0,.35,0,g,24);return g}
function shovelP(){const g=new THREE.Group();cyl(.11,.11,4.4,0x8a5a30,0,-2.2,0,g,8);box(.9,.22,.22,0x6a4020,.05,0,-.1,0,g);const b=box(1.15,1.5,.14,0xc4cbd8,.05,0,-4.55,0,g);b.rotation.x=.0;box(1.0,.5,.2,0x8a92a4,.04,0,-3.9,0,g);return g}
function tridentP(){const g=new THREE.Group();const gm=new THREE.MeshStandardMaterial({color:0xffc81c,emissive:0xff9a00,emissiveIntensity:1.4,roughness:.22,metalness:.7});
 const part=(geo,x,y,z,rx=0,rz=0)=>{const m=new THREE.Mesh(geo,gm);m.position.set(x,y,z);m.rotation.set(rx,0,rz);g.add(m);return m};
 part(new THREE.CylinderGeometry(.16,.2,6.2,14),0,0,0);
 part(new THREE.CylinderGeometry(0,.34,1.7,14),0,3.9,0);
 for(const s of[-1,1]){part(new THREE.BoxGeometry(.2,1.5,.28),s*1.0,2.75,0);part(new THREE.CylinderGeometry(0,.3,1.4,12),s*1.0,4.2,0);part(new THREE.BoxGeometry(1.1,.2,.28),s*.5,2.05,0)}
 part(new THREE.BoxGeometry(2.4,.22,.3),0,2.0,0);part(new THREE.SphereGeometry(.34,14,10),0,-3.2,0);part(new THREE.TorusGeometry(.32,.1,8,16),0,1.4,0,Math.PI/2);
 g.userData.mat=gm;return g}
const max=avatar({id:'max',shirt:0x0f0f13,pants:0x111116,skin:0xefcfa6,hair:0x2b1d13});
const boss=avatar({id:'mayor',boss:true,shirt:0x4a2a8a,hair:0xd8d8e0,glasses:true,stache:true});
const hat=topHat();hat.position.set(0,.8,-.05);boss.head.add(hat);
const VIL=[];{seed=31;const hairs=[0x17110f,0x5a3418,0xd8a030,0x2b1d13,0x8a3a1c];for(let i=0;i<6;i++){const l=looks();VIL.push(avatar({id:'kid',shirt:l.shirt,pants:l.pants,skin:l.skin,hair:hairs[i%5]}))}}
const shovel=shovelP();max.g.add(shovel);
const trident=tridentP();trident.visible=false;town.add(trident);
const tGlow=new THREE.Mesh(new THREE.SphereGeometry(1.9,20,14),new THREE.MeshBasicMaterial({color:0xffb830,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));tGlow.visible=false;town.add(tGlow);
town.add(max.g,boss.g,...VIL.map(v=>v.g));
const iceBox=box(3.6,7.6,3.6,new THREE.MeshBasicMaterial({color:0xa8ecff,transparent:true,opacity:.42,depthWrite:false}),.5,0,3.8,0);iceBox.visible=false;iceBox.castShadow=false;town.add(iceBox);
// Fels
const rock=group(town,PIT.x,0,PIT.z);{box(2.2,1.6,2,0x8a8e9c,.3,0,.8,0,rock);box(1.4,1.1,1.5,0x9a9eac,.25,.6,1.5,.2,rock);box(1.2,.9,1.2,0x70747f,.2,-.7,1.2,.3,rock)}rock.visible=false;
// Partikel: Erde, Muenzen, schwebende Wuerfel
const DN=240;const dirt=[];for(let i=0;i<DN;i++){const m=box(.45,.45,.45,[0x6a3e22,0x8a5a34,0x5a3418,0x4fa83a][i%4],.06,0,0,0);m.visible=false;m.castShadow=false;town.add(m);dirt.push(m)}
const DB=[];let dbN=0;function burst(t0,x,y,z,n,spd,life=1.1){DB.push({t0,x,y,z,n,spd,life,b:dbN});dbN+=n}
const CN=30;const coins=[];for(let i=0;i<CN;i++){const m=cyl(.5,.5,.12,0xfff0b0,0,0,0,undefined,18);m.rotation.z=Math.PI/2;m.castShadow=false;m.visible=false;town.add(m);coins.push(m)}
const CB=[];let cbN=0;function coinBurst(t0,n){CB.push({t0,n,b:cbN});cbN+=n}
const FN=26;const flt=[];for(let i=0;i<FN;i++){const m=box(.5,.5,.5,[0x8a5a34,0x6a3e22,0x7ff8f0][i%3],.06,0,0,0);m.visible=false;m.castShadow=false;town.add(m);flt.push(m)}
const zT=[0,1,2];
