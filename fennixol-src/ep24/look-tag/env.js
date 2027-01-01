// ================= EP19: IN THIS TOWN EVERY WORD COSTS ONE DOLLAR (T1 WORDS) =================
const hash=(a,b)=>{let x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x)};
const PX=-400,CX=400,DNX=800,HLX=-800,CRX=1200,VX=-1200,SX=1600;
const town=scene('#0a62f0','#ffffff');
city(town);cityDetail(town);
const BAS=c=>new THREE.MeshBasicMaterial({color:c});
const tree=(g,x,z,s=1)=>{box(.9*s,3.4*s,.9*s,0x7a4a22,.1,x,1.7*s,z,g);ell(2.6*s,2.2*s,2.6*s,0x2fa83a,x,5*s,z,g);ell(1.9*s,1.6*s,1.9*s,0x3cc248,x+.5*s,6.6*s,z,g)};
const lamp=(g,x,z)=>{box(.4,10,.4,0x2a2a38,.1,x,5,z,g);box(1.8,.7,1.8,BAS(0xfff3b8),.2,x,10.2,z,g)};
const bench=(g,x,z,ry=0)=>{const b=group(g,x,0,z);b.rotation.y=ry;box(5,.4,1.8,0x8a5a30,.1,0,1.5,0,b);box(5,1.4,.3,0x8a5a30,.1,0,2.4,-.8,b);for(const s of[-2.1,2.1])box(.3,1.5,1.5,0x2a2a33,.05,s,.75,0,b)};
const signTex=(w,h,fn)=>canvasTex(w,h,(x)=>{x.textAlign='center';x.textBaseline='middle';fn(x,w,h)});
const bill=(g,x,y,z,ry=0)=>{const b=box(1.4,.18,.7,0x39b25a,.05,x,y,z,g);b.rotation.y=ry;box(.5,.2,.5,0xd8f4de,.05,x,y+.02,z,g).rotation.y=ry;return b};
// ----- plaza with fountain -----
{const g=group(town,PX,0,0);box(170,1,110,0x6cc04a,0,0,-.5,10,g);cyl(15,15,.3,0xd8d0c0,0,.15,6,g,40);cyl(5.2,5.8,1.7,0xe8e8f0,0,.85,-4,g,32);cyl(4.6,4.6,.2,BAS(0x3fb4ff),0,1.6,-4,g,32);cyl(.7,1,4.5,0xe8e8f0,0,3.6,-4,g);ell(1.7,.5,1.7,0xe8e8f0,0,5.8,-4,g);ell(.4,1.4,.4,BAS(0x9fe0ff),0,7,-4,g);
 for(const[x,z,ry]of[[-14,6,.4],[14,6,-.4],[-8,-12,0],[10,-12,0]])bench(g,x,z,ry);
 for(const[x,z]of[[-30,-6],[30,-6],[-40,16],[40,16],[-22,-22],[22,-22]])tree(g,x,z,1.1);
 for(const x of[-18,18])lamp(g,x,-3);
 const cs=[0xe63b2e,0x2050e0,0xf08a1c,0x8a3ae0,0xf2c21c,0x1fb5c8,0xe84a9a];
 for(let i=0,x=-76;x<=76;x+=17,i++){const h=18+hash(i,3)*16;box(15,h,10,new THREE.MeshStandardMaterial({map:wins(['#e63b2e','#2050e0','#f08a1c','#8a3ae0','#f2c21c','#1fb5c8','#e84a9a'][i%7]),roughness:.7}),.2,x,h/2,-36,g);box(16,1,11,0xeeeae2,.1,x,h+.5,-36,g)}
 box(170,2.2,1.2,0x2fa83a,.5,0,1.1,-26,g)}
