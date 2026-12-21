// ================= AUSBAU: Viertel der Armen, Grabungsfeld, Markt, Garten, Muehle, Teich, Haeuser =================
const BAS=c=>new THREE.MeshBasicMaterial({color:c});
const plankT=canvasTex(128,128,(x,w,h)=>{x.fillStyle='#9a6a3a';x.fillRect(0,0,w,h);for(let i=0;i<6;i++){x.fillStyle=['#8a5a30','#a47444','#926234'][i%3];x.fillRect(0,i*22,w,20);x.fillStyle='rgba(40,20,10,.5)';x.fillRect(0,i*22+20,w,2);x.fillRect(30+i*17%90,i*22,2,20)}});
const plankM=(rx=1,ry=1,tintc=0xffffff)=>{const t=plankT.clone();t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.needsUpdate=true;return new THREE.MeshStandardMaterial({map:t,roughness:.9,color:tintc})};
const sheetT=canvasTex(128,128,(x,w,h)=>{x.fillStyle='#8a929c';x.fillRect(0,0,w,h);for(let i=0;i<8;i++){x.fillStyle=i%2?'#7a828c':'#9aa2ac';x.fillRect(i*16,0,14,h);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(i*16+14,0,2,h)}x.fillStyle='rgba(150,70,30,.5)';x.fillRect(20,30,30,22);x.fillRect(80,80,36,26)});
const sheetM=(rx=1,ry=1)=>{const t=sheetT.clone();t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.needsUpdate=true;return new THREE.MeshStandardMaterial({map:t,roughness:.7,metalness:.2})};
const signTex=(txt,bg,fg,w=512,h=192,fs=110)=>canvasTex(w,h,(x,W,H)=>{x.fillStyle=bg;x.fillRect(0,0,W,H);x.strokeStyle=fg;x.lineWidth=10;x.strokeRect(10,10,W-20,H-20);x.fillStyle=fg;x.font='bold '+fs+'px LG';x.textAlign='center';x.textBaseline='middle';x.fillText(txt,W/2,H/2+6)});
function signBoard(x,z,ry,txt,bg,fg,w=5.6,h=2.1,high=4.6,fs=110){const g=group(town,x,0,z);g.rotation.y=ry;for(const px of[-w/2+.4,w/2-.4])box(.3,high,.3,0x5a3a22,.05,px,high/2,0,g);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:signTex(txt,bg,fg,512,Math.round(512*h/w),fs)}));m.position.set(0,high+.1,.2);g.add(m);box(w+.3,h+.3,.2,0x3a2616,.05,0,high+.1,0,g);return g}
function lamp(x,z,c=0xffe9a0){const g=group(town,x,0,z);cyl(.16,.22,6.2,0x2a2a38,0,3.1,0,g,8);box(1.1,.3,1.1,0x2a2a38,.05,0,6.3,0,g);box(.8,.9,.8,BAS(c),.15,0,6.95,0,g);box(1.2,.25,1.2,0x2a2a38,.05,0,7.5,0,g);return g}
function barrel(x,z,c=0x8a5a30,s=1){const g=group(town,x,0,z);g.scale.setScalar(s);cyl(.8,.8,1.7,c,0,.85,0,g,14);for(const y of[.3,1.4])cyl(.84,.84,.14,0x3a3a44,0,y,0,g,14);return g}
function crate(x,z,s=1,ry=0,c=0xb07a3c){const g=group(town,x,0,z);g.rotation.y=ry;g.scale.setScalar(s);box(1.6,1.6,1.6,c,.06,0,.8,0,g);box(1.7,.18,1.7,0x6a4a24,.02,0,.2,0,g);box(1.7,.18,1.7,0x6a4a24,.02,0,1.4,0,g);return g}
function sack(x,z,c=0xc8a070){const g=group(town,x,0,z);ell(.7,.8,.6,c,0,.8,0,g);box(.3,.2,.3,0x6a4a2a,.03,0,1.55,0,g);return g}
function wheelbarrow(x,z,ry){const g=group(town,x,0,z);g.rotation.y=ry;box(1.3,.5,1.8,0xd8602a,.1,0,1.3,0,g);const w=cyl(.5,.5,.2,0x15151a,0,.5,1.2,g,12);w.rotation.z=Math.PI/2;for(const s of[-1,1])box(.1,.1,1.8,0x6a4a24,.02,s*.5,1.1,-1.3,g);ell(.7,.4,.8,0x6a3e22,0,1.7,0,g);return g}
function shack(x,z,ry,wall=0x9a6a3a,roof=0x8a929c){const g=group(town,x,0,z);g.rotation.y=ry;
 const b=new THREE.Mesh(new THREE.BoxGeometry(5.4,3.8,4.8),plankM(3,2,wall));b.position.y=1.9;b.castShadow=b.receiveShadow=true;g.add(b);
 for(const s of[1,-1]){const r=new THREE.Mesh(new THREE.BoxGeometry(6.4,.28,3.2),sheetM(3,1.5));r.position.set(0,4.35,s*1.35);r.rotation.x=s*.36;r.castShadow=true;g.add(r)}
 box(6.5,.3,.4,0x5a3a22,.04,0,5.15,0,g);
 box(1.2,2.4,.2,0x4a2e18,.06,-1,1.2,2.45,g);box(1.4,1.2,.2,0xc8e8ff,.06,1.3,2.4,2.45,g);box(1.6,.14,.3,0x5a3a22,.03,1.3,1.7,2.5,g);
 for(const[px,py,c]of[[-1.9,3.2,0xb04a3a],[1.8,3.3,0x5a8a5a]])box(1.1,.9,.1,c,.03,px,py,2.42,g);
 cyl(.2,.2,1.6,0x4a4a54,1.8,5.4,-1,g,8);
 return g}
