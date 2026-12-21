// ================= EP16: IN THIS TOWN HIDING YOUR CRUSH MAKES IT RAIN (crush Lily) =================
const hash=(a,b)=>{let x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x)};
const heartTex=canvasTex(128,128,x=>{x.fillStyle='#ff3d78';x.strokeStyle='#fff';x.lineWidth=7;x.beginPath();x.moveTo(64,114);x.bezierCurveTo(4,70,16,12,64,42);x.bezierCurveTo(112,12,124,70,64,114);x.fill();x.stroke()});
const HMX=400,HX=-400;
const town=scene('#2f8cff','#ffe6f4');
const hm=group(town,HMX,0,0),hw=group(town,HX,0,0);
// ----- living room -----
{const g=hm;box(90,1,60,0xb07a48,0,0,-.5,0,g);for(let x=-44;x<=44;x+=4)box(.12,.02,60,0x8a5a32,0,x,.02,0,g);
 box(90,28,1,0xf3b98a,0,0,14,-10,g);box(90,1.4,1.2,0xffffff,0,0,.7,-9.6,g);box(18,.08,10,0xc8323c,0,0,.05,3,g);box(15,.1,8,0xf0c060,0,0,.08,3,g);
 // window
 box(10,8,.4,0xffffff,.1,-9,11,-9.4,g);box(9,7,.3,new THREE.MeshBasicMaterial({color:0x9fd4ff}),0,-9,11,-9.2,g);box(.3,7,.4,0xffffff,0,-9,11,-9,g);box(9,.3,.4,0xffffff,0,-9,11,-9,g);
 for(const x of[-15,-3])box(2.2,9.6,.7,0x8a2ab8,.3,x,11,-8.8,g);
 // couch
 box(13,2.2,4.4,0x2f6ad8,.6,2,1.5,-5.6,g);box(13,4.2,1.6,0x2a5fc0,.7,2,3.6,-7.4,g);for(const x of[-5.2,9.2])box(1.8,3.6,4.6,0x2a5fc0,.7,x,2,-5.6,g);for(const x of[-1,5])box(4,1.6,.9,0xffd21c,.5,x,3.4,-6.2,g);
 // tv
 box(8,1.6,2.4,0x5a3a1a,.2,15,.8,-7.6,g);box(8.4,5,.5,0x15151c,.2,15,4.4,-8,g);box(7.6,4.3,.2,new THREE.MeshBasicMaterial({color:0x66e0ff}),0,15,4.4,-7.7,g);
 // lamp + pictures
 cyl(.15,.15,8,0x333340,-16,4,-6,g);cyl(1,1.8,2,new THREE.MeshBasicMaterial({color:0xfff0b0}),-16,8.4,-6,g);
 for(const[x,c]of[[3,0x2fa85a],[9,0xe0502a]]){box(4,3.2,.3,0x5a2a10,.1,x,11,-9.4,g);box(3.4,2.6,.2,c,0,x,11,-9.2,g)}}
// ----- school hallway -----
{const g=hw;const ft=canvasTex(128,128,(x)=>{x.fillStyle='#e8dcc0';x.fillRect(0,0,128,128);x.fillStyle='#b7a88a';x.fillRect(0,0,64,64);x.fillRect(64,64,64,64)});ft.wrapS=ft.wrapT=THREE.RepeatWrapping;ft.repeat.set(48,16);
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(120,40),new THREE.MeshStandardMaterial({map:ft,roughness:.5}));fl.rotation.x=-Math.PI/2;fl.position.set(0,0,14);fl.receiveShadow=true;g.add(fl);
 box(140,28,1,0xcfe3f2,0,0,14,-7,g);box(140,1.2,1.2,0x5a7ab0,0,0,.6,-6.4,g);
 const cols=[0x2f6ad8,0xe0502a,0x2fa85a,0xe8b61c,0x8a3ae0];for(let i=0,x=-68;x<68;x+=2.7,i++){box(2.5,9.4,1.3,cols[(i*7)%5],.08,x,5.6,-6,g);box(1.6,.25,.2,0x222222,0,x,8.8,-5.3,g);box(.3,.9,.2,0xd8d8e0,.05,x+.8,5,-5.3,g);box(1.5,.2,.1,0x111111,0,x,7.4,-5.3,g)}
 box(140,.3,.8,0xffc81c,0,0,.12,-4.5,g);
 const sg=canvasTex(640,200,(x)=>{x.fillStyle='#1238d8';x.fillRect(0,0,640,200);x.fillStyle='#fff';x.font='bold 78px sans-serif';x.textAlign='center';x.fillText('NO HIDDEN',320,85);x.fillText('CRUSHES',320,170)});
 for(const x of[-12,6,24]){const s=new THREE.Mesh(new THREE.PlaneGeometry(7,2.2),new THREE.MeshBasicMaterial({map:sg}));s.position.set(x,13,-6.4);g.add(s)}
 for(const x of[-30,30])box(.4,20,.5,0xf4f4f4,0,x,10,-6.2,g)}
