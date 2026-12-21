import * as THREE from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
await document.fonts.load('100px LG');
const T=window.TIMING, L=Object.fromEntries(T.lines.map(l=>[l.id,l]));
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), mix=(a,b,k)=>a+(b-a)*k;
const sm=k=>{k=cl(k);return k*k*(3-2*k)};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const renderer=new THREE.WebGLRenderer({canvas:document.getElementById('gl'),antialias:true,preserveDrawingBuffer:true});
renderer.setSize(1080,1920,false);renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.02;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const mats={},matm={};let MATTE=false,RS=1;const M=c=>MATTE?(matm[c]||(matm[c]=new THREE.MeshStandardMaterial({color:c,roughness:.92,metalness:0}))):(mats[c]||(mats[c]=new THREE.MeshPhysicalMaterial({color:c,roughness:.42,metalness:0,clearcoat:.35,clearcoatRoughness:.35})));
let OUTL=false;const outMat=new THREE.MeshBasicMaterial({color:0x1b1226,side:THREE.BackSide});
const geos={};
function box(w,h,d,c,r=0,x=0,y=0,z=0,p){r*=RS;const k=[w,h,d,r].join();const g=geos[k]||(geos[k]=r?new RoundedBoxGeometry(w,h,d,3,r):new THREE.BoxGeometry(w,h,d));
 const m=new THREE.Mesh(g,typeof c==='object'?c:M(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;if(OUTL&&!(typeof c==='object'&&c.isMeshBasicMaterial)){const o=new THREE.Mesh(g,outMat);const e=.085;o.scale.set(1+e/w*1.6,1+e/h*1.6,1+e/d*1.6);m.add(o)}p&&p.add(m);return m}
const group=(p,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);p&&p.add(g);return g};
function canvasTex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
// ---------- faces ----------
function faceTex(kind,st={}){return canvasTex(256,256,x=>{x.lineCap='round';x.lineJoin='round';const ink='#14100e';x.strokeStyle=x.fillStyle=ink;x.lineWidth=11;
 const bc=st.brow||ink,bw=st.bw||11;
 const eye=(cx,r=19,sd=0)=>{r*=st.es||1;if(st.anime){x.fillStyle='#fff';x.beginPath();x.ellipse(cx,106,r*1.0,r*1.25,0,0,7);x.fill();x.fillStyle='#2a1208';x.beginPath();x.ellipse(cx,108,r*.8,r*1.1,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(cx+7,98,7,0,7);x.fill();x.beginPath();x.arc(cx-6,118,3.5,0,7);x.fill();x.strokeStyle=ink;x.lineWidth=9;x.beginPath();x.arc(cx,106,r*1.05,Math.PI*1.08,Math.PI*1.92);x.stroke();x.lineWidth=11;x.fillStyle=ink;return}if(st.rbx){x.fillStyle=ink;x.beginPath();x.ellipse(cx+sd*8,104,r*.5,r*.85,0,0,7);x.fill();return}if(st.iris){x.fillStyle='#fff';x.beginPath();x.ellipse(cx,104,r*1.05,r*1.2,0,0,7);x.fill();x.lineWidth=5;x.stroke();x.fillStyle=st.iris;x.beginPath();x.ellipse(cx,106,r*.72,r*.9,0,0,7);x.fill();x.fillStyle=ink;x.beginPath();x.ellipse(cx,107,r*.4,r*.52,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(cx+6,97,6.5,0,7);x.fill();x.beginPath();x.arc(cx-5,115,3.2,0,7);x.fill();x.lineWidth=11}
  else{x.beginPath();x.ellipse(cx,102,r*.8,r,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(cx+6,93,8,0,7);x.fill();x.beginPath();x.arc(cx-5,110,3.6,0,7);x.fill()}x.fillStyle=ink;
  if(st.lash){x.lineWidth=6;for(let i=0;i<3;i++){x.beginPath();x.moveTo(cx+sd*(r*.9),98-i*5);x.lineTo(cx+sd*(r*.9+14+i*2),88-i*10);x.stroke()}x.lineWidth=11}};
 const l=(a,b,c,d)=>{x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()};
 const bl=(a,b,c,d)=>{x.strokeStyle=bc;x.lineWidth=bw;l(a,b,c,d);x.strokeStyle=ink;x.lineWidth=11};
 const brows=()=>{if(st.mb){x.strokeStyle=ink;x.lineWidth=16;x.beginPath();x.moveTo(48,76);x.quadraticCurveTo(78,44,112,62);x.stroke();x.beginPath();x.moveTo(208,76);x.quadraticCurveTo(178,44,144,62);x.stroke();x.lineWidth=11;return}if(!st.rbx){bl(56,70,104,60);bl(200,70,152,60)}};
 const mouthO=(w,h,y=196)=>{x.beginPath();x.ellipse(128,y,w,h,0,0,7);x.fill();x.fillStyle='#e8506a';x.beginPath();x.ellipse(128,y+h*.45,w*.6,h*.35,0,0,7);x.fill();x.fillStyle=ink};
 const smileM=()=>{if(st.anime){x.strokeStyle='#5a1a14';x.lineWidth=6;x.beginPath();x.arc(128,160,16,.3,Math.PI-.3);x.stroke();x.lineWidth=11;x.strokeStyle=ink;return}if(st.rbx){x.strokeStyle=ink;x.lineWidth=9;x.beginPath();x.arc(128,150,44,.35,Math.PI-.35);x.stroke();x.lineWidth=11;return}if(st.big){x.beginPath();x.moveTo(52,150);x.quadraticCurveTo(128,140,204,150);x.quadraticCurveTo(196,224,128,226);x.quadraticCurveTo(60,224,52,150);x.closePath();x.fillStyle='#fff';x.fill();x.save();x.clip();x.fillStyle='#e8506a';x.beginPath();x.ellipse(128,226,46,28,0,0,7);x.fill();x.restore();x.lineWidth=9;x.strokeStyle=ink;x.beginPath();x.moveTo(52,150);x.quadraticCurveTo(128,140,204,150);x.quadraticCurveTo(196,224,128,226);x.quadraticCurveTo(60,224,52,150);x.closePath();x.stroke();x.lineWidth=3;x.beginPath();x.moveTo(60,184);x.quadraticCurveTo(128,176,196,184);x.stroke();x.lineWidth=11;x.fillStyle=ink}else if(st.teeth){x.beginPath();x.arc(128,158,42,.12,Math.PI-.12);x.closePath();x.fillStyle='#fff';x.fill();x.lineWidth=8;x.strokeStyle=ink;x.stroke();x.lineWidth=11;if(st.gap){x.fillStyle=ink;x.fillRect(120,186,12,16);}x.beginPath();x.moveTo(128,160);x.lineTo(128,198);x.lineWidth=3;x.stroke();x.lineWidth=11;x.fillStyle=ink}
  else{x.strokeStyle=st.lip||ink;x.lineWidth=st.lip?13:11;x.beginPath();x.arc(128,170,38,.25,2.9);x.stroke();x.strokeStyle=ink;x.lineWidth=11}};
 const flat=()=>{if(st.stub){x.fillStyle='rgba(60,40,30,.55)';for(let i=0;i<46;i++){const a=i*2.4;x.beginPath();x.arc(128+Math.cos(a)*(40+(i%5)*13),188+Math.sin(a)*14+(i%3)*8,2.6,0,7);x.fill()}x.fillStyle=ink}
 if(st.scar){x.strokeStyle='#b0302a';x.lineWidth=6;x.beginPath();x.moveTo(190,86);x.lineTo(222,150);x.stroke();x.lineWidth=3;for(let i=0;i<3;i++){x.beginPath();x.moveTo(196+i*9,100+i*17);x.lineTo(210+i*9,94+i*17);x.stroke()}x.strokeStyle=ink;x.lineWidth=11}
 if(st.tooth&&kind==='smile'){x.fillStyle='#fff';x.strokeStyle=ink;x.lineWidth=4;x.beginPath();x.rect(112,186,24,28);x.fill();x.stroke();x.fillStyle=ink;x.lineWidth=11}
 if(st.freck){x.fillStyle='rgba(150,80,40,.7)';for(const[px,py]of[[40,140],[56,150],[72,138],[184,138],[200,150],[216,140],[48,164],[208,164]]){x.beginPath();x.arc(px,py,4.5,0,7);x.fill()}x.fillStyle=ink}};
 if(kind==='smile'){brows();eye(82,19,-1);eye(174,19,1);smileM();if(st.anime){x.fillStyle='rgba(255,70,80,.65)';x.beginPath();x.ellipse(44,148,22,13,0,0,7);x.fill();x.beginPath();x.ellipse(212,148,22,13,0,0,7);x.fill();x.fillStyle=ink}if(!st.rbx&&!st.anime){x.fillStyle='rgba(255,110,130,.5)';x.beginPath();x.ellipse(44,152,20,12,0,0,7);x.fill();x.beginPath();x.ellipse(212,152,20,12,0,0,7);x.fill();x.fillStyle=ink}}
 if(kind==='worry'){eye(82,19,-1);eye(174,19,1);bl(56,68,104,52);bl(200,68,152,52);x.beginPath();x.arc(128,218,30,3.7,5.7);x.stroke()}
 if(kind==='shock'){eye(82,25,-1);eye(174,25,1);bl(60,50,104,40);bl(196,50,152,40);mouthO(28,34)}
 if(kind==='sneeze'){brows();l(58,88,102,106);l(102,106,58,120);l(198,88,154,106);l(154,106,198,120);mouthO(44,42,200)}
 if(kind==='sleep'){x.lineWidth=10;x.beginPath();x.arc(82,106,22,.15,Math.PI-.15);x.stroke();x.beginPath();x.arc(174,106,22,.15,Math.PI-.15);x.stroke();bl(56,78,104,70);bl(200,78,152,70);x.beginPath();x.arc(128,176,14,.2,Math.PI-.2);x.stroke()}
 if(kind==='ah'){brows();x.beginPath();x.arc(82,114,24,3.5,5.9);x.stroke();x.beginPath();x.arc(174,114,24,3.5,5.9);x.stroke();mouthO(24,28)}
 if(kind==='angry'){eye(82,16,-1);eye(174,16,1);bl(52,56,108,82);bl(204,56,148,82);x.beginPath();x.arc(128,222,34,3.8,5.6);x.stroke()}
 if(kind==='yell'){eye(82,16,-1);eye(174,16,1);bl(52,56,108,82);bl(204,56,148,82);mouthO(46,38,194)}
 flat();
 if(st.wrink){x.lineWidth=5;for(const sd of[-1,1]){for(let i=0;i<2;i++)l(128+sd*98,100+i*14,128+sd*118,92+i*18)}x.lineWidth=11}
 if(st.stache){x.fillStyle='#f4f4f8';x.strokeStyle=ink;x.lineWidth=5;for(const sd of[-1,1]){x.beginPath();x.ellipse(128+sd*32,150,36,15,sd*.28,0,7);x.fill();x.stroke()}x.lineWidth=11;x.fillStyle=ink}
 if(st.glasses){x.strokeStyle='#2a2a30';x.lineWidth=9;for(const cx of[82,174]){x.fillStyle='rgba(180,220,255,.22)';x.beginPath();x.arc(cx,104,40,0,7);x.fill();x.stroke()}l(122,100,134,100);l(42,98,16,92);l(214,98,240,92);x.fillStyle=ink;x.strokeStyle=ink}
})}
const FS={max:{mb:1,teeth:1,big:1},lily:{anime:1},hero:{anime:1,brow:'#2a1608',bw:9},mia:{rbx:1},mayor:{rbx:1},kid:{rbx:1}};
const FC={};function facesFor(id){if(!id||!FS[id])return FACES;return FC[id]||(FC[id]=Object.fromEntries(['smile','worry','shock','sneeze','ah','angry','yell','sleep'].map(k=>[k,new THREE.MeshBasicMaterial({map:faceTex(k,FS[id]),transparent:true})])))}
function facesFor2(k,st){return FC['x'+k]||(FC['x'+k]=Object.fromEntries(['smile','worry','shock','sneeze','ah','angry','yell','sleep'].map(q=>[q,new THREE.MeshBasicMaterial({map:faceTex(q,st),transparent:true})])))}
const FACES=Object.fromEntries(['smile','worry','shock','sneeze','ah','angry','yell','sleep'].map(k=>[k,new THREE.MeshBasicMaterial({map:faceTex(k),transparent:true})]));
// ---------- R6 avatar (feet at y=0, height ~5) ----------
const G2=new Map();const gk=(k,f)=>G2.get(k)||(G2.set(k,f()),G2.get(k));
const _mat=c=>typeof c==='object'?c:M(c);
function _outl(m,g,sx,sy,sz,e=.075){if(!OUTL)return;const o=new THREE.Mesh(g,outMat);o.scale.set(1+e*1.6/sx,1+e*1.6/sy,1+e*1.6/sz);m.add(o)}
function _fin(m,p,x,y,z){m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p&&p.add(m);return m}
function ell(rx,ry,rz,c,x=0,y=0,z=0,p){const g=gk('s',()=>new THREE.SphereGeometry(1,24,16));const m=new THREE.Mesh(g,_mat(c));m.scale.set(rx,ry,rz);_outl(m,g,rx,ry,rz);return _fin(m,p,x,y,z)}
function cyl(rt,rb,h,c,x=0,y=0,z=0,p,seg=18){const g=gk('c'+[rt,rb,h,seg],()=>new THREE.CylinderGeometry(rt,rb,h,seg));const m=new THREE.Mesh(g,_mat(c));const R=Math.max(rt,rb,.12);_outl(m,g,R,h/2,R);return _fin(m,p,x,y,z)}
function cap(r,len,c,x=0,y=0,z=0,p){const g=gk('p'+[r,len],()=>new THREE.CapsuleGeometry(r,len,6,18));const m=new THREE.Mesh(g,_mat(c));_outl(m,g,r,len/2+r,r);return _fin(m,p,x,y,z)}
function torus(R,r,c,x=0,y=0,z=0,p){const g=gk('t'+[R,r],()=>new THREE.TorusGeometry(R,r,10,28));const m=new THREE.Mesh(g,_mat(c));if(OUTL){const o=new THREE.Mesh(g,outMat);o.scale.set(1+.1/R,1+.1/R,1+.1/r);m.add(o)}return _fin(m,p,x,y,z)}
function tube(pts,r,c,p,seg=24){const cv=new THREE.CatmullRomCurve3(pts.map(a=>new THREE.Vector3(...a)));const m=new THREE.Mesh(new THREE.TubeGeometry(cv,seg,r,10,false),_mat(c));m.castShadow=true;if(OUTL)m.add(new THREE.Mesh(new THREE.TubeGeometry(cv,seg,r+.08,10,false),outMat));p&&p.add(m);return m}
const dk=c=>{const k=new THREE.Color(c);k.multiplyScalar(.7);return k.getHex()};
// ---------- avatar (feet y~0, height ~5.5) ----------
const UPV=new THREE.Vector3(0,1,0);
function spk(head,c,nx,ny,nz,r,h){const n=new THREE.Vector3(nx,ny,nz).normalize();const m=cyl(0,r,h,c,n.x*.7,n.y*.66,n.z*.66,head,6);m.quaternion.setFromUnitVectors(UPV,n);m.position.addScaledVector(n,h*.32);return m}
const QV=new THREE.Quaternion();
function blade(head,c,pos,dir,w,len,thick=.38,roll=0){const g=gk('bl'+[w,len,thick],()=>{const k=new THREE.ConeGeometry(w,len,4,1);k.translate(0,len/2,0);return k});const m=new THREE.Mesh(g,M(c));m.castShadow=true;const d=new THREE.Vector3(...dir).normalize();m.quaternion.setFromUnitVectors(UPV,d);m.rotateY(roll+Math.PI/4);m.scale.set(1,1,thick);m.position.set(...pos);head.add(m);return m}
function hemi(rx,ry,rz,c,x,y,z,p){const g=gk('hm',()=>new THREE.SphereGeometry(1,28,14,0,Math.PI*2,0,Math.PI/2));const m=new THREE.Mesh(g,M(c));m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.castShadow=true;p.add(m);return m}
const DY=.36,DX=.9,DYR=.78,DZ=.88;
function dome(head,c){hemi(DX,DYR,DZ,c,0,DY,-.03,head);ell(.82,.72,.42,c,0,-.02,-.46,head);}
function onDome(el,az){return[DX*Math.cos(el)*Math.cos(az),DY+DYR*Math.sin(el),DZ*Math.cos(el)*Math.sin(az)-.03]}
function nrm(p){return[p[0]/(DX*DX),(p[1]-DY)/(DYR*DYR),(p[2]+.03)/(DZ*DZ)]}
const tn=(c,dl)=>{const k=new THREE.Color(c);k.offsetHSL(0,0,dl);return k.getHex()};
const pr=(i,k=1)=>{const x=Math.sin(i*12.9898+k*78.233)*43758.5453;return x-Math.floor(x)};
function spikeHair(head,c,tall=1,fringe=true){dome(head,tn(c,-.03));
 const layers=[[.15,16,.55,.2,-.04],[.4,14,.62,.22,0],[.65,11,.7,.24,.03],[.9,7,.68,.24,.05],[1.2,3,.55,.22,.07]];
 let n=0;for(const[el,cnt,len,w,dl]of layers)for(let i=0;i<cnt;i++){const az=i/cnt*Math.PI*2+el*2.1+pr(n)*.25;n++;if(Math.sin(az)>.5&&el<.5)continue;const p=onDome(el,az);const d=nrm(p);d[1]+=el<.5?-.6:.3;d[0]+=(pr(n,2)-.5)*.4;d[2]+=(pr(n,3)-.5)*.4;blade(head,tn(c,dl+(pr(n,4)-.5)*.05),p,d,w*(.8+pr(n,5)*.4),len*tall*(.75+pr(n,6)*.5),.5,n)}
 blade(head,tn(c,.06),onDome(1.45,0),[0,1,-.1],.3,.85*tall,.5);
 // small accent tufts on top
 for(let i=0;i<8;i++){const az=i/8*Math.PI*2+.4;const p=onDome(1.1,az);blade(head,tn(c,.08),p,[p[0]*1.3,1.2,p[2]*1.3],.12,.36*tall,.5,i)}
 if(fringe){for(let i=0;i<13;i++){const az=Math.PI*(.18+i*.052);const p=onDome(.36+(i%2)*.05,az);const d=nrm(p);d[1]-=1.5;d[0]+=(i-6)*.05;blade(head,tn(c,(i%3)*.02),p,d,.16,.4*tall+pr(i,7)*.16,.5,i)}
  for(let i=0;i<6;i++){const az=Math.PI*(.28+i*.09);const p=onDome(.62,az);const d=nrm(p);d[1]-=.9;blade(head,tn(c,.04),p,d,.14,.5*tall,.5,i)}}
 for(const sx of[-1,1])for(let k=0;k<4;k++){const p=[sx*(.76-k*.02),.2-k*.12,-.1-k*.2];blade(head,tn(c,-.02),p,[sx*.5,-1,-.3],.16,.34*tall,.5,k)}
 for(let i=0;i<8;i++)blade(head,tn(c,-.03+(i%2)*.04),[-.55+i*.16,.05,-.8],[(i-3.5)*.15,-1,-.5],.2,.6*tall+(i%3)*.1,.5,i)}
function maxHair(head,c){dome(head,tn(c,-.03));
 const top=ell(.8,.3,.92,tn(c,0),0,.78,-.12,head);top.rotation.x=-.12;
 const q=ell(.6,.22,.5,tn(c,.03),.08,.92,.3,head);q.rotation.x=-.3;q.rotation.z=-.1;
 for(let i=0;i<24;i++){const az=Math.PI*(.1+i*.034);const el=.55+(i%4)*.2+pr(i,3)*.1;const p=onDome(el,az);const dx=(az<Math.PI/2?1:-1)*.2+(pr(i,4)-.5)*.3;
  blade(head,tn(c,(i%3)*.03),p,[dx,.5,-1.1],.2+pr(i,5)*.05,.5+pr(i,6)*.2,.3,i)}
 for(let i=0;i<7;i++){const az=Math.PI*(.22+i*.09);const p=onDome(1.12,az);blade(head,tn(c,.06),p,[(i-3)*.1,.9,-.6],.15,.34,.3,i)}
 for(let i=0;i<9;i++){const az=Math.PI*(.24+i*.06);const p=onDome(.5+(i%2)*.07,az);blade(head,tn(c,(i%3)*.03+.02),p,[.9,-.5+pr(i,2)*.3,.6],.14,.4+pr(i,9)*.14,.3,i)}
 for(const sx of[-1,1])for(let k=0;k<3;k++)ell(.17,.26,.42,tn(c,-.03),sx*(.78-k*.01),.4-k*.14,-.12-k*.14,head);
 for(let i=0;i<7;i++)blade(head,tn(c,-.02+(i%2)*.03),[-.5+i*.17,.2,-.82],[(i-3)*.12,-1,-.4],.18,.36+(i%3)*.06,.4,i)}

function hairStyle(head,k,c){const t=d=>tn(c,d);
 if(k==='buzz'){dome(head,t(-.03));return}
 if(k==='bald')return;
 if(k==='spike'){spikeHair(head,c,.8);return}
 if(k==='tall'){spikeHair(head,c,1.5);return}
 if(k==='afro'){ell(1.02,.9,.88,t(0),0,.6,-.28,head);for(let i=0;i<16;i++){const a=i/16*6.283;ell(.3,.3,.3,t((i%3)*.03-.02),Math.cos(a)*.92,.55+Math.sin(i*1.7)*.35,Math.sin(a)*.8-.28,head)}return}
 if(k==='mohawk'){dome(head,t(-.2));for(let i=0;i<9;i++){const h=.5+.35*Math.sin(i/8*3.14);box(.26,h,.3,t((i%2)*.05),.06,0,.78+h/2-.2,-.55+i*.14,head)}return}
 if(k==='curly'){dome(head,t(-.04));for(let i=0;i<26;i++){const p=onDome(.35+(i%4)*.25,i*.55);ell(.26,.26,.26,t((i%3)*.03),p[0]*1.05,p[1]+.05,p[2]*1.05,head)}return}
 if(k==='bun'){dome(head,t(-.03));ell(.42,.42,.42,t(0),0,1.2,-.2,head);torus(.4,.07,0xe83b9c,0,.95,-.2,head).rotation.x=1.5;return}
 if(k==='pony'){dome(head,t(-.03));cap(.22,1.3,t(0),0,.1,-.95,head).rotation.x=.25;box(.34,.2,.34,0xe83b9c,.05,0,.72,-.82,head);return}
 if(k==='pigs'){dome(head,t(-.03));for(const sx of[-1,1]){cap(.26,1.0,t(0),sx*1.0,-.35,-.05,head).rotation.z=sx*.12;box(.3,.2,.3,0xff4a8a,.05,sx*.95,.3,-.05,head)}return}
 if(k==='long'){dome(head,t(-.03));box(1.55,2.4,.5,t(0),.2,0,-.8,-.58,head);for(const sx of[-1,1])box(.3,1.7,.55,t(0),.12,sx*.78,-.35,.0,head);return}
 if(k==='braid'){dome(head,t(-.03));for(let i=0;i<5;i++)ell(.26,.28,.26,t((i%2)*.04),0,.1-i*.5,-.72,head);for(let i=0;i<3;i++)ell(.1,.1,.1,0xe83b9c,0,-.2-i*.5,-.72,head);return}
 if(k==='bowl'){dome(head,t(-.03));const r=cyl(.95,.95,.5,t(0),0,.42,-.05,head,20);return}
 if(k==='side'){dome(head,t(-.03));const q=box(1.5,.45,1.3,t(0),.2,.15,.82,-.05,head);q.rotation.z=-.22;ell(.5,.3,.5,t(.03),-.3,1.05,.25,head);return}
 if(k==='curtain'){dome(head,t(-.03));for(const sx of[-1,1])box(.42,.7,.5,t(0),.15,sx*.55,.62,.55,head);return}
 dome(head,t(-.03))}
function kidLook(o,A){const{head,body,aL,aR,lL,lR,chest,belt,sole}=A;const c1=o.shirt,c2=o.c2||0xffffff,skin=o.skin;
 hairStyle(head,o.hs||'buzz',o.hair);
 const cuffs=c=>{for(const p of[aL,aR])box(1.02,.5,1.02,c,.1,0,-1.45,0,p)};
 const L=o.look;
 if(L==='hoodie'){cuffs(c1);ell(.95,.5,.55,c1,0,4.05,-.55,body);chest(x=>{x.fillStyle='rgba(0,0,0,.18)';x.fillRect(46,140,164,70);x.strokeStyle=c2s(c2);x.lineWidth=7;x.beginPath();x.moveTo(104,10);x.lineTo(100,80);x.moveTo(152,10);x.lineTo(156,80);x.stroke();x.fillStyle=c2s(c2);x.beginPath();x.arc(100,86,8,0,7);x.arc(156,86,8,0,7);x.fill()});belt(c1,c1)}
 else if(L==='overalls'){chest(x=>{x.fillStyle=c2s(c2);x.fillRect(58,70,140,190);x.fillRect(58,0,24,80);x.fillRect(174,0,24,80);x.fillStyle='#ffd21c';x.beginPath();x.arc(70,86,10,0,7);x.arc(186,86,10,0,7);x.fill();x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=5;x.strokeRect(92,130,72,56);x.setLineDash([8,8]);x.strokeRect(58,70,140,190)});belt(c2,c2)}
 else if(L==='vest'){chest(x=>{x.fillStyle=c2s(c2);x.beginPath();x.moveTo(40,0);x.lineTo(104,0);x.lineTo(118,256);x.lineTo(40,256);x.closePath();x.fill();x.beginPath();x.moveTo(216,0);x.lineTo(152,0);x.lineTo(138,256);x.lineTo(216,256);x.closePath();x.fill();x.fillStyle='#ffd21c';for(let i=0;i<4;i++){x.beginPath();x.arc(124,40+i*54,7,0,7);x.fill()}});belt(0x3a2a1a,0xffd21c)}
 else if(L==='dress'){cyl(.98,1.55,1.6,c1,0,2.15,0,body,18);cyl(1.0,1.02,.2,c2,0,2.95,0,body,18);chest(x=>{x.fillStyle=c2s(c2);x.fillRect(0,196,256,26);x.beginPath();x.moveTo(88,0);x.lineTo(128,46);x.lineTo(168,0);x.closePath();x.fill()})}
 else if(L==='jersey'){for(const p of[aL,aR])box(1.0,.2,1.02,c2,.04,0,-.2,0,p);chest(x=>{x.fillStyle=c2s(c2);x.fillRect(0,0,34,256);x.fillRect(222,0,34,256);x.fillStyle=c2s(c2);x.font='bold 150px sans-serif';x.textAlign='center';x.fillText(o.num||'10',128,184)});belt(c2,c2)}
 else if(L==='sweater'){cuffs(c1);cyl(.72,.78,.55,c1,0,4.12,0,body,16);chest(x=>{x.fillStyle=c2s(c2);for(let i=0;i<4;i++)x.fillRect(0,60+i*52,256,18)});belt(c1,c2)}
 else if(L==='patch'){chest(x=>{const cs=['#7a5a3a','#5a6a48','#8a5a5a','#6a6a7a'];[[40,70,62],[150,128,70],[70,170,56]].forEach(([px,py,w],i)=>{x.fillStyle=cs[i];x.fillRect(px,py,w,w*.9);x.strokeStyle='#2a1a10';x.lineWidth=4;x.setLineDash([9,7]);x.strokeRect(px,py,w,w*.9)});x.setLineDash([])});for(const p of[aL,aR])box(1.0,.5,1.02,c2,.04,0,-.3,0,p);for(let i=0;i<5;i++)box(.26,.3,1.06,c1,.02,-.8+i*.4,2.0-(i%2)*.1,0,body);belt(0x4a3a2a,0x8a7a62)}
 else if(L==='suit'){for(const p of[aL,aR])box(1.02,.5,1.02,c1,.1,0,-1.45,0,p);chest(x=>{x.fillStyle='#f4f4f8';x.beginPath();x.moveTo(84,0);x.lineTo(172,0);x.lineTo(150,200);x.lineTo(106,200);x.closePath();x.fill();x.fillStyle=c2s(c2);x.beginPath();x.moveTo(116,20);x.lineTo(140,20);x.lineTo(146,190);x.lineTo(128,208);x.lineTo(110,190);x.closePath();x.fill();x.fillStyle='#0c0c14';x.beginPath();x.moveTo(60,0);x.lineTo(110,150);x.lineTo(90,170);x.lineTo(20,30);x.closePath();x.fill();x.beginPath();x.moveTo(196,0);x.lineTo(146,150);x.lineTo(166,170);x.lineTo(236,30);x.closePath();x.fill();x.fillStyle='#ffd21c';x.beginPath();x.arc(90,150,8,0,7);x.fill()});belt(0x15151a,0xffd21c)}
 else if(L==='rain'){cuffs(c1);ell(.95,.55,.6,c1,0,4.1,-.6,body);chest(x=>{x.strokeStyle='#e8e8f0';x.lineWidth=6;x.beginPath();x.moveTo(128,0);x.lineTo(128,256);x.stroke();x.fillStyle='rgba(0,0,0,.2)';x.fillRect(40,150,50,60);x.fillRect(166,150,50,60)});belt(c1,0xe8e8f0)}
 else if(L==='apron'){chest(x=>{x.fillStyle='#f6f2e4';x.beginPath();x.moveTo(70,40);x.lineTo(186,40);x.lineTo(200,256);x.lineTo(56,256);x.closePath();x.fill();x.strokeStyle='#8a7a62';x.lineWidth=4;x.stroke();x.fillStyle='#e8dfc4';x.fillRect(92,150,72,60);x.strokeRect(92,150,72,60);x.fillStyle=c2s(c2);x.fillRect(100,20,10,30);x.fillRect(146,20,10,30)});belt(0x8a7a62,0x8a7a62)}
 else if(L==='tee'){chest(x=>{x.fillStyle=c2s(c2);x.strokeStyle='#14100e';x.lineWidth=7;x.beginPath();for(let i=0;i<10;i++){const r=i%2?26:58,a=-Math.PI/2+i*Math.PI/5;x.lineTo(128+Math.cos(a)*r,120+Math.sin(a)*r)}x.closePath();x.fill();x.stroke()});belt(0x2a2a3a,0xc0c0c0)}
 else{belt(0x2a1a10,0xc0c0c0)}
 if(L!=='dress')sole();else{for(const p of[lL,lR])box(1.04,.18,1.24,0xf4f4f4,.07,0,-1.82,.1,p)}
 for(const a of(o.acc||[]))accessory(a,A,o)}
const c2s=c=>'#'+new THREE.Color(c).getHexString();
function accessory(a,A,o){const{head,body}=A;
 if(a==='cap'||a==='capback'){hemi(.96,.7,.95,o.cc||0xd8261c,0,.28,-.03,head);const v=box(1.3,.12,.8,o.cc||0xd8261c,.04,0,.44,a==='cap'?.9:-.95,head);v.rotation.x=a==='cap'?.12:-.12}
 if(a==='beanie'){hemi(.98,.8,.97,o.cc||0x2ad0d8,0,.3,-.03,head);cyl(1.0,1.0,.28,tn(o.cc||0x2ad0d8,.08),0,.52,-.03,head,20);ell(.2,.2,.2,0xffffff,0,1.2,-.03,head)}
 if(a==='band'){box(1.54,.22,1.4,o.cc||0xe83b9c,.06,0,.55,-.02,head)}
 if(a==='bandana'){box(1.54,.45,1.4,o.cc||0xd8261c,.08,0,.58,-.02,head);box(.4,.4,.2,o.cc||0xd8261c,.05,.6,.45,-.76,head).rotation.z=.6;box(.3,.6,.2,o.cc||0xd8261c,.05,.35,.2,-.8,head)}
 if(a==='scarf'){cyl(.78,.82,.42,o.cc||0xe8461c,0,4.1,0,body,16);const t=box(.4,1.5,.16,o.cc||0xe8461c,.05,.5,3.3,.54,body);t.rotation.z=.1}
 if(a==='backpack'){box(1.4,1.7,.6,o.cc||0xffd21c,.2,0,3.3,-.82,body);box(1.0,.5,.2,tn(o.cc||0xffd21c,-.15),.06,0,2.8,-1.2,body)}
 if(a==='goggles'){for(const sx of[-1,1]){const g=cyl(.28,.28,.14,0x40f0e8,sx*.36,.78,.45,head,14);g.rotation.x=Math.PI/2.4}box(1.4,.1,.1,0x2a2a30,.02,0,.72,.5,head)}
 if(a==='helmet'){hemi(1.0,.75,1.0,0xffc81c,0,.3,-.03,head);box(1.2,.14,.3,0xe8a800,.04,0,.5,.8,head);cyl(.2,.24,.2,0xffffff,0,.95,.62,head,10);ell(.14,.14,.08,new THREE.MeshBasicMaterial({color:0xffffcc}),0,.95,.78,head)}
 if(a==='flower'){for(let i=0;i<5;i++){const q=i/5*6.28;ell(.14,.14,.06,0xff7ab8,.6+Math.cos(q)*.17,.95+Math.sin(q)*.17,.35,head)}ell(.1,.1,.08,0xffd21c,.6,.95,.38,head)}
 if(a==='bow'){for(const sx of[-1,1])ell(.3,.18,.1,o.cc||0xe83b9c,.45+sx*.25,.98,.25,head);ell(.1,.1,.1,o.cc||0xe83b9c,.45,.98,.28,head)}
 if(a==='pearls'){torus(.62,.07,0xfff4f0,0,4.15,.1,body).rotation.x=1.5}
 if(a==='monocle'){torus(.2,.04,0xffd21c,.36,.1,.7,head);box(.02,.9,.02,0xffd21c,0,.5,-.2,.72,head)}
 if(a==='shades'){for(const sx of[-1,1])box(.5,.3,.1,0x111118,.08,sx*.36,.1,.7,head);box(1.2,.08,.1,0x111118,.02,0,.12,.7,head)}
 if(a==='earmuff'){for(const sx of[-1,1])ell(.3,.3,.18,o.cc||0xe8461c,sx*.78,.1,0,head)}
 if(a==='pick'){const g=group(body,-1.5,2.4,.6);box(.16,2.8,.16,0x6a4a2a,.02,0,.0,0,g);box(1.6,.22,.22,0x9aa0aa,.05,0,1.4,0,g)}
 if(a==='sack'){ell(.7,.85,.55,0xb08a5a,.9,3.8,-.85,body);box(.3,.2,.3,0x6a4a2a,.04,.9,4.6,-.85,body)}
}
function avatar(o={}){OUTL=false;MATTE=true;RS=.18;const A=_avatar(o);MATTE=false;RS=1;return A}
function _avatar(o={}){const skin=o.skin??0xedbb8a,shirt=o.shirt??0x1238d8,pants=o.pants??0x20232e;
 const g=new THREE.Group(),body=group(g);box(2,2,1,shirt,.16,0,3,0,body);o.stripe&&box(2.03,.28,1.03,o.stripe,.05,0,2.55,0,body);
 const limb=(x,y,c,c2)=>{const p=group(body,x,y,0);box(.96,2,.98,c,.16,0,-.85,0,p);c2&&box(.98,.55,1,c2,.12,0,-1.6,0,p);!c2&&box(1.02,.34,1.2,0x1a1a22,.14,0,-1.72,.1,p);return p};
 const aL=limb(-1.5,3.85,shirt,skin),aR=limb(1.5,3.85,shirt,skin),lL=limb(-.5,1.85,pants),lR=limb(.5,1.85,pants);
 const head=group(body,0,4.72,0);{const hg=gk('head',()=>new RoundedBoxGeometry(1.48,1.4,1.34,10,.4));const hm=new THREE.Mesh(hg,M(skin));hm.castShadow=hm.receiveShadow=true;head.add(hm)}
 const FA=o.fs?facesFor2(o.fk,o.fs):facesFor(o.id);const fgeo=gk('facegeo',()=>{const q=new THREE.PlaneGeometry(1.12,1.12,24,24),p=q.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);const dx=Math.max(Math.abs(x)-.34,0),dy=Math.max(Math.abs(y)-.30,0);p.setZ(i,.27+Math.sqrt(Math.max(.16-dx*dx-dy*dy,0))+.006)}q.computeVertexNormals();return q});const face=new THREE.Mesh(fgeo,FA.smile);head.add(face);
 let nose=null;if(o.nose){nose=box(.24,.22,.2,0xe8222e,.08,0,.0,.72,head)}
 const hair=o.hair??0x17110f;const id=o.id;
 if(!id){box(1.5,.46,1.42,hair,.2,0,.72,0,head);box(1.5,.8,.4,hair,.16,0,.4,-.58,head);
  if(o.bun){box(.8,.7,.8,hair,.34,0,1.15,-.3,head)}else for(let i=0;i<5;i++)box(.5,.34,.55,hair,.16,-.5+i*.25,.98+(i%2)*.1,(i%3-1)*.2,head);o.band&&box(1.56,.24,1.48,o.band,.08,0,.54,0,head)}
 const chest=(fn)=>{const t=canvasTex(256,256,(x,w,h)=>{x.lineCap='round';x.lineJoin='round';fn(x)});const m=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.MeshBasicMaterial({map:t,transparent:true}));m.position.set(0,3,.505);body.add(m);return m};
 const belt=(c=0x2a1a10,b=0xffc81c)=>{box(2.06,.22,1.06,c,.04,0,2.12,0,body);box(.4,.28,.1,b,.05,0,2.12,.55,body)};
 const sole=()=>{for(const p of[lL,lR])box(1.04,.18,1.24,0xf4f4f4,.07,0,-1.82,.1,p)};
 if(id==='hero'){
  // neuer Look: kurze weiche Haare mit Pony, kein Stirnband, keine rote Nase
  spikeHair(head,0x3a2214,.42,true);
  chest(x=>{x.fillStyle='#e8eaff';x.beginPath();x.moveTo(80,0);x.lineTo(128,60);x.lineTo(176,0);x.closePath();x.fill();x.strokeStyle='#0a2090';x.lineWidth=7;x.stroke();
   x.fillStyle='#ffd21c';x.strokeStyle='#0a1a60';x.lineWidth=7;x.beginPath();for(let i=0;i<10;i++){const r=i%2?15:34,a=-Math.PI/2+i*Math.PI/5;x.lineTo(188+Math.cos(a)*r,100+Math.sin(a)*r)}x.closePath();x.fill();x.stroke();
   x.strokeStyle='#0a1a60';x.lineWidth=5;x.beginPath();x.moveTo(128,60);x.lineTo(128,170);x.stroke();x.fillStyle='#c8d0ff';x.fillRect(120,56,16,10);
   x.fillStyle='rgba(0,0,60,.28)';x.fillRect(46,150,56,46);x.strokeStyle='#0a1a60';x.lineWidth=4;x.strokeRect(46,150,56,46)});
  for(const[p,sx]of[[aL,-1],[aR,1]]){box(1.0,.3,1.02,0xf0a81c,.06,0,-.6,0,p);box(1.04,.18,1.06,0xffffff,.04,0,-1.5,0,p)}
  belt(0x2a1a10);sole();
 }
 if(id==='mia'){
  box(1.52,.5,1.44,hair,.2,0,.72,0,head);box(1.5,2.6,.5,hair,.2,0,-.75,-.58,head);
  for(const sx of[-1,1]){box(.34,1.7,.5,hair,.14,sx*.78,-.3,.18,head);box(.3,.5,.36,hair,.1,sx*.74,-1.1,.18,head)}
  for(let i=0;i<5;i++)box(.34,.5,.3,hair,.12,-.56+i*.28,.78,.62,head).rotation.z=(i-2)*.12;
  ell(.46,.46,.46,hair,0,1.18,-.3,head);torus(.34,.09,0xe83b9c,0,.95,-.3,head).rotation.x=1.3;
  chest(x=>{x.fillStyle='#ffd8ec';x.beginPath();x.moveTo(90,0);x.lineTo(128,40);x.lineTo(166,0);x.closePath();x.fill();
   x.fillStyle='#ff9fce';x.strokeStyle='#8a1a58';x.lineWidth=7;x.beginPath();x.moveTo(128,170);x.bezierCurveTo(60,120,76,66,128,100);x.bezierCurveTo(180,66,196,120,128,170);x.fill();x.stroke();
   x.fillStyle='#fff';x.beginPath();x.arc(108,98,7,0,7);x.fill();x.strokeStyle='#ffe8f4';x.lineWidth=5;x.beginPath();x.moveTo(106,30);x.lineTo(104,60);x.moveTo(150,30);x.lineTo(152,60);x.stroke()});
  for(const p of[aL,aR])box(1.0,.14,1.02,0xffffff,.04,0,-.55,0,p);
  belt(0x3a2a6a,0xff9fce);sole();
  const pk=box(.9,.8,.5,o.pack||0xffd21c,.2,0,3,-.78,body);box(.6,.36,.12,0xe8a800,.06,0,2.7,-1.05,body);
 }
 if(id==='max'){
  maxHair(head,0x4a3020);
  chest(x=>{x.fillStyle='#f2f2f5';x.fillRect(80,0,38,256);x.fillRect(138,0,38,256);x.fillStyle='#14141a';x.beginPath();x.moveTo(114,22);x.lineTo(142,22);x.lineTo(146,200);x.lineTo(110,200);x.closePath();x.fill();
   x.strokeStyle='#26262e';x.lineWidth=5;x.beginPath();x.moveTo(70,0);x.lineTo(84,130);x.moveTo(186,0);x.lineTo(172,130);x.stroke();
   x.fillStyle='#0a0a0e';x.strokeStyle='#3a3a46';x.lineWidth=4;x.beginPath();x.moveTo(128,24);x.lineTo(78,4);x.quadraticCurveTo(66,26,78,48);x.closePath();x.fill();x.stroke();x.beginPath();x.moveTo(128,24);x.lineTo(178,4);x.quadraticCurveTo(190,26,178,48);x.closePath();x.fill();x.stroke();x.fillStyle='#14141a';x.beginPath();x.arc(128,26,13,0,7);x.fill();x.stroke()});
  belt(0x15151a,0xd0d4dc);
 }
 if(id==='mayor'){const B=o.boss;
  ell(.78,.42,.74,hair,0,.62,-.1,head);ell(.76,.8,.34,hair,0,.0,-.52,head);for(const sx of[-1,1]){ell(.24,.5,.55,hair,sx*.72,.1,-.05,head);ell(.3,.22,.28,hair,sx*.66,.58,.2,head)}
  for(let i=0;i<5;i++)blade(head,hair,[-.5+i*.25,.8,.45],[(i-2)*.2,-.3,1],.14,.4,.5,i);
  for(let i=0;i<16;i++){const az=i/16*Math.PI*2;const p=onDome(.55+(i%3)*.25,az);blade(head,tn(hair,-.04+(i%3)*.04),p,[p[0]*1.1,.5,p[2]*1.1-.4],.17,.32+pr(i,3)*.12,.5,i)}
  for(const sx of[-1,1])for(let k=0;k<5;k++)blade(head,tn(hair,(k%2)*.04-.03),[sx*(.8),.2-k*.1,-.1-k*.1],[sx,-.6,-.4],.17,.4,.5,k);
  chest(x=>{x.fillStyle='#fff';x.beginPath();x.moveTo(88,0);x.lineTo(128,120);x.lineTo(168,0);x.closePath();x.fill();
   x.fillStyle=(B?'#4a2a8a':'#0f6a38');x.strokeStyle=(B?'#26104e':'#073a1c');x.lineWidth=6;x.beginPath();x.moveTo(70,0);x.lineTo(112,150);x.lineTo(88,160);x.lineTo(34,20);x.closePath();x.fill();x.stroke();x.beginPath();x.moveTo(186,0);x.lineTo(144,150);x.lineTo(168,160);x.lineTo(222,20);x.closePath();x.fill();x.stroke();
   x.fillStyle=B?'#2ad0d8':'#e8222e';x.beginPath();x.moveTo(128,22);x.lineTo(98,6);x.lineTo(98,40);x.closePath();x.fill();x.beginPath();x.moveTo(128,22);x.lineTo(158,6);x.lineTo(158,40);x.closePath();x.fill();x.fillStyle='#b01020';x.beginPath();x.arc(128,22,8,0,7);x.fill();
   x.fillStyle=(B?'#c8c8dc':'#ffc81c');for(const yy of[170,206]){x.beginPath();x.arc(128,yy,8,0,7);x.fill()}
   x.strokeStyle=(B?'#c8c8dc':'#ffc81c');x.lineWidth=14;x.beginPath();x.moveTo(30,30);x.lineTo(226,150);x.stroke();x.fillStyle=(B?'#e8e8f4':'#ffd84a');x.strokeStyle=(B?'#5a5a70':'#8a6000');x.lineWidth=5;x.beginPath();x.arc(60,164,24,0,7);x.fill();x.stroke();x.fillStyle='#e8222e';x.beginPath();x.arc(60,164,10,0,7);x.fill()});
  for(const p of[aL,aR])box(1.0,.2,1.02,(B?0xc8c8dc:0xffc81c),.05,0,-.62,0,p);
  belt(0x1a1a1a,(B?0xc8c8dc:0xffc81c));sole();for(const p of[lL,lR])box(.12,1.3,1.02,0x1a1a22,0,0,-.7,.0,p).visible=false;
 }

 if(id==='lily'){
  dome(head,tn(hair,-.01));hemi(1.0,.9,1.0,tn(hair,-.01),0,.3,-.1,head);ell(.9,1.5,.45,tn(hair,-.02),0,-.9,-.55,head);
  for(let i=0;i<22;i++){const x=-.8+i*.0727;const c=cap(.11+pr(i)*.05,2.4+pr(i,2)*1.0,tn(hair,(i%4)*.012),x,-1.7-pr(i,3)*.2,-.76-pr(i,4)*.1,head);c.rotation.z=(i-11)*.02+(pr(i,5)-.5)*.05}
  for(const sx of[-1,1]){for(let k=0;k<7;k++){const c=cap(.12,1.9+pr(k+sx)*.7,tn(hair,(k%3)*.014),sx*(.78+k*.03),-1.0,-.05+k*.1,head);c.rotation.z=sx*(.04+k*.012)}
   for(let k=0;k<5;k++){const f=cap(.1,1.8+k*.3,tn(hair,(k%2)*.02),sx*(.76+k*.08),-1.5,.6+k*.04,head);f.rotation.z=sx*(.05+k*.04);f.rotation.x=-.08}}
  for(let i=0;i<14;i++){const az=Math.PI*(.18+i*.048);const p=onDome(.4+(i%2)*.05,az);const d=nrm(p);d[1]-=1.4;d[0]+=(i-7)*.05;blade(head,tn(hair,(i%3)*.015),p,d,.15,.5+pr(i,8)*.2,.5,i)}
  for(let k=0;k<6;k++)blade(head,tn(hair,k*.01),[.5-k*.1,.8,.62],[-.9-k*.05,-.9,.5],.14,.9-k*.07,.5,k);
  for(let i=0;i<4;i++)blade(head,tn(hair,.02),[-.6+i*.1,.74,.62],[-.2,-1,.5],.13,.6+i*.04,.5,i);
  for(let i=0;i<12;i++){const az=i/12*Math.PI*2;const p=onDome(.85,az);blade(head,tn(hair,.05+(i%2)*.03),p,[p[0]*2,.9,p[2]*2],.22,.14+pr(i,9)*.08,.6,i)}
  chest(x=>{x.fillStyle='#fff';x.beginPath();x.moveTo(84,0);x.lineTo(128,92);x.lineTo(172,0);x.closePath();x.fill();
   x.fillStyle='#16161c';x.strokeStyle='#000';x.lineWidth=4;x.beginPath();x.moveTo(110,26);x.lineTo(146,26);x.lineTo(140,180);x.lineTo(128,196);x.lineTo(116,180);x.closePath();x.fill();x.stroke();
   x.fillStyle='#0c0c10';x.beginPath();x.moveTo(60,0);x.lineTo(112,150);x.lineTo(90,170);x.lineTo(20,30);x.closePath();x.fill();x.beginPath();x.moveTo(196,0);x.lineTo(144,150);x.lineTo(166,170);x.lineTo(236,30);x.closePath();x.fill()});
  for(const p of[aL,aR])box(1.0,.14,1.02,0xd8884a,.02,0,-.6,0,p);
  box(2.1,.5,1.1,0x15151c,.03,0,2.25,0,body);for(let i=0;i<10;i++)box(.18,.5,1.12,0x0c0c10,0,-.9+i*.2,2.0,0,body);
  for(const p of[lL,lR]){box(1.04,.9,1.04,0xf2f2f6,.03,0,-1.0,0,p);box(1.06,1.3,.95,0xd8884a,0,0,-.05,0,p).position.y=-.1;box(1.06,.5,1.06,0x1a1a22,.03,0,-1.6,.02,p)}
 }
 if(id==='kid'&&o.look)kidLook(o,{head,body,aL,aR,lL,lR,chest,belt,sole,hair});
 if(id==='kid'&&!o.look){
  spikeHair(head,hair,.8);
  chest(x=>{x.fillStyle='rgba(255,255,255,.9)';for(const yy of[40,100,160])x.fillRect(0,yy,256,26);x.fillStyle='#e8461c';x.strokeStyle='#7a1a08';x.lineWidth=6;x.beginPath();x.arc(128,128,40,0,7);x.fill();x.stroke();x.fillStyle='#fff';x.font='bold 56px sans-serif';x.textAlign='center';x.fillText('7',128,148)});
  for(const p of[aL,aR])box(1.0,.16,1.02,0xe8461c,.04,0,-.55,0,p);
  belt(0x2a1a10,0xc0c0c0);sole();
 }
 const a={g,body,head,face,nose,aL,aR,lL,lR,
  set(f){face.material=FA[f]},
  pose(al=0,ar=0,ll=0,lr=0,spread=0){aL.rotation.set(al,0,-spread);aR.rotation.set(ar,0,spread);lL.rotation.set(ll,0,-spread*.15);lR.rotation.set(lr,0,spread*.15)},
  flail(t,ph=0,s=1){a.pose(Math.sin(t*5+ph)*.7*s-.4,Math.sin(t*5.6+ph+2)*.7*s-.4,Math.sin(t*4+ph)*.5*s,Math.sin(t*4.4+ph+3)*.5*s,1.5+Math.sin(t*3+ph)*.5*s)},
  rest(){a.pose();body.rotation.set(0,0,0);head.rotation.set(0,0,0)}};
 return a}
function car(c){OUTL=true;const r=_car(c);OUTL=false;return r}
function _car(c){const g=new THREE.Group();box(4,1.3,7,c,.55,0,1.4,0,g);box(3.5,1.3,3.6,c,.6,0,2.5,-.3,g);box(3.6,.85,3.1,0xaee4ff,.25,0,2.55,-.3,g);
 for(const x of[-2,2])for(const z of[-2.3,2.3]){const w=cyl(.8,.8,.6,0x15151a,x,.8,z,g,22);w.rotation.z=Math.PI/2;const h=cyl(.42,.42,.64,0xd8dce4,x,.8,z,g,14);h.rotation.z=Math.PI/2}
 for(const x of[-1.2,1.2])ell(.34,.3,.16,0xfff3b8,x,1.5,3.5,g);for(const x of[-1.2,1.2])ell(.3,.25,.12,0xe8222e,x,1.5,-3.5,g);return g}
function dog(){OUTL=true;const r=_dog();OUTL=false;return r}
function _dog(){const g=new THREE.Group(),c=0x9a5a26,lt=0xf4e8d0,dkc=0x5a2e10;
 ell(.68,.62,1.2,c,0,1.4,-.1,g);ell(.5,.5,.5,lt,0,1.2,.9,g);ell(.65,.6,.55,c,0,1.45,-.8,g);
 const h=group(g,0,2.1,1.35);ell(.58,.52,.54,c,0,0,0,h);ell(.3,.24,.38,lt,0,-.15,.5,h);ell(.12,.09,.1,0x111111,0,-.02,.86,h);ell(.2,.05,.28,0xff7a9a,0,-.38,.6,h);
 for(const x of[-.22,.22]){ell(.1,.13,.06,0x15151a,x,.16,.5,h);ell(.035,.04,.03,0xffffff,x+.02,.2,.54,h)}
 for(const sx of[-1,1]){const e=ell(.2,.5,.32,dkc,sx*.6,.05,-.05,h);e.rotation.z=sx*.35}
 for(const x of[-.4,.4])for(const z of[-.85,.85]){const l=group(g,x,.95,z);cap(.17,.5,c,0,-.4,0,l);ell(.24,.14,.3,lt,0,-.85,.05,l)}
 tube([[0,1.7,-1.3],[0,2.0,-1.9],[0,2.5,-2.1]],.14,c,g);torus(.44,.08,0xe8222e,0,1.9,1.05,g).rotation.x=0;ell(.12,.12,.06,0xffc81c,0,1.55,1.5,g);return g}

function cat(c=0xf0a030){OUTL=true;const r=_cat(c);OUTL=false;return r}
function _cat(c=0xf0a030){const g=new THREE.Group(),lt=0xfff0dc;
 ell(.46,.42,.9,c,0,.85,0,g);ell(.34,.3,.4,lt,0,.7,.55,g);
 for(let i=0;i<3;i++){const s=ell(.48,.05,.14,0x6a3a10,0,1.25,.3-i*.4,g)}
 const h=group(g,0,1.45,.95);ell(.5,.44,.44,c,0,0,0,h);ell(.2,.14,.14,lt,0,-.12,.38,h);ell(.06,.05,.05,0xff7a9a,0,-.04,.5,h);
 for(const x of[-.2,.2]){ell(.07,.1,.04,0x1a1a1a,x,.08,.4,h)}
 for(const s of[-1,1]){const e=cyl(0,.17,.4,c,s*.3,.46,0,h,4);e.rotation.z=-s*.25;const i=cyl(0,.09,.3,0xff8aa8,s*.3,.44,.07,h,4);i.rotation.z=-s*.25;
  for(let k=0;k<3;k++){const w=cyl(.012,.012,.7,0xffffff,s*.5,-.06+k*.06,.4,h,4);w.rotation.z=Math.PI/2+s*(.18-.18*k)}}
 for(const x of[-.2,.2])for(const z of[-.5,.5]){const l=group(g,x,.7,z);cap(.1,.35,c,0,-.25,0,l);ell(.13,.08,.17,0xffffff,0,-.62,.03,l)}
 tube([[0,.9,-.85],[0,1.2,-1.4],[0,1.9,-1.5],[0,2.2,-1.2]],.1,c,g);ell(.11,.11,.11,0xffffff,0,2.22,-1.2,g);
 torus(.36,.05,0xe8222e,0,1.3,.75,g).rotation.x=Math.PI/2*.8;ell(.07,.07,.04,0xffc81c,0,1.0,1.1,g);return g}
function horse(c,m=0x2a1a10){OUTL=true;const r=_horse(c,m);OUTL=false;return r}
function _horse(c,m=0x2a1a10){const g=new THREE.Group(),legs=[];
 ell(.9,.95,2.1,c,0,3.3,0,g);ell(.8,.8,.8,c,0,3.4,-1.5,g);ell(.75,.8,.8,c,0,3.5,1.3,g);
 tube([[0,3.9,1.4],[0,4.8,2.1],[0,5.7,2.7]],.5,c,g);
 const hd=group(g,0,5.8,3.3);hd.rotation.x=.45;ell(.5,.55,.7,c,0,0,0,hd);ell(.4,.45,.55,c,0,-.3,.65,hd);ell(.12,.1,.1,0x111111,.0,-.5,1.05,hd);
 for(const s of[-1,1]){ell(.07,.1,.05,0x111111,s*.4,.1,.35,hd);cyl(0,.14,.5,m,s*.25,.62,-.1,hd,5)}
 for(let i=0;i<6;i++){const q=ell(.1,.5,.2,m,0,5.5-i*.18,1.8+i*.1,g);q.rotation.x=-.5}
 tube([[0,3.9,-1.9],[0,3.2,-2.7],[0,1.8,-2.8]],.18,m,g);
 for(const x of[-.5,.5])for(const z of[-1.4,1.4]){const p=group(g,x,2.5,z);cap(.26,1.6,c,0,-1.2,0,p);ell(.3,.22,.34,m,0,-2.35,.04,p);legs.push(p)}
 ell(.98,.12,1.2,0xd8261c,0,4.1,0,g);ell(.5,.18,.65,0x5a2a10,0,4.3,-.2,g);ell(.12,.12,.12,0xffc81c,0,4.5,.3,g);
 torus(.5,.05,0x3a2010,0,5.9,3.35,g).rotation.x=.45+Math.PI/2;
 for(let i=0;i<legs.length;i+=2)ell(.32,.2,.36,0xffffff,0,-2.3,.04,legs[i]);g.userData.legs=legs;return g}
function elephant(){OUTL=true;const r=_elephant();OUTL=false;return r}
function _elephant(){const g=new THREE.Group(),c=0x8c93a8,legs=[];
 ell(2.7,2.5,3.9,c,0,6,0,g);ell(2.4,2.2,1.8,c,0,6.2,-2.5,g);
 const head=group(g,0,7.2,4.2);ell(1.9,1.9,1.8,c,0,0,0,head);
 for(const x of[-1.0,1.0]){ell(.28,.34,.14,0xffffff,x,.5,1.55,head);ell(.14,.17,.1,0x111111,x,.5,1.66,head);ell(.3,.07,.1,0x4a4f62,x,1.0,1.55,head)}
 const ears=[];for(const s of[-1,1]){const e=group(head,s*1.7,.3,-.3);const ear=ell(.2,2.0,1.8,0xa6adc4,s*.4,0,-.2,e);ell(.14,1.5,1.35,0xc89aa8,s*.28,-.05,-.12,e);e.rotation.y=s*.35;ears.push(e)}
 const trunk=group(head,0,-.5,1.5);
 ell(.62,.9,.62,c,0,-.5,.3,trunk);ell(.52,.9,.52,c,0,-1.5,.5,trunk);ell(.44,.8,.44,c,0,-2.4,.8,trunk);ell(.36,.5,.4,c,0,-3.1,1.05,trunk);
 for(let i=0;i<4;i++)torus(.5-i*.05,.04,0x767d92,0,-.6-i*.55,.45+i*.12,trunk).rotation.x=Math.PI/2;
 for(const s of[-1,1]){const t=cyl(0,.2,1.9,0xfff6e0,s*1.1,-.9,2.1,head,10);t.rotation.x=Math.PI/2+.25}
 for(const x of[-1.5,1.5])for(const z of[-2.3,2.3]){const p=group(g,x,4,z);cyl(.85,.95,3.9,c,0,-2,0,p,18);ell(1.0,.28,1.05,0x6a7088,0,-3.8,.1,p);for(const k of[-.45,0,.45])ell(.2,.17,.12,0xf4efe0,k,-3.8,.85,p);legs.push(p)}
 tube([[0,6.8,-3.7],[0,6.0,-4.3],[0,4.7,-4.4]],.17,c,g);ell(.2,.4,.2,0x4a4f62,0,4.4,-4.4,g);
 for(const x of[-1.4,1.4])ell(.3,.2,.1,0xff9fb0,x,-.4,1.55,head).material=new THREE.MeshBasicMaterial({color:0xff9fb0,transparent:true,opacity:.55});
 g.userData={legs,trunk,head,ears};return g}
function umbrella(){OUTL=true;const r=_umbrella();OUTL=false;return r}
function _umbrella(){const g=new THREE.Group();cyl(.09,.09,4,0x5a3a1a,0,2,0,g,10);
 for(let i=0;i<8;i++){const w=new THREE.Mesh(new THREE.SphereGeometry(3.4,6,10,i*Math.PI/4,Math.PI/4,0,Math.PI*.33),new THREE.MeshStandardMaterial({color:i%2?0xffffff:0xe8222e,roughness:.5,side:THREE.DoubleSide}));w.scale.y=.55;w.position.y=2.6;w.castShadow=true;g.add(w)}
 ell(.18,.18,.18,0xffd21c,0,5.3,0,g);tube([[0,0,0],[0,-.5,0],[.3,-.8,0],[.6,-.5,0]],.09,0x5a3a1a,g,10);return g}
function bellFrame(){OUTL=true;const r=_bellFrame();OUTL=false;return r}
function _bellFrame(){const g=new THREE.Group();for(const x of[-3.4,3.4]){cyl(.45,.55,10,0x7a3b12,x,5,0,g,12);ell(.7,.4,.7,0x5a2a0c,x,10.1,0,g)}cyl(.4,.4,8.2,0x7a3b12,0,10,0,g,12).rotation.z=Math.PI/2;
 const piv=group(g,0,9.5,0);const pts=[];for(let i=0;i<=14;i++){const k=i/14;pts.push(new THREE.Vector2(.25+Math.pow(k,2.2)*2.1+(k>.9?.12:0),-k*3.4))}
 const bell=new THREE.Mesh(new THREE.LatheGeometry(pts,32),new THREE.MeshStandardMaterial({color:0xffc81c,roughness:.28,metalness:.55,side:THREE.DoubleSide}));bell.position.y=-2.4;bell.castShadow=true;piv.add(bell);
 cyl(.12,.12,2.6,0x333333,0,-1.2,0,piv,8);ell(.5,.5,.5,0x333333,0,-5.8,0,piv);cyl(.09,.09,6,0xd8c8a0,0,-7.6,0,piv,6);g.userData.piv=piv;return g}

const HERO={shirt:0x1238d8,stripe:0xf0a81c,band:0xc81420,nose:true};
const TEACH={shirt:0x8a1fd0,hair:0xe4e4ee,bun:true,skin:0xe8b078};
const looks=()=>({shirt:[0xe8461c,0xf2f2f2,0x17b58a,0xe83b9c,0x7a35d8,0xf0b41c,0x2a8cf0][rnd()*7|0],pants:[0x20232e,0x1b4fd0,0x6b3b2a,0x333a55][rnd()*4|0],skin:[0xf0c090,0xd99a5b,0x8a5330,0xffd7ae][rnd()*4|0],hair:[0x17110f,0x4a2a14,0xd8a030][rnd()*3|0]});
// ---------- props ----------
function desk(){const g=new THREE.Group();box(3.4,.3,2.2,0xe8a850,.1,0,2.2,0,g);for(const x of[-1.5,1.5])for(const z of[-.9,.9])box(.22,2.1,.22,0x2a2a33,0,x,1.05,z,g);box(1.1,.04,1.4,0xffffff,0,.2,2.37,0,g);box(.12,.1,1,0xf0c020,0,1,2.42,.1,g);return g}
function chair(){const g=new THREE.Group();box(2,.25,1.8,0xd8261c,.1,0,1.4,0,g);box(2,2.3,.25,0xd8261c,.1,0,2.6,-.85,g);for(const x of[-.8,.8])for(const z of[-.7,.7])box(.18,1.35,.18,0x2a2a33,0,x,.68,z,g);return g}
function flower(){const g=new THREE.Group();const s=new THREE.SphereGeometry(1,20,14);const pm=M(0xff4fb0);for(let i=0;i<7;i++){const a=i/7*Math.PI*2,m=new THREE.Mesh(s,pm);m.scale.set(.62,.62,.2);m.position.set(Math.cos(a)*.82,Math.sin(a)*.82,0);g.add(m)}const c=new THREE.Mesh(s,M(0xffd21c));c.scale.set(.58,.58,.38);g.add(c);box(.22,3.6,.22,0x1f9a3a,.1,0,-2.5,-.1,g);box(.9,.4,.15,0x2fbf4a,.07,.55,-2.6,-.1,g);return g}
function stroller(){const g=new THREE.Group();box(2.6,1.3,3,0x1ec8e0,.55,0,2.1,0,g);const h=box(2.7,1.6,1.3,0x1597b8,.6,0,3.2,-1.1,g);h.rotation.x=.3;box(2.4,.18,.18,0x333340,0,0,3.9,-2.1,g);for(const x of[-1.15,1.15]){box(.15,2,.15,0x333340,0,x,3,-1.8,g).rotation.x=-.4;for(const z of[-1,1])box(.4,1.2,1.2,0x15151a,.55,x,.6,z,g)}return g}
// ---------- sky / lights ----------
function skyTex(a,b){return canvasTex(4,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(.55,'#8cc4ff');g.addColorStop(.8,'#ffd9b0');g.addColorStop(1,'#ffb88a');x.fillStyle=g;x.fillRect(0,0,w,h)})}
function scene(bgA,bgB){const s=new THREE.Scene();s.background=skyTex(bgA,bgB);s.add(new THREE.HemisphereLight(0xbcd8ff,0xb08a70,1.05));s.fog=new THREE.FogExp2(0xffd9b4,.0046);const rim=new THREE.DirectionalLight(0x7fb0ff,1.6);rim.position.set(-40,18,-30);s.add(rim);
 const d=new THREE.DirectionalLight(0xffc27a,3.6);d.position.set(25,60,35);d.castShadow=true;d.shadow.mapSize.set(2048,2048);Object.assign(d.shadow.camera,{left:-70,right:70,top:60,bottom:-60,far:320});d.shadow.bias=-.0008;d.shadow.radius=3;d.shadow.normalBias=.03;s.add(d,d.target);s.userData.sun=d;return s}