function laundry(x1,z1,x2,z2,y=4.2){const dx=x2-x1,dz=z2-z1,n=7;const cols=[0xe84a2a,0xf6f6f8,0x2a8cf0,0xffd21c,0x7a35d8,0x40d870,0xe83b9c];for(let i=0;i<n;i++){const u=(i+.5)/n;const sag=Math.sin(u*Math.PI)*.5;const m=box(.7,1,.12,cols[i%7],.03,x1+dx*u,y-sag-.5,z1+dz*u,town);m.rotation.y=0}
 tube([[x1,y,z1],[(x1+x2)/2,y-.5,(z1+z2)/2],[x2,y,z2]],.04,0x2a2a2a,town,12)}
function house(x,z,ry,w,d,h,wall,roof,s=1){const g=group(town,x,0,z);g.rotation.y=ry;g.scale.setScalar(s);box(w,h,d,wall,.3,0,h/2,0,g);for(const k of[1,-1]){const r=box(w+1.2,.7,d*.62,roof,.12,0,h+1.3,k*d*.24,g);r.rotation.x=k*.55}box(w+1.2,.6,.5,tn(roof,-.1),.08,0,h+2.4,0,g);
 box(1.6,2.6,.2,0x4a2e18,.08,-w*.22,1.3,d/2+.05,g);for(const sx of[.2,.38])box(1.4,1.4,.2,0xaee4ff,.08,w*sx+.8,h*.55,d/2+.05,g);
 box(1.0,2.0,1.0,tn(wall,-.15),.1,w*.3,h+2.6,-d*.1,g);return g}
function hedge(x,z,w,ry=0,h=1.4){const g=group(town,x,0,z);g.rotation.y=ry;box(w,h,1.4,0x2faa3a,.45,0,h/2,0,g);box(w-.6,.5,1.2,0x4ad65a,.3,0,h+.1,0,g);return g}
function fountain(x,z,s=1){const g=group(town,x,0,z);g.scale.setScalar(s);cyl(3.6,3.8,.9,0xd8d6e8,0,.45,0,g,28);const w=cyl(3.1,3.1,.1,0x6ae8ff,0,.9,0,g,28);w.material=new THREE.MeshStandardMaterial({color:0x6ae8ff,emissive:0x2ab8e0,emissiveIntensity:.5,roughness:.1});cyl(.5,.8,2.4,0xf2f0fa,0,2,0,g,14);cyl(1.6,.5,.4,0xd8d6e8,0,3.3,0,g,18);cyl(.3,.3,1.3,0xf2f0fa,0,3.9,0,g,10);ell(.6,.25,.6,0x6ae8ff,0,4.6,0,g);for(let i=0;i<10;i++){const a=i/10*6.28;ell(.14,.14,.14,0x9af4ff,Math.cos(a)*1.9,1.2,Math.sin(a)*1.9,g)}return g}
function pitHole(x,z,w=3.4,ry=0,ladder=false){const g=group(town,x,0,z);g.rotation.y=ry;const d=new THREE.Mesh(new THREE.PlaneGeometry(w,w),BAS(0x120a14));d.rotation.x=-Math.PI/2;d.position.y=.05;g.add(d);
 for(const[px,pz,ww,dd]of[[0,-w/2-.3,w+1.4,.7],[0,w/2+.3,w+1.4,.7],[-w/2-.3,0,.7,w],[w/2+.3,0,.7,w]])box(ww,.3,dd,0x5a3820,.1,px,.15,pz,g);
 for(let i=0;i<7;i++){const a=i*.9+x;const r=w/2+1.2+(i%3)*.4;box(.7+(i%3)*.2,.4+(i%2)*.3,.7,[0x6a3e22,0x8a5a34,0x5a3418][i%3],.12,Math.cos(a)*r,.25,Math.sin(a)*r,g)}
 if(ladder){for(const s of[-1,1])box(.12,3,.12,0x8a5a30,.02,s*.4,1.2,w/2-.2,g).rotation.x=.25;for(let i=0;i<4;i++)box(.9,.1,.1,0x8a5a30,.02,0,.2+i*.5,w/2-.15+i*.04,g)}
 return g}