// ----- weather -----
function cloudP(){const g=new THREE.Group();const m=new THREE.MeshStandardMaterial({color:0x9aa3b8,roughness:.9});
 for(const[x,y,z,r]of[[0,0,0,1.15],[-1.1,-.15,0,.85],[1.1,-.15,0,.85],[-.55,.5,0,.8],[.6,.45,.1,.85],[-1.8,-.3,0,.55],[1.8,-.3,0,.55]])ell(r,r*.8,r*.8,m,x,y,z,g);
 const rm=new THREE.MeshBasicMaterial({color:0x3fb4ff,transparent:true,opacity:.85});const drops=[];for(let i=0;i<46;i++){const d=new THREE.Mesh(new THREE.CapsuleGeometry(.055,.32,3,6),rm);town.add(d);drops.push(d)}
 g.userData={m,drops};town.add(g);return g}
function boltP(){const g=new THREE.Group();const m=new THREE.MeshBasicMaterial({color:0xfff36a});for(const[x,y,r,l]of[[0,-.6,.45,1.5],[-.05,-1.5,-.7,1.1],[0,-2.3,.45,1.5]]){const b=box(.26,l,.2,m,0,x,y,0,g);b.rotation.z=r}town.add(g);g.visible=false;return g}
function brolly(){const g=new THREE.Group();cyl(.08,.08,4.2,0x5a3a1a,0,1.7,0,g,10);
 const um=new THREE.MeshStandardMaterial({color:0x1238d8,roughness:.45,side:THREE.DoubleSide}),um2=new THREE.MeshStandardMaterial({color:0x2a62f0,roughness:.45,side:THREE.DoubleSide});
 for(let i=0;i<8;i++){const w=new THREE.Mesh(new THREE.SphereGeometry(3.4,6,10,i*Math.PI/4,Math.PI/4,0,Math.PI*.33),i%2?um:um2);w.scale.y=.6;w.position.y=2.0;w.castShadow=true;g.add(w)}
 const st=canvasTex(128,128,x=>{x.fillStyle='#ffd21c';x.strokeStyle='#6a4a00';x.lineWidth=6;x.beginPath();for(let i=0;i<10;i++){const r=i%2?24:56,a=-Math.PI/2+i*Math.PI/5;x.lineTo(64+Math.cos(a)*r,66+Math.sin(a)*r)}x.closePath();x.fill();x.stroke()});
 const s=new THREE.Mesh(new THREE.PlaneGeometry(1.3,1.3),new THREE.MeshBasicMaterial({map:st,transparent:true,side:THREE.DoubleSide}));s.position.set(0,3.55,2.55);s.rotation.x=-.75;g.add(s);
 ell(.16,.16,.16,0xffd21c,0,4.1,0,g);town.add(g);return g}
function blowerP(){const g=new THREE.Group();box(1.1,1.1,1.5,0xe8461c,.3,0,0,0,g);const t=cyl(.3,.5,2.6,0x333340,0,0,1.9,g,12);t.rotation.x=Math.PI/2;box(.3,.6,.9,0x222222,.1,0,.75,0,g);town.add(g);return g}