// ---------- city ----------
const winTex={};function wins(c){return winTex[c]||(winTex[c]=canvasTex(256,512,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);for(let r=0;r<8;r++){x.fillStyle='rgba(255,255,255,.55)';x.fillRect(0,r*64+56,w,5);for(let i=0;i<4;i++){x.fillStyle='#e9f7ff';x.fillRect(i*64+13,r*64+9,38,42);x.fillStyle='#8fd0ff';x.fillRect(i*64+17,r*64+13,30,34)}}}))}
function city(s){const g=group(s);seed=99;box(300,1,500,0x7ccf52,0,0,-.62,-120,g);box(22,.2,500,0x33343d,0,0,-.1,-120,g);
 for(const x of[-15,15])box(8,.4,500,0xd7d3cc,0,x,0,-120,g);
 for(let z=100;z>-340;z-=9){box(.35,.04,4.5,0xffffff,0,-5.5,.03,z,g);box(.35,.04,4.5,0xffffff,0,5.5,.03,z,g)}
 for(const x of[-.35,.35])box(.28,.04,500,0xffc81c,0,x,.03,-120,g);
 const cols=['#e63b2e','#2050e0','#f08a1c','#8a3ae0','#f2c21c','#1fb5c8','#e84a9a'];
 for(const sx of[-1,1])for(let z=60;z>-320;z-=17){const h=20+rnd()*30,c=cols[rnd()*7|0];const m=new THREE.MeshStandardMaterial({map:wins(c),roughness:.7});const t=wins(c);
  const geo=new THREE.BoxGeometry(14,h,14);const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++){uv.setY(i,uv.getY(i)*h/26)}t.wrapT=THREE.RepeatWrapping;
  const b=new THREE.Mesh(geo,m);b.position.set(sx*27,h/2,z);(window.BLD=window.BLD||[]).push({sx,z,h});b.receiveShadow=true;g.add(b);box(15,1,15,0xeeeae2,0,sx*27,h+.5,z,g);
  const tr=group(g,sx*16.5,0,z+8);box(.8,3,.8,0x7a4a22,0,0,1.5,0,tr);box(3.2,2.4,3.2,0x2fa83a,.8,0,3.8,0,tr);box(2.2,1.8,2.2,0x3cc248,.6,0,5.4,0,tr)}
 for(let i=0;i<26;i++){const c=group(g,(rnd()-.5)*220,55+rnd()*60,-60-rnd()*260);for(let k=0;k<3;k++){const m=box(9-k,4,5,new THREE.MeshBasicMaterial({color:0xffffff}),2,k*5-5,(k==1)*2,0,c);m.castShadow=false}}
 return g}