function mineEntrance(x,z,ry){const g=group(town,x,0,z);g.rotation.y=ry;box(14,10,5,0xdd7a2c,.3,0,5,-2,g);box(14.4,1,5.4,0x4fd048,.3,0,10.2,-2,g);box(5,5.4,2,0x0a0610,.1,0,2.7,.7,g);for(const s of[-1,1])box(.7,5.8,.8,0x6a4a24,.06,s*2.8,2.9,1.2,g);box(6.6,.8,.9,0x6a4a24,.06,0,5.8,1.2,g);
 for(let i=0;i<8;i++){box(.9,.15,.2,0x5a3a22,.02,0,.1,2+i*1.2,g);}for(const s of[-1,1])box(.12,.15,10,0x9aa0aa,.02,s*.45,.2,6,g);
 const cart=group(g,0,0,5);box(2,1,1.5,0x6a4a24,.1,0,1.1,0,cart);for(let i=0;i<6;i++)ell(.4,.35,.4,[0x40f0e8,0xffd21c,0x8a929c,0xb058ff,0x8a929c,0x40f0e8][i],-.6+i%3*.6,1.7,-.3+(i>2)*.6,cart);for(const sx of[-1,1])for(const sz of[-.5,.5]){cyl(.3,.3,.15,0x15151a,sx*.8,.4,sz,cart,10).rotation.z=Math.PI/2}return g}
// ---------- Verteilung ----------
// Viertel der Armen (rechts)
shack(24,-6,-.45,0x9a6a3a);shack(30.5,-12,.3,0x8a7a62);shack(25,-18.5,.15,0x7a5a3a);shack(33,-2,-.9,0x8a6a4a);
laundry(21,-9,27.5,-9.5);laundry(28,-17,33,-15.5,4.4);
barrel(21.5,-2,0x8a5a30,1);barrel(27,-1.5,0x6a4a2a,.9);crate(28,-8,1,.3);crate(29.7,-8.4,.7,.9,0x9a6a3a);sack(22,-11.5);sack(34,-9);crate(36,-6,1,.2);
wheelbarrow(27.5,-3.5,.7);wheelbarrow(24,-22,2.2);
signBoard(19.5,3.5,-.35,'POOR QUARTER','#5a4630','#e8d8b0',5.2,2.1,4.4,92);
// Grabungsfeld (Grubenlöcher um die Spieler, plus ferne Gruben)
for(const[x,z]of[[-8,-7],[-3.5,-9.5],[5.5,-9],[10,-5.5],[12.5,2.5],[3.8,-3.2]])pitHole(x,z,2.6,x);
pitHole(-26,2.5,3.2,.4,true);pitHole(18,10,3,1,true);pitHole(-17,10,2.8,2);pitHole(14,-20,3.4,.2,true);
wheelbarrow(-24,6,.5);wheelbarrow(16.5,8,2.4);barrel(-22.5,0,0x8a5a30);crate(-28,6.5,1,.4);crate(-29.5,6,.8,.9);crate(21,13,1,.1);sack(17.5,13);sack(-15,13);
// Markt: weitere Staende (bunt)
stall(-18,12,.3);stall(23,6,-.6);stall(-6,-26,0);
signBoard(14,-27,-.15,'WE BUY RELICS','#26325a','#ffd21c',5.4,2.1,4.2,86);
signBoard(-27,-1,.9,'RELICS = $$$','#5a2ac0','#7ff8f0',5.4,2.1,4.2,92);
// Laternen entlang Plaza
for(const[x,z]of[[-21,11],[21,11],[-24,-4],[26,-26],[-26,-28],[8,-27],[-8,-27],[19,-10]])lamp(x,z);
// Garten der Reichen
fountain(-22,1,1);for(let i=0;i<6;i++)hedge(-31+i*2.6,-3.5,2.4,0,1.5);
for(let i=0;i<5;i++)hedge(-34,-17+i*2.6,2.4,1.57,1.4);
for(let i=0;i<14;i++){const x=-31+(i%7)*1.3,z=-3+(i>6?1.2:0);ell(.3,.3,.3,[0xff7ab8,0xffd21c,0xf6f6f8,0xb058ff][i%4],x,.35,z,town);box(.08,.4,.08,0x2faa3a,0,x,.2,z,town)}
box(14,.1,6,0xc23a28,.02,-9,.28,1.5,town);
signBoard(-24.5,5,.5,'RICH QUARTER','#f1f0fa','#5a2ac0',5.2,2.1,4.4,92);
// Windmuehle + Heissluftballon + Teich + Mine + Haeuserring
const windG=group(town,48,0,-34);{cyl(2.4,3.6,10,0xf1e6cf,0,5,0,windG,16);const cp=new THREE.Mesh(new THREE.ConeGeometry(3.4,3.2,16),M(0xc23a28));cp.position.y=11.6;windG.add(cp);box(1.2,2.4,.3,0x4a2e18,.05,0,1.4,3.5,windG);
 const hub=group(windG,0,9,3.6);for(let i=0;i<4;i++){const b=group(hub);b.rotation.z=i*Math.PI/2;box(.5,6.5,.12,0x6a4a24,.02,0,3.4,0,b);box(1.7,4.6,.1,0xf6f6f8,.02,.95,4,.05,b)}windG.userData.hub=hub}
