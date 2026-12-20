// ================= EP13: IN THIS TOWN YOU GIVE YOUR CRUSH WHAT YOU HOLD (crush Lily, school) =================
const hash=(a,b)=>{let x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x)};
const heartTex=canvasTex(128,128,x=>{x.fillStyle='#ff3d78';x.strokeStyle='#fff';x.lineWidth=7;x.beginPath();x.moveTo(64,114);x.bezierCurveTo(4,70,16,12,64,42);x.bezierCurveTo(112,12,124,70,64,114);x.fill();x.stroke()});
function hbell(){const g=new THREE.Group();const pts=[];for(let i=0;i<=12;i++){const k=i/12;pts.push(new THREE.Vector2(.12+Math.pow(k,2)*.62+(k>.9?.06:0),-k*.9))}
 const b=new THREE.Mesh(new THREE.LatheGeometry(pts,24),new THREE.MeshStandardMaterial({color:0xffc81c,roughness:.25,metalness:.6,side:THREE.DoubleSide}));b.castShadow=true;g.add(b);
 cyl(.09,.09,.7,0x7a3b12,0,.4,0,g,8);ell(.14,.14,.14,0x333333,0,-.95,0,g);return g}
const CX=400,HX=-400;
const town=scene('#2f8cff','#ffe6f4');
const cr=group(town,CX,0,0),hw=group(town,HX,0,0);
// ----- classroom -----
{const g=cr;box(80,1,60,0xc89a62,0,0,-.5,0,g);for(let x=-38;x<=38;x+=4)box(.12,.02,60,0xa87a44,0,x,.02,0,g);
 box(80,24,1,0xf6ecd0,0,0,12,-12,g);box(80,2,1.2,0x7a4a24,0,0,1,-11.6,g);
 const bt=canvasTex(1024,448,(x,w,h)=>{x.fillStyle='#1f3a2e';x.fillRect(0,0,w,h);x.fillStyle='#eef6ee';x.font='bold 92px sans-serif';x.fillText('TEST: HOLD ON',50,150);x.font='64px sans-serif';x.fillText('hands can not lie...',50,260);x.fillStyle='#ffd21c';x.fillText('1 + 1 = ?',50,380)});
 const bd=new THREE.Mesh(new THREE.PlaneGeometry(19,8.3),new THREE.MeshBasicMaterial({map:bt}));bd.position.set(0,10.5,-11.4);g.add(bd);box(20,.5,.5,0x7a4a24,0,0,6.2,-11.3,g);box(20,.5,.5,0x7a4a24,0,0,14.8,-11.3,g);for(const x of[-10,10])box(.5,8.8,.5,0x7a4a24,0,x,10.5,-11.3,g);box(19,.3,.7,0xe8e0d0,.05,0,6,-11,g);
 for(const x of[-17,17]){box(7,8,.4,0x7a4a24,.1,x,11,-11.4,g);box(6,7,.3,new THREE.MeshBasicMaterial({color:0xbfe4ff}),.05,x,11,-11.2,g);box(.3,7,.4,0x7a4a24,0,x,11,-11.1,g);box(6,.3,.4,0x7a4a24,0,x,11,-11.1,g)}
 const ck=canvasTex(128,128,(x)=>{x.fillStyle='#fff';x.beginPath();x.arc(64,64,58,0,7);x.fill();x.strokeStyle='#222';x.lineWidth=8;x.stroke();x.lineWidth=6;x.beginPath();x.moveTo(64,64);x.lineTo(64,24);x.moveTo(64,64);x.lineTo(92,74);x.stroke()});
 const cm=new THREE.Mesh(new THREE.CircleGeometry(1.7,28),new THREE.MeshBasicMaterial({map:ck}));cm.position.set(-24,15,-11.3);g.add(cm);
 const pt=canvasTex(256,320,(x)=>{x.fillStyle='#ffe8a0';x.fillRect(0,0,256,320);x.fillStyle='#c81420';x.font='bold 70px sans-serif';x.textAlign='center';x.fillText('NO',128,100);x.fillText('LYING',128,180);x.font='60px sans-serif';x.fillText('DING!',128,270)});
 const pm=new THREE.Mesh(new THREE.PlaneGeometry(3.2,4),new THREE.MeshBasicMaterial({map:pt}));pm.position.set(-24,9,-11.3);g.add(pm);
 box(2,10,2,0x3a5a9a,.2,28,5,-8,g);
 const d1=desk();d1.scale.setScalar(1.25);d1.position.set(-4.5,0,7.4);g.add(d1);const d2=desk();d2.scale.setScalar(1.25);d2.position.set(4.5,0,7.4);g.add(d2);
 for(const x of[-9,-3,3,9]){const d=desk();d.scale.setScalar(1.2);d.position.set(x,0,.6);g.add(d)}
 for(const x of[-6,0,6]){const d=desk();d.scale.setScalar(1.2);d.position.set(x,0,-4.8);g.add(d)}}
// ----- hallway -----
{const g=hw;const ft=canvasTex(128,128,(x,w,h)=>{x.fillStyle='#e8dcc0';x.fillRect(0,0,w,h);x.fillStyle='#b7a88a';x.fillRect(0,0,64,64);x.fillRect(64,64,64,64)});ft.wrapS=ft.wrapT=THREE.RepeatWrapping;ft.repeat.set(48,16);
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(120,40),new THREE.MeshStandardMaterial({map:ft,roughness:.5}));fl.rotation.x=-Math.PI/2;fl.position.set(0,0,14);fl.receiveShadow=true;g.add(fl);
 box(140,18,1,0xcfe3f2,0,0,9,-7,g);box(140,1.2,1.2,0x5a7ab0,0,0,.6,-6.4,g);
 const cols=[0x2f6ad8,0xe0502a,0x2fa85a,0xe8b61c,0x8a3ae0];for(let i=0,x=-68;x<68;x+=2.7,i++){box(2.5,9.4,1.3,cols[(i*7)%5],.08,x,5.6,-6,g);box(1.6,.25,.2,0x222,0,x,8.8,-5.3,g);box(.3,.9,.2,0xd8d8e0,.05,x+.8,5,-5.3,g);box(1.5,.2,.1,0x111,0,x,7.4,-5.3,g)}
 box(140,.3,.8,0xffc81c,0,0,.12,-4.5,g);
 const sg=canvasTex(512,160,(x)=>{x.fillStyle='#c81420';x.fillRect(0,0,512,160);x.fillStyle='#fff';x.font='bold 84px sans-serif';x.textAlign='center';x.fillText('NO RUNNING',256,112)});
 for(const x of[-6,16,40]){const sm2=new THREE.Mesh(new THREE.PlaneGeometry(7,2.2),new THREE.MeshBasicMaterial({map:sg}));sm2.position.set(x,13,-6.4);g.add(sm2)}
 for(const x of[-30,30]){box(.4,16,.5,0xf4f4f4,0,x,9,-6.2,g)}}