function cityDetail(s){const g=group(s);seed=303;for(const{sx,z,h}of window.BLD){for(const dz of[-7,7])box(.9,h,.9,0xf2ede4,.1,sx*20.1,h/2,z+dz,g);for(let y=11;y<h;y+=11)box(14.6,.55,14.6,0xf4efe6,.1,sx*27,y,z,g);if(h>30||(z|0)%2==0){box(3,1.6,3,0xb0b4bc,.15,sx*27+2,h+1.8,z-2,g);box(.22,5.5,.22,0x333340,.05,sx*27-3,h+3.4,z+3,g);box(.5,.5,.5,0xe8222e,.2,sx*27-3,h+6.3,z+3,g)}else{const t=new THREE.Mesh(new THREE.CylinderGeometry(1.8,1.8,2.6,16),M(0x8a5a30));t.position.set(sx*27,h+2.3,z);t.castShadow=true;g.add(t);const c=new THREE.Mesh(new THREE.ConeGeometry(2,1.3,16),M(0x6a3a1a));c.position.set(sx*27,h+4.2,z);g.add(c)}}const cols=[0xe63b2e,0x2050e0,0xf08a1c,0x8a3ae0,0xf2c21c,0x1fb5c8,0xe84a9a];
 for(const sx of[-1,1])for(let z=60,i=0;z>-320;z-=17,i++){const c=cols[(i*3+(sx>0?2:0))%7];
  box(14.2,.7,3.2,c,.2,sx*18.6,5.2,z,g);box(14.2,.4,.3,0xffffff,.08,sx*17.1,4.7,z,g);
  box(3,4.4,.3,0x4a2a14,.12,sx*19.85,2.2,z+3,g);box(4.4,3,.25,new THREE.MeshStandardMaterial({color:0xdff4ff,emissive:0xffe6a0,emissiveIntensity:.55,roughness:.2}),.1,sx*19.85,2.7,z-3,g);
  box(5,1.2,.3,0xfff6d8,.1,sx*19.8,6.4,z,g)}
 for(const sx of[-1,1])for(let z=48;z>-300;z-=24){const p=group(g,sx*12,0,z);box(.4,10,.4,0x2a2a38,.1,0,5,0,p);box(2.6,.35,.35,0x2a2a38,.08,-sx*1.2,10,0,p);box(1.5,.6,1.5,0xfff3b8,.2,-sx*2.4,9.8,0,p).material=new THREE.MeshBasicMaterial({color:0xfff3b8})}
 for(const sx of[-1,1])for(let z=30;z>-300;z-=34){const p=group(g,sx*16.2,0,z);box(4,.4,1.5,0x8a5a30,.1,0,1.5,0,p);box(4,1.4,.3,0x8a5a30,.1,0,2.4,-sx*.6,p);for(const x of[-1.6,1.6])box(.3,1.4,1.2,0x2a2a33,.05,x,.7,0,p)}
 for(const sx of[-1,1])for(let z=20;z>-300;z-=40){const p=group(g,sx*13,0,z+8);box(.9,1.6,.9,0xe8222e,.3,0,.8,0,p);box(1.1,.3,1.1,0xe8222e,.1,0,1.7,0,p)}
 for(const z of[-12,-60,-110])for(let x=-9.5;x<=9.5;x+=2.1)box(1.2,.04,6,0xffffff,0,x,.05,z,g);
 [[-45,-8.4,0xe0281c],[-75,8.4,0x1c6ae0],[-105,-8.4,0xf0c81c],[-38,8.4,0xf4f4f4],[-135,8.4,0x17b58a]].forEach(([z,x,c])=>{const k=car(c);k.position.set(x,0,z);k.rotation.y=Math.PI/2*(x<0?0:0);g.add(k)})
 seed=404;for(let i=0;i<40;i++){const sx=rnd()<.5?-1:1;const b=group(g,sx*(12.2+rnd()*5),0,60-rnd()*320);box(1.8,1.2,1.8,0x2fa83a,.5,0,.6,0,b);box(1.2,.9,1.2,0x3cc248,.4,.3,1.2,.2,b);if(rnd()<.5)box(.4,.4,.4,0xff6ab0,.15,-.4,1.5,.5,b)}
 return g}
// ---------- crown / sign ----------
function crown(){const g=new THREE.Group();box(1.2,.28,1.2,0xffc81c,.06,0,0,0,g);for(const x of[-.45,0,.45])box(.26,.5,.26,0xffd84a,.08,x,.35,0,g);box(.2,.2,.2,0xe8222e,.08,0,.3,.55,g);return g}