// ----- classroom -----
{const g=group(town,CX,0,0);box(90,1,56,0xb07a48,0,0,-.5,10,g);for(let x=-44;x<=44;x+=4)box(.12,.02,56,0x8a5a32,0,x,.02,10,g);
 box(90,44,1,0x3fc8d8,0,0,22,-14,g);box(90,1.6,1,0xffffff,.1,0,24.5,-13.3,g);box(1,30,56,0x6bbcb4,0,-45,15,10,g);box(1,30,56,0x6bbcb4,0,45,15,10,g);box(90,1.4,1.2,0xffffff,0,0,.7,-13.4,g);
 box(26,10.4,.5,0x9a5a20,.2,0,16.5,-13.4,g);const bt=signTex(768,300,(x,w,h)=>{x.fillStyle='#1f5a3a';x.fillRect(0,0,w,h);x.fillStyle='#f4f4f0';x.font='100px LG';x.fillText('RULE #1',w/2,112);x.fillStyle='#ffe100';x.font='82px LG';x.fillText("DON'T BE LATE!",w/2,216);x.strokeStyle='#f4f4f0';x.lineWidth=6;x.strokeRect(30,30,w-60,h-60)});
 box(24.4,8.8,.2,new THREE.MeshBasicMaterial({map:bt}),0,0,16.5,-13.1,g);
 box(10,8,.4,0xffffff,.1,26,12,-13.4,g);box(9,7,.3,BAS(0x9fd4ff),0,26,12,-13.2,g);box(.3,7,.4,0xffffff,0,26,12,-13,g);
 const ck=cyl(2,2,.5,0xffffff,-22,15,-13.2,g,30);ck.rotation.x=Math.PI/2;box(.2,1.5,.2,0x222222,0,-22,15.4,-12.9,g);
 for(const[x,c]of[[-34,0xe8461c],[34,0x2f6ad8]]){box(5,6.5,.3,0x5a2a10,.1,x,12,-13.4,g);box(4.4,5.9,.2,c,0,x,12,-13.2,g)}
 for(const x of[-8.4,-2.8,2.8,8.4]){const d=desk();d.position.set(x,0,1.2);g.add(d);const c=chair();c.position.set(x,0,3.9);c.rotation.y=Math.PI;g.add(c)}
 {const d=desk();d.scale.setScalar(1.3);d.position.set(14,0,-9);g.add(d)}
 box(3,3.5,3,0x2fa83a,.5,-30,1.8,-10,g);ell(2,1.6,2,0x3cc248,-30,4.8,-10,g)}
// ----- diner -----
{const g=group(town,DNX,0,0);const ft=canvasTex(128,128,(x)=>{x.fillStyle='#f4f4f4';x.fillRect(0,0,128,128);x.fillStyle='#d8261c';x.fillRect(0,0,64,64);x.fillRect(64,64,64,64)});ft.wrapS=ft.wrapT=THREE.RepeatWrapping;ft.repeat.set(20,14);
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(80,56),new THREE.MeshStandardMaterial({map:ft,roughness:.4}));fl.rotation.x=-Math.PI/2;fl.position.set(0,0,8);fl.receiveShadow=true;g.add(fl);
 box(80,44,1,0xfff0d0,0,0,22,-12,g);for(let x=-38;x<40;x+=8)box(4,44,.2,0xe8461c,0,x,22,-11.4,g);box(1,28,56,0xfff0d0,0,-40,14,8,g);box(1,28,56,0xfff0d0,0,40,14,8,g);
 box(34,4.2,3.4,0xe8461c,.3,0,2.1,-7,g);box(35,.5,4.2,0xf4f4f4,.1,0,4.35,-7,g);
 for(const x of[-12,-4,4,12]){cyl(.25,.25,2.6,0x333340,x,1.3,-3,g,10);cyl(1,1,.6,0xd8261c,x,2.8,-3,g,16)}
 const mt=signTex(640,520,(x,w,h)=>{x.fillStyle='#15151c';x.fillRect(0,0,w,h);x.fillStyle='#ffd21c';x.font='bold 70px sans-serif';x.fillText('MENU',w/2,60);x.fillStyle='#fff';x.font='bold 60px sans-serif';x.textAlign='left';x.fillText('BURGER   $1',50,150);x.fillText('PIZZA       $1',50,230);x.fillText('COFFEE     $1',50,310);x.fillStyle='#ff4a4a';x.fillText('SOUP        $1',50,400)});
 box(11,9,.4,0x5a3a1a,.2,0,13.5,-11.4,g);box(10,8,.2,new THREE.MeshBasicMaterial({map:mt}),0,0,13.5,-11.1,g);
 const nt=signTex(512,160,(x,w,h)=>{x.fillStyle='#15151c';x.fillRect(0,0,w,h);x.fillStyle='#ff5ad0';x.font='bold 120px sans-serif';x.fillText('DINER',w/2,84)});
 box(9,2.8,.3,new THREE.MeshBasicMaterial({map:nt}),0,-9,19.5,-11.3,g);
 for(const x of[-16,0,16]){cyl(.1,.1,4,0x333340,x,20,-6,g,6);ell(1.4,1,1.4,BAS(0xfff0b0),x,17.8,-6,g)}
 box(12,10,.4,0xffffff,.1,26,10,-11.6,g);box(11,9,.3,BAS(0x9fd4ff),0,26,10,-11.4,g)}
