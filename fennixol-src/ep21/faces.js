// ---------- Gesichter v3: Iris, Lider, Zaehne, Zunge (512 px) ----------
function rb3(x,kind,st){const ink='#1a100c',bc=st.brow||'#1b1109',bw=st.bw||9,ir=st.iris||'#6b3d1a',ir2=st.iris2||'#c98a48';x.lineCap='round';x.lineJoin='round';
 const brow=(cx,sd,yo,yi,lift=8)=>{// dicke, geformte Braue: innen breit, aussen spitz
  const ox=cx+sd*30,ix=cx-sd*22;x.fillStyle=bc;x.beginPath();x.moveTo(ix,yi-bw*.55);x.quadraticCurveTo(cx,Math.min(yo,yi)-lift-bw*.7,ox,yo);x.quadraticCurveTo(cx,Math.min(yo,yi)-lift+bw*.75,ix,yi+bw*.6);x.closePath();x.fill();
  x.strokeStyle='rgba(255,255,255,.07)';x.lineWidth=1.3;for(let i=0;i<5;i++){const k=i/5,px=ix+(ox-ix)*k,py=yi+(yo-yi)*k-lift*Math.sin(k*3.14);x.beginPath();x.moveTo(px,py+2);x.lineTo(px+sd*7,py-3);x.stroke()}};
 const eye=(cx,sd,o={})=>{const rx=(o.rx||20),ry=(o.ry||26),cy=108,lid=o.lid||0,pu=o.pu||1,lx=o.lx||0;
  x.save();x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,7);x.clip();x.fillStyle='#fff';x.fillRect(cx-40,cy-40,80,80);
  const irx=15*pu,iry=19*pu,ix=cx+lx-sd*1.5,iy=cy+2;const g=x.createLinearGradient(0,iy-iry,0,iy+iry);g.addColorStop(0,'#160b06');g.addColorStop(.45,ir);g.addColorStop(1,ir2);x.fillStyle=g;x.beginPath();x.ellipse(ix,iy,irx,iry,0,0,7);x.fill();
  x.strokeStyle='rgba(0,0,0,.55)';x.lineWidth=2.4;x.stroke();x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=1.1;for(let i=0;i<16;i++){const a=i/16*6.283;x.beginPath();x.moveTo(ix+Math.cos(a)*irx*.5,iy+Math.sin(a)*iry*.5);x.lineTo(ix+Math.cos(a)*irx*.88,iy+Math.sin(a)*iry*.88);x.stroke()}
  x.fillStyle='#0a0504';x.beginPath();x.ellipse(ix,iy,irx*.5,iry*.52,0,0,7);x.fill();
  x.fillStyle='#fff';x.beginPath();x.ellipse(ix+irx*.36,iy-iry*.42,irx*.32,iry*.27,0,0,7);x.fill();x.globalAlpha=.8;x.beginPath();x.arc(ix-irx*.4,iy+iry*.42,irx*.16,0,7);x.fill();x.globalAlpha=1;
  const s=x.createLinearGradient(0,cy-ry,0,cy);s.addColorStop(0,'rgba(60,30,40,.5)');s.addColorStop(1,'rgba(60,30,40,0)');x.fillStyle=s;x.fillRect(cx-40,cy-40,80,40);
  if(lid){x.fillStyle=st.skin||'#e0a878';x.fillRect(cx-40,cy-ry-4,80,ry*2*lid+4)}x.restore();
  x.strokeStyle=ink;x.lineWidth=5.5;x.beginPath();if(lid){const y=cy-ry+ry*2*lid;x.moveTo(cx-rx-1,y);x.lineTo(cx+rx+1,y)}else x.ellipse(cx,cy,rx+.5,ry+.5,0,Math.PI*1.06,Math.PI*1.94);x.stroke();
  x.lineWidth=2;x.strokeStyle='rgba(60,25,20,.55)';x.beginPath();x.ellipse(cx,cy,rx+.5,ry+.5,0,.25,Math.PI-.25);x.stroke();
  x.lineWidth=2.2;x.strokeStyle='rgba(90,40,30,.4)';x.beginPath();x.ellipse(cx,cy-3,rx+4,ry+4,0,Math.PI*1.2,Math.PI*1.8);x.stroke();
  if(st.lash&&!lid){x.strokeStyle=ink;x.lineWidth=4.5;for(const[a,l]of[[.12,13],[.5,12],[.85,9]]){const X=cx+sd*Math.cos(a)*(rx+1),Y=cy-Math.sin(a)*(ry+1);x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+sd*l*.7,Y-l*.2,X+sd*l*Math.cos(a),Y-l*Math.sin(a+.45));x.stroke()}}};
 const arc=(cx,up)=>{x.strokeStyle=ink;x.lineWidth=8;x.beginPath();x.arc(cx,up>0?120:100,19,up>0?Math.PI*1.12:Math.PI*.12,up>0?Math.PI*1.88:Math.PI*.88);x.stroke()};
 const blush=(a=.34)=>{a*=st.dark?.22:1;for(const sx of[48,208]){const g=x.createRadialGradient(sx,152,2,sx,152,26);g.addColorStop(0,`rgba(255,80,90,${a})`);g.addColorStop(1,'rgba(255,80,90,0)');x.fillStyle=g;x.fillRect(sx-28,124,56,56)}};
 const inside=()=>{const g=x.createLinearGradient(0,150,0,230);g.addColorStop(0,'#3a0a10');g.addColorStop(1,'#7a1a24');x.fillStyle=g;x.fill()};
 const lip=()=>{x.strokeStyle=st.lip||'#5a2018';x.lineWidth=5;x.stroke()};
 const mouth=(w,h,cy,{teeth=1,low=0,sq=0}={})=>{const p=()=>{x.beginPath();if(sq)x.roundRect(128-w,cy-h,w*2,h*2,sq);else x.ellipse(128,cy,w,h,0,0,7)};p();inside();x.save();p();x.clip();
  x.fillStyle='#f0667e';x.beginPath();x.ellipse(128,cy+h*.8,w*.66,h*.55,0,0,7);x.fill();x.fillStyle='rgba(255,190,200,.5)';x.beginPath();x.ellipse(122,cy+h*.6,w*.26,h*.14,0,0,7);x.fill();
  if(teeth){x.fillStyle='#fffdf6';x.beginPath();x.roundRect(128-w*.8,cy-h-6,w*1.6,h*.42+6,5);x.fill()}if(low){x.fillStyle='#fffdf6';x.beginPath();x.roundRect(128-w*.6,cy+h*.72,w*1.2,20,5);x.fill()}x.restore();p();lip()};
 const grin=(w,t,b)=>{const p=()=>{x.beginPath();x.moveTo(128-w,t);x.quadraticCurveTo(128,t+9,128+w,t);x.quadraticCurveTo(128+w*.72,b,128,b);x.quadraticCurveTo(128-w*.72,b,128-w,t);x.closePath()};p();inside();x.save();p();x.clip();
  x.fillStyle='#f0667e';x.beginPath();x.ellipse(128,b,w*.55,(b-t)*.4,0,0,7);x.fill();x.fillStyle='#fffdf6';x.beginPath();x.moveTo(128-w,t-4);x.quadraticCurveTo(128,t+7,128+w,t-4);x.lineTo(128+w,t+14);x.quadraticCurveTo(128,t+30,128-w,t+14);x.fill();
  x.strokeStyle='rgba(120,90,90,.28)';x.lineWidth=1.6;for(let i=-3;i<=3;i++){x.beginPath();x.moveTo(128+i*12,t);x.lineTo(128+i*11.4,t+21);x.stroke()}x.restore();p();lip();
  x.lineWidth=4;x.strokeStyle='rgba(110,40,30,.6)';for(const s of[-1,1]){x.beginPath();x.arc(128+s*(w+1),t-1,7,s>0?-1.2:Math.PI-.3,s>0?.3:Math.PI+1.2);x.stroke()}};
 const line=(pts,w=6)=>{x.strokeStyle=st.lip||'#5a2018';x.lineWidth=w;x.beginPath();x.moveTo(pts[0],pts[1]);x.quadraticCurveTo(pts[2],pts[3],pts[4],pts[5]);x.stroke()};
 const E=(o)=>{eye(84,-1,o);eye(172,1,o)},B=(yo,yi,l)=>{brow(84,-1,yo,yi,l);brow(172,1,yo,yi,l)};
 if(kind==='smile'){B(72,66);E();grin(44,164,204);blush()}
 if(kind==='happy'){B(66,60,11);arc(84,1);arc(172,1);grin(48,158,214);blush(.5)}
 if(kind==='ah'){B(72,58);arc(84,1);arc(172,1);mouth(32,27,190,{});blush()}
 if(kind==='smug'){brow(84,-1,78,74,5);brow(172,1,58,66,10);E({lid:.34,lx:5});line([92,182,140,202,176,170],7);x.lineWidth=4;x.strokeStyle='rgba(110,40,30,.6)';x.beginPath();x.arc(178,168,8,-1,.9);x.stroke()}
 if(kind==='worry'){B(80,56,2);E({pu:.86});line([98,204,128,180,158,204],7);blush(.2)}
 if(kind==='shock'){B(50,46,11);E({rx:24,ry:31,pu:.62});mouth(23,30,202,{teeth:0})}
 if(kind==='sneeze'){B(80,68,2);x.strokeStyle=ink;x.lineWidth=8;for(const[cx,s]of[[84,1],[172,-1]]){x.beginPath();x.moveTo(cx-s*17,96);x.lineTo(cx+s*13,110);x.lineTo(cx-s*17,124);x.stroke()}
  mouth(42,17,196,{teeth:0,sq:12});x.save();x.beginPath();x.roundRect(88,181,80,30,9);x.clip();x.fillStyle='#fffdf6';x.fillRect(80,178,96,40);x.strokeStyle='rgba(90,60,60,.65)';x.lineWidth=2.6;x.beginPath();x.moveTo(84,196);x.lineTo(172,196);for(let i=0;i<6;i++){x.moveTo(98+i*12,178);x.lineTo(98+i*12,214)}x.stroke();x.restore();blush(.6)}
 if(kind==='sleep'){B(80,70,3);E({lid:.97});mouth(15,11,200,{teeth:0});blush(.3)}
 if(kind==='yawn'){B(58,52,10);E({lid:.6});mouth(34,44,200,{teeth:1});blush(.2);x.fillStyle='rgba(120,200,255,.85)';x.beginPath();x.ellipse(52,150,6,9,0,0,7);x.fill()}
 if(kind==='paint'){B(74,68,6);E({lid:.97});x.save();x.lineWidth=7;x.strokeStyle='#14100e';for(const[cx,dx]of[[80,4],[176,-5]]){x.fillStyle='#fff';x.beginPath();x.ellipse(cx,100,28,33,0,0,7);x.fill();x.stroke();x.fillStyle='#14100e';x.beginPath();x.arc(cx+dx,104,12,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(cx+dx+4,99,4,0,7);x.fill()}x.restore();mouth(18,13,202,{teeth:0})}
 if(kind==='angry'){B(56,84,-2);E({lid:.2,pu:.86});line([96,204,128,180,160,204],8);x.strokeStyle='rgba(110,40,30,.45)';x.lineWidth=4;for(const s of[-1,1]){x.beginPath();x.moveTo(128+s*6,80);x.lineTo(128+s*4,94);x.stroke()}}
 if(kind==='yell'){B(56,84,-2);E({lid:.16,pu:.8});mouth(42,36,196,{low:1});blush(.3)}
 if(st.wrink){x.strokeStyle='rgba(120,60,40,.4)';x.lineWidth=2.6;for(const s of[-1,1]){for(let i=0;i<3;i++){x.beginPath();x.moveTo(128+s*74,112+i*8);x.lineTo(128+s*(86),108+i*12);x.stroke()}x.beginPath();x.arc(128+s*50,168,12,s>0?-.9:Math.PI-.9,s>0?.9:Math.PI+.9);x.stroke()}}
 if(st.freck){x.fillStyle='rgba(150,80,40,.5)';for(const[a,b]of[[44,146],[56,152],[66,144],[190,144],[200,152],[212,146]]){x.beginPath();x.arc(a,b,3,0,7);x.fill()}}
 if(st.stubble){x.fillStyle='rgba(40,25,20,.28)';for(let i=0;i<240;i++){const a=pr(i,3)*Math.PI,r=.72+pr(i,4)*.3;const px=128+Math.cos(a)*100*r,py=162+Math.sin(a)*72*r;x.beginPath();x.arc(px,py,1.3,0,7);x.fill()}}}
const FS={};
function facesFor(id){if(!FS[id])id='hero';if(FC[id])return FC[id];const o={},st=FS[id];for(const k of['smile','worry','shock','sneeze','ah','angry','yell','happy','smug','sleep','yawn','paint']){let m=null;Object.defineProperty(o,k,{get(){return m||(m=new THREE.MeshBasicMaterial({map:canvasTex(512,512,x=>{x.scale(2,2);rb3(x,k,st)}),transparent:true}))}})}return FC[id]=o}
const FC={};