const balloon=group(town,-62,30,-78);{ell(5,6,5,0xe0302a,0,0,0,balloon);for(let i=0;i<6;i++){const a=i/6*6.28;ell(1.1,5.8,5.1,i%2?0xf6f6f8:0x2ad0d8,Math.cos(a)*2.6,0,0,balloon)}box(2.4,2,2.4,0x8a5a30,.1,0,-8.2,0,balloon);for(const[x,z]of[[-1,-1],[1,-1],[1,1],[-1,1]])box(.08,3,.08,0x3a2a1a,0,x,-5.5,z,balloon)}
{const pm=new THREE.Mesh(new THREE.CylinderGeometry(7,7,.2,32),new THREE.MeshStandardMaterial({color:0x2ac0e8,emissive:0x1a90c0,emissiveIntensity:.45,roughness:.1}));pm.position.set(44,.04,16);town.add(pm);
 for(let i=0;i<6;i++)cyl(.8,.8,.1,0x3fd048,44+Math.cos(i*1.3)*4.2,.14,16+Math.sin(i*1.3)*4.2,town,10);box(7,.5,2.4,0x8a5a30,.1,40,.7,16,town)}
mineEntrance(-52,-42,.6);
// Haeuserring (hinten/seitlich) in bunten Farben
{const W=[0xf6e6c8,0xfff0f0,0xc8f0ff,0xe8d8ff,0xffe8b0],R=[0xe0302a,0x2a8cf0,0x7a35d8,0xf08a1c,0x1fb5c8];seed=61;
 [[-44,-8],[-48,-22],[-40,-34],[44,-18],[50,-8],[40,-46],[-56,-10],[56,-28],[-36,18],[38,22],[-50,10],[52,6]].forEach(([x,z],i)=>house(x,z,(x<0?.5:-.5),6+rnd()*3,6,5+rnd()*4,W[i%5],R[(i*2)%5],1+rnd()*.3))}
// Gras-Tuffs + Steine
{seed=88;for(let i=0;i<150;i++){const x=-60+rnd()*120,z=-50+rnd()*80;if(Math.abs(x)<26&&z>-28&&z<14)continue;box(.12,.5+rnd()*.5,.12,[0x2fa83a,0x3cc248,0x55d85a][i%3],0,x,.25,z,town)}
 for(let i=0;i<30;i++){const x=-60+rnd()*120,z=-48+rnd()*76;if(Math.abs(x)<26&&z>-28&&z<14)continue;box(.8+rnd()*1.2,.6+rnd()*.8,.8+rnd()*1.1,[0x8a929c,0x7a828c,0xa0a8b2][i%3],.2,x,.35,z,town)}}
// Dirt-Pfade
for(const[x,z,w,d,ry]of[[14,-8,14,2.4,.3],[-16,-6,2.4,10,0],[20,3,10,2.2,-.4]]){const p=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshStandardMaterial({color:0x9a6a3a,roughness:1}));p.rotation.x=-Math.PI/2;p.rotation.z=ry;p.position.set(x,.08,z);town.add(p)}
// mehr Baeume
[[-40,10,1.3,0],[42,-10,1.2,1],[-45,-20,1.4,2],[24,22,1.2,1],[-28,22,1.2,0],[8,26,1.3,2],[-10,28,1.2,1],[48,-24,1.3,0]].forEach(([x,z,s,k])=>vtree(x,z,s,k));