// ----- town hall front -----
{const g=group(town,HLX,0,0);box(170,1,100,0xd8d4c8,0,0,-.5,10,g);box(64,28,9,0xf0e6d0,.3,0,14,-16,g);box(70,3,13,0xd8c8a0,.3,0,29.5,-16,g);box(40,3,11,0xc8b890,.2,0,32,-16,g);box(20,3,9,0xb8a880,.2,0,34.5,-16,g);
 for(let x=-28;x<=28;x+=8)if(Math.abs(x)>8)cyl(1.3,1.3,18,0xffffff,x,9,-8.6,g,18);
 for(const s of[-1,1])box(14,.3,7,0x8a2a2a,0,s*0,1,0,g).visible=false;
 box(18,12,.5,0x5a3a1a,.2,0,6.5,-11.2,g);
 box(30,1,10,0xc8b890,.2,0,.5,-5,g);box(24,1,8,0xd8c8a0,.2,0,1.3,-4.4,g);
 box(18,1,8,0xc8b890,.2,0,9.4,-8,g);for(const x of[-8,8])cyl(.8,.8,9,0xffffff,x,4.5,-4.2,g,14);
 box(18,.5,.5,0xffc81c,.1,0,11.3,-4.2,g);for(const x of[-8.6,-4.3,0,4.3,8.6])box(.4,1.9,.4,0xffc81c,.1,x,10.4,-4.2,g);
 const ts=signTex(720,150,(x,w,h)=>{x.fillStyle='#1b3a8a';x.fillRect(0,0,w,h);x.fillStyle='#ffd84a';x.font='112px LG';x.fillText('TOWN HALL',w/2,82)});
 box(20.6,4.8,.4,0xffc81c,.1,0,25.2,-9.2,g);{const q=new THREE.Mesh(new THREE.PlaneGeometry(20,4.2),new THREE.MeshBasicMaterial({map:ts}));q.position.set(0,25.2,-8.95);g.add(q)}
 for(const s of[-1,1]){cyl(.2,.2,22,0xdddddd,s*34,11,-8,g,8);box(6,3.6,.2,s>0?0xe8222e:0x2050e0,.05,s*37,19.6,-8,g)}
 for(const x of[-22,22])tree(g,x,-2,1.2)}
// ----- secret corridor -----
{const g=group(town,CRX,0,0);box(30,1,130,0x7a1f2a,0,0,-.5,-40,g);box(1,20,130,0xf0e0c0,0,-14,10,-40,g);box(1,20,130,0xf0e0c0,0,14,10,-40,g);box(30,1,130,0xf4f0e8,0,0,20.5,-40,g);box(30,20,1,0xf0e0c0,0,0,10,-105,g);
 for(const s of[-1,1]){const p=cyl(.7,.7,130,0xc8a020,s*12,6,-40,g,14);p.rotation.x=Math.PI/2;for(let z=15;z>-100;z-=12){cyl(.95,.95,.8,0x8a6a10,s*12,6,z,g,14).rotation.x=Math.PI/2}
  const p2=cyl(.5,.5,130,0x9a9aa8,s*12.4,2.4,-40,g,10);p2.rotation.x=Math.PI/2}
 for(let z=20;z>-100;z-=14){box(4,.5,2,BAS(0xfff3b8),.1,0,19.8,z,g)}
 box(10,14,.6,0xffc81c,.2,0,7,-104,g);box(8,12,.3,0x5a3a1a,.15,0,6.6,-103.6,g);const ms=signTex(420,120,(x,w,h)=>{x.fillStyle='#15151c';x.fillRect(0,0,w,h);x.fillStyle='#ffd84a';x.font='bold 70px sans-serif';x.fillText('MAYOR',w/2,64)});box(7,2,.2,new THREE.MeshBasicMaterial({map:ms}),0,0,12.6,-103.2,g);
 box(9,.2,3,BAS(0xfff0a0),0,0,.2,-100,g);
 for(const s of[-1,1])for(let z=8;z>-96;z-=16){const fr=box(.5,5,4,0x5a3a1a,.1,s*13.6,10,z,g);box(.3,4,3,[0xe8a850,0x7ac9c0,0xe0502a,0x8a3ae0][(z/16|0)&3?((z/16|0)&3):1],0,s*13.3,10,z,g);box(.5,.5,.5,BAS(0xffd84a),.1,s*13.5,6.2,z,g)}}
