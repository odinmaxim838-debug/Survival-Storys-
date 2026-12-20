// ----- characters & props -----
function fishP(){const g=new THREE.Group();ell(.95,.5,.38,0xff8a2a,0,0,0,g);ell(.6,.3,.4,0xffd08a,.1,-.18,0,g);const t=ell(.38,.55,.12,0xff5a1a,-1.0,0,0,g);t.rotation.z=.5;const t2=ell(.38,.55,.12,0xff5a1a,-1.0,0,0,g);t2.rotation.z=-.5;
 ell(.2,.2,.1,0xffffff,.62,.14,.34,g);ell(.09,.09,.06,0x111111,.67,.14,.42,g);ell(.34,.2,.1,0xff5a1a,.05,.5,0,g);g.scale.setScalar(1.35);return g}
function cupcakeP(){const g=new THREE.Group();cyl(.5,.38,.55,0xe8b070,0,0,0,g,14);ell(.6,.38,.6,0xff7ac8,0,.42,0,g);ell(.38,.3,.38,0xff9ad4,0,.72,0,g);ell(.14,.14,.14,0xe8222e,0,1.02,0,g);g.scale.setScalar(1.3);return g}
const LILY={id:'lily',shirt:0x15151c,pants:0xe0a878,skin:0xd9a272,hair:0x0c0a10};
const hero=avatar({id:'hero',shirt:0x1238d8,stripe:0xf0a81c,hair:0x3a2214,pack:0x2a8a4a}),mia=avatar({id:'mia',shirt:0xe83b9c,pants:0x4a3a8a,hair:0x4a2a14,bun:true,skin:0xf0c090,pack:0xffd21c}),
 mayor=avatar({id:'mayor',shirt:0x1b9a52,stripe:0xffc81c,hair:0xd8d8e0,glasses:true,stache:true}),lily=avatar(LILY);
const mCrown=crown();mCrown.position.set(0,1.05,-.05);mayor.head.add(mCrown);
const crownI=crown();crownI.scale.setScalar(1.7);
const fishI=fishP(),cupI=cupcakeP();
town.add(hero.g,mia.g,mayor.g,lily.g,crownI,fishI,cupI);
const gary=elephant();town.add(gary);
const HN=90;const hearts=[];for(let i=0;i<HN;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:heartTex,transparent:true,depthWrite:false,fog:false}));m.visible=false;m.renderOrder=6;town.add(m);hearts.push(m)}
const HE=[];let hb=0;function addHearts(t0,x,y,z,n,dur=2.2,spread=3){HE.push({t0,x,y,z,n,dur,spread,b:hb});hb+=n}
