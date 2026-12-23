const LILY={id:'lily',shirt:0x15151c,pants:0xe0a878,skin:0xd9a272,hair:0x26161d};
const hero=avatar({id:'hero',shirt:0x1238d8,stripe:0xf0a81c,hair:0x3a2214,pack:0x2a8a4a}),mia=avatar({id:'mia',shirt:0xe83b9c,pants:0x4a3a8a,hair:0x4a2a14,bun:true,skin:0xf0c090,pack:0xffd21c}),
 mayor=avatar({id:'mayor',shirt:0x1b9a52,stripe:0xffc81c,hair:0xd8d8e0,glasses:true,stache:true}),lily=avatar(LILY);
const mCrown=crown();mCrown.position.set(0,1.05,-.05);mayor.head.add(mCrown);
town.add(hero.g,mia.g,mayor.g,lily.g);
const gary=elephant();town.add(gary);
const HN=90;const hearts=[];for(let i=0;i<HN;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:heartTex,transparent:true,depthWrite:false,fog:false}));m.visible=false;m.renderOrder=6;town.add(m);hearts.push(m)}
const HE=[];let hb=0;function addHearts(t0,x,y,z,n,dur=2.2,spread=3){HE.push({t0,x,y,z,n,dur,spread,b:hb});hb+=n}
// Ghost: eigene Materialkopien pro Figur, damit Transparenz nur diese Figur trifft
function ghostify(c,id){const ms=[];c.g.traverse(o=>{if(o.isMesh&&o.material&&!Array.isArray(o.material)&&!o.userData.cl){o.userData.cl=1;o.material=o.material.clone();o.material.userData={};ms.push(o.material)}});
 const FA=facesFor(id);return{ms,FA,set(a){a=Math.max(.05,Math.min(1,a));const tr=a<.995;for(const m of ms){m.transparent=true;m.opacity=a;m.depthWrite=!tr}for(const k in FA){FA[k].opacity=a;FA[k].depthWrite=!tr}}}}
const gH=ghostify(hero,'hero'),gL=ghostify(lily,'lily'),gM=ghostify(mia,'mia');