// ----- vault -----
{const g=group(town,VX,0,0);box(60,1,50,0x6a7280,0,0,-.5,6,g);box(60,24,1,0x8a93a2,0,0,12,-16,g);box(1,24,50,0x7d8696,0,-30,12,6,g);box(1,24,50,0x7d8696,0,30,12,6,g);
 const d=torus(8,1.3,0xaab2c0,0,10,-15,g);const dd=cyl(7.5,7.5,.8,0x6a7280,0,10,-15.6,g,40);dd.rotation.x=Math.PI/2;
 box(30,16,.6,BAS(0x201408),0,0,8,-15.4,g).visible=false;
 for(let r=0;r<4;r++)for(let c=0;c<7-r*1;c++){const x=(c-(6-r)/2)*3.8;box(3.4,1.8,2.6,0x39b25a,.15,x,1.3+r*1.8,-9,g);box(3.5,.5,2.7,0xe8f6e8,.1,x,1.3+r*1.8,-9,g)}
 for(let r=0;r<3;r++)for(let c=0;c<5-r;c++){box(2.6,1.1,1.2,BAS(0xffd84a),.1,(c-(4-r)/2)*3+12,.7+r*1.1,-4,g)}
 for(let i=0;i<20;i++){cyl(.8,.8,.2,BAS(0xffd84a),-18+hash(i,1)*10,.3+Math.floor(hash(i,2)*3)*.2,-2+hash(i,3)*6,g,14)}
 const vs=signTex(560,230,(x,w,h)=>{x.fillStyle='#15151c';x.fillRect(0,0,w,h);x.fillStyle='#ffd84a';x.font='bold 64px sans-serif';x.fillText('WORD TAX',w/2,62);x.fillStyle='#fff';x.font='bold 50px sans-serif';x.fillText('MAYOR: $4,000,000',w/2,140);x.fillStyle='#ff4a4a';x.fillText('KEEP OUT!',w/2,196)});
 box(10,4,.3,new THREE.MeshBasicMaterial({map:vs}),0,-16,17,-14.9,g);
 for(const x of[-10,10])box(1.4,.5,1.4,BAS(0xfff3b8),.1,x,23.5,0,g)}
// ----- stage in the square -----
{const g=group(town,SX,0,0);box(170,1,110,0xd8d4c8,0,0,-.5,10,g);box(36,3,14,0x8a5a30,.3,0,1.5,-7,g);box(38,.8,15,0xa8723c,.2,0,3.1,-7,g);
 box(30,15,.7,0x15151c,.3,0,12,-14.6,g);const sc=signTex(840,420,(x,w,h)=>{x.fillStyle='#15151c';x.fillRect(0,0,w,h);const gr=x.createRadialGradient(w/2,260,10,w/2,260,300);gr.addColorStop(0,'#ffe27a');gr.addColorStop(1,'rgba(255,200,40,0)');x.fillStyle=gr;x.fillRect(0,0,w,h);x.fillStyle='#39b25a';for(let r=0;r<4;r++)for(let c=0;c<6-r;c++)x.fillRect(230+c*70+r*35,260-r*44,62,40);x.fillStyle='#ffd84a';x.font='bold 56px sans-serif';x.fillText("MAYOR'S VAULT",w/2,50);x.fillStyle='#fff';x.font='bold 70px sans-serif';x.fillText('$4,000,000',w/2,130)});
 box(28,13.4,.2,new THREE.MeshBasicMaterial({map:sc}),0,0,12,-14.2,g);
 for(const s of[-1,1]){cyl(.3,.3,16,0x333340,s*13,8,-12,g,8);box(2,.8,2,BAS(0xfff3b8),.1,s*13,16.2,-12,g)}
 box(.25,6,.25,0x333340,0,0,6.2,-5,g);box(1,.5,.6,0x222222,.1,0,9.4,-5,g);
 for(const[x,z]of[[-40,0],[40,0],[-44,22],[44,22]])tree(g,x,z,1.3);
 for(let i=0,x=-60;x<=60;x+=15,i++)box(13,16+hash(i,4)*14,9,[0xe63b2e,0x2050e0,0xf08a1c,0x8a3ae0,0xf2c21c,0x1fb5c8,0xe84a9a][i%7],.2,x,10,-38,g)}
// ----- money rain pool -----
const billTex=canvasTex(128,64,x=>{x.fillStyle='#39b25a';x.fillRect(0,0,128,64);x.strokeStyle='#d8f4de';x.lineWidth=5;x.strokeRect(6,6,116,52);x.fillStyle='#d8f4de';x.beginPath();x.arc(64,32,18,0,7);x.fill();x.fillStyle='#39b25a';x.font='bold 28px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('$',64,34)});
const NB=110,bills=[];for(let i=0;i<NB;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(1.8,.9),new THREE.MeshBasicMaterial({map:billTex,transparent:true,side:THREE.DoubleSide,fog:false}));m.visible=false;m.renderOrder=6;town.add(m);bills.push(m)}
const pipeBills=[];for(let i=0;i<16;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(1.2,.12,.6),BAS(0x39b25a));town.add(m);m.visible=false;pipeBills.push(m)}
