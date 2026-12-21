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
// ================= EP14: DIG A MUSEUM — Werbung (Roblox look: Ziegel-Museum, Schachbrett-Gras, Voxel-Baeume) =================
const hash=(a,b)=>{let x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x)};
const town=scene('#18bcd6','#b890f0');
// Himmel: tuerkis -> lila
town.background=canvasTex(4,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#10b4d4');g.addColorStop(.35,'#3fd0e0');g.addColorStop(.62,'#8f86ee');g.addColorStop(.85,'#c38af0');g.addColorStop(1,'#e8a8e8');x.fillStyle=g;x.fillRect(0,0,w,h)});
town.fog=new THREE.FogExp2(0xb9a0ee,.0052);
{const sun=town.userData.sun;sun.color.set(0xffd2b0);sun.intensity=3.2}
const mapTile=(w,h,fn,rx,ry)=>{const t=canvasTex(w,h,fn);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);return t};
const mapMat=(t,r=.85)=>new THREE.MeshStandardMaterial({map:t,roughness:r});
// Gras (Schachbrett) + Stein-Plaza
{const gt=mapTile(128,128,(x,w,h)=>{x.fillStyle='#3fbe3c';x.fillRect(0,0,w,h);x.fillStyle='#4fd048';x.fillRect(0,0,64,64);x.fillRect(64,64,64,64)},60,60);
 const gr=new THREE.Mesh(new THREE.PlaneGeometry(480,480),mapMat(gt));gr.rotation.x=-Math.PI/2;gr.position.set(0,-.02,-60);gr.receiveShadow=true;town.add(gr);
 const pt=mapTile(128,128,(x,w,h)=>{x.fillStyle='#b9b4d6';x.fillRect(0,0,w,h);x.fillStyle='#c9c4e6';x.fillRect(0,0,64,64);x.fillRect(64,64,64,64);x.strokeStyle='rgba(60,50,100,.18)';x.lineWidth=3;x.strokeRect(0,0,w,h)},14,11);
 const pl=new THREE.Mesh(new THREE.BoxGeometry(56,.5,44),mapMat(pt,.9));pl.position.set(0,-.2,-8);pl.receiveShadow=true;town.add(pl)}
// Ziegel-Textur
const brickT=canvasTex(256,256,(x,w,h)=>{x.fillStyle='#e6d6bd';x.fillRect(0,0,w,h);for(let r=0;r<8;r++){for(let c=0;c<4;c++){const o=r%2?32:0;x.fillStyle=['#b4523a','#a84a34','#bc5a40','#b04e38'][(r*3+c)%4];x.fillRect(c*64+o+2,r*32+2,60,28)}}});brickT.wrapS=brickT.wrapT=THREE.RepeatWrapping;
const brickM=(rx,ry)=>{const t=brickT.clone();t.repeat.set(rx,ry);t.needsUpdate=true;return new THREE.MeshStandardMaterial({map:t,roughness:.85})};
const CREAM=0xf1e6cf,ROOF=0xc23a28;
// ---------- Museum ----------
const MZ=-22;const museum=group(town,0,0,0);
{const g=museum;
 box(30,1.2,15,0xd8ceb8,.1,0,.6,MZ+.3,g);
 const body=new THREE.Mesh(new THREE.BoxGeometry(26,10,12),brickM(8,3));body.position.set(0,6.2,MZ);body.castShadow=body.receiveShadow=true;g.add(body);
 box(26.6,.7,12.6,CREAM,.1,0,1.55,MZ,g);box(26.6,.8,12.6,CREAM,.1,0,11.2,MZ,g);
 // Dach (Giebel entlang x)
 for(const s of[1,-1]){const r=box(27.6,.7,7.5,ROOF,.12,0,12.9,MZ+s*3.1,g);r.rotation.x=s*.46;r.position.y=13.2}
 box(27.8,.6,.9,0x8a2a1c,.1,0,14.55,MZ,g);
 // Giebel-Dreieck vorne (Portikus)
 {const sh=new THREE.Shape();sh.moveTo(-8,0);sh.lineTo(8,0);sh.lineTo(0,4.2);sh.closePath();const m=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:1,bevelEnabled:false}),M(CREAM));m.position.set(0,10.8,MZ+6.6);m.castShadow=true;g.add(m);
  const m2=new THREE.Mesh(new THREE.ExtrudeGeometry((()=>{const q=new THREE.Shape();q.moveTo(-6,.5);q.lineTo(6,.5);q.lineTo(0,3.3);q.closePath();return q})(),{depth:.2,bevelEnabled:false}),M(0xa24a34));m2.position.set(0,10.8,MZ+7.6);g.add(m2)}
 box(17,.9,3.4,CREAM,.08,0,10.4,MZ+8.3,g);
 box(18,.6,5,0xd8ceb8,.08,0,1.5,MZ+8.2,g);
 for(const x of[-6.3,-2.1,2.1,6.3]){const c=cyl(.72,.8,8.6,CREAM,x,6.0,MZ+9.2,g,18);cyl(1.05,1.05,.5,CREAM,x,1.9,MZ+9.2,g,18);cyl(1.05,1.05,.5,CREAM,x,10.0,MZ+9.2,g,18)}
 // Schild MUSEUM
 const sg=canvasTex(1024,256,(x,w,h)=>{x.fillStyle='#f1e6cf';x.fillRect(0,0,w,h);x.strokeStyle='#26325a';x.lineWidth=10;x.strokeRect(14,14,w-28,h-28);x.fillStyle='#26325a';x.font='bold 150px LG';x.textAlign='center';x.textBaseline='middle';x.fillText('MUSEUM',w/2,h/2+8)});
 const sp=new THREE.Mesh(new THREE.PlaneGeometry(10.4,2.6),new THREE.MeshBasicMaterial({map:sg}));sp.position.set(0,9.5,MZ+10.55);g.add(sp);
 // Tuer + Fenster
 box(4.4,6.2,.5,0x5a3420,.15,0,4.7,MZ+6.2,g);box(.18,6,.6,0x2c1810,0,0,4.7,MZ+6.25,g);for(const x of[-1.4,1.4])box(1.5,2.2,.64,0x7a4a2c,.1,x,5.2,MZ+6.25,g);
 const wt=canvasTex(128,256,(x,w,h)=>{x.fillStyle='#f1e6cf';x.fillRect(0,0,w,h);x.fillStyle='#3a5a8e';x.beginPath();x.moveTo(14,240);x.lineTo(14,90);x.arc(64,90,50,Math.PI,0);x.lineTo(114,240);x.closePath();x.fill();x.strokeStyle='#f1e6cf';x.lineWidth=7;x.beginPath();x.moveTo(64,40);x.lineTo(64,240);x.moveTo(14,130);x.lineTo(114,130);x.stroke()});
 for(const x of[-10.2,-6.2,6.2,10.2]){const w=new THREE.Mesh(new THREE.PlaneGeometry(2.3,4.6),new THREE.MeshBasicMaterial({map:wt}));w.position.set(x,6.2,MZ+6.05);g.add(w)}
 // Vitrine
 box(2.9,2.0,2.9,CREAM,.1,0,3.0,MZ+10.4,g);box(2.5,.25,2.5,0xc8bfa8,.05,0,4.1,MZ+10.4,g);
 const glass=new THREE.Mesh(new THREE.BoxGeometry(2.8,3.7,2.8),new THREE.MeshPhysicalMaterial({color:0xaeeeff,transparent:true,opacity:.1,roughness:.05,metalness:0,clearcoat:1,depthWrite:false}));glass.position.set(0,6.1,MZ+10.4);g.add(glass);museum.userData.glass=glass;
 // Treppe
 for(let i=0;i<3;i++)box(15-i*.6,.34,1.2,0xcfc6b0,.04,0,.4-i*.14,MZ+12.4+i*1.1,g)}
const CASE=V(0,5.6,MZ+10.4);
// ---------- Baeume, Staende, Huegel, Leuchtturm ----------
function vtree(x,z,s=1,k=0){const g=group(town,x,0,z);g.scale.setScalar(s);box(1,3.2,1,0x7a4a22,.1,0,1.6,0,g);const c=[0x2faa3a,0x3cc248,0x35b640][k%3];box(4.6,3.2,4.6,c,.8,0,4.4,0,g);box(3.6,2.6,3.6,0x4ad65a,.7,0,6.6,0,g);box(2.4,1.8,2.4,c,.5,0,8.2,0,g);return g}
function palm(x,z,s=1){const g=group(town,x,0,z);g.scale.setScalar(s);for(let i=0;i<5;i++)box(.8,1.5,.8,0x8a5a2a,.1,i*.08,.75+i*1.45,0,g);for(let i=0;i<6;i++){const a=i/6*Math.PI*2;const l=box(.9,.25,3.8,0x2fb84a,.08,Math.cos(a)*1.7,7.7,Math.sin(a)*1.7,g);l.rotation.y=-a+Math.PI/2;l.rotation.x=.4}return g}
[[-24,-6,1.2,1],[-30,-16,1.1,2],[-20,-30,1.2,0],[30,-18,1.1,0],[22,-32,1.25,1],[-36,-4,1.3,1],[38,-6,1.3,2],[-34,-26,1.2,2],[34,-30,1.2,0]].forEach(([x,z,s,k])=>vtree(x,z,s,k));
palm(-30,8,1.2);palm(32,9,1.2);
function stall(x,z,ry,flip){const g=group(town,x,0,z);g.rotation.y=ry;box(6,2.2,2.4,0xf2f2f6,.1,0,1.1,0,g);box(6.1,.3,2.5,0xd8d8e4,.05,0,2.3,0,g);for(const px of[-2.8,2.8])box(.3,5.6,.3,0x3a2630,.05,px,2.8,-1.0,g),box(.3,5.2,.3,0x3a2630,.05,px,2.6,1.0,g);
 for(let i=0;i<8;i++){const a=box(.8,.25,3.2,i%2?0xf6f6f8:0xe0302a,.04,-2.8+i*.8,5.25,0,g);a.rotation.x=.18}box(6.4,.4,.3,0x3a2630,.04,0,5.45,-1.7,g);
 for(let i=0;i<5;i++)box(.7,.9,.7,[0x8a4ad8,0x2ad0d8,0xe84a9a,0xf0f0f4,0x3a8ae8][i],.15,-2+i*1.0,2.95,.1,g);return g}
stall(-12,-5,.55);stall(15,-13,-.5);
// Huegel (Voxel-Klippen) als Kulisse
{seed=77;for(let i=0;i<26;i++){const x=-110+i*8.6+rnd()*3,h=7+rnd()*16,w=7+rnd()*5;const z=-64-rnd()*18;const g=group(town,x,0,z);box(w,h,9,0xdd7a2c,.2,0,h/2,0,g);box(w+.4,1.4,9.4,0x4fd048,.2,0,h+.5,0,g);box(w*.7,1.4,9.2,0x3fbe3c,.2,0,h+1.6,0,g)}}
{const lh=group(town,-46,0,-44);for(let i=0;i<5;i++)cyl(3.4-i*.3,3.6-i*.3,3,i%2?0xf6f6f8:0xe0302a,0,1.5+i*3,0,lh,16);cyl(3.2,3.2,.6,0xf6f6f8,0,15.3,0,lh,16);cyl(2.2,2.2,2.6,0xcfeaff,0,16.9,0,lh,14);cyl(0,3.2,2.6,0xe0302a,0,19.5,0,lh,16);ell(.9,.9,.9,0xfff6d0,0,16.9,0,lh)}
// Voxel-Wolken
{seed=12;for(let i=0;i<16;i++){const c=group(town,-120+i*16+rnd()*6,55+rnd()*28,-110-rnd()*40);for(let k=0;k<4;k++){const m=box(9-k,3.6,6,new THREE.MeshBasicMaterial({color:0xffffff,fog:false}),1,k*5-8,(k%2)*1.6,0,c);m.castShadow=false}}}
// ---------- Grube ----------
const PIT=V(1.2,0,0);const pit=group(town,PIT.x,0,PIT.z);
{const d=new THREE.Mesh(new THREE.PlaneGeometry(5.4,5.4),new THREE.MeshBasicMaterial({color:0x120a14,fog:false}));d.rotation.x=-Math.PI/2;d.position.y=.06;pit.add(d);
 const gl=new THREE.Mesh(new THREE.PlaneGeometry(5.2,5.2),new THREE.MeshBasicMaterial({color:0x40f0e8,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));gl.rotation.x=-Math.PI/2;gl.position.y=.12;pit.add(gl);pit.userData.gl=gl;
 for(const[x,z,w,dd]of[[0,-3.1,7,1.4],[0,3.1,7,1.4],[-3.1,0,1.4,5],[3.1,0,1.4,5]])box(w,.32,dd,0x5a3820,.12,x,.16,z,pit);
 seed=5;for(let i=0;i<14;i++){const a=rnd()*7,r=3.6+rnd()*1.6;box(.6+rnd()*.7,.4+rnd()*.5,.6+rnd()*.7,[0x6a3e22,0x8a5a34,0x5a3418][i%3],.1,Math.cos(a)*r,.3,Math.sin(a)*r,pit)}}
// Strahl + Ringe
const beamMat=new THREE.MeshBasicMaterial({color:0x7ffcf4,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false});
const beam=new THREE.Mesh(new THREE.CylinderGeometry(1.4,2.4,70,28,1,true),beamMat);beam.position.set(PIT.x,35,PIT.z);town.add(beam);
const beam2=new THREE.Mesh(new THREE.CylinderGeometry(.6,1.1,70,20,1,true),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));beam2.position.copy(beam.position);town.add(beam2);
const rings=[0,1,2].map(i=>{const r=new THREE.Mesh(new THREE.RingGeometry(.9,1.15,40),new THREE.MeshBasicMaterial({color:0xa8fff8,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));r.rotation.x=-Math.PI/2;r.position.set(PIT.x,.2,PIT.z);town.add(r);return r});
const caseLight=new THREE.PointLight(0xffc060,0,34,1.6);caseLight.position.set(CASE.x,CASE.y+1.2,CASE.z+3);town.add(caseLight);
const pitLight=new THREE.PointLight(0x50f0e8,0,38,1.4);pitLight.position.set(PIT.x,3,PIT.z);town.add(pitLight);
// Bank (Max schlaeft)
const BENCH=V(-3.2,0,5.6);
const benchG=group(town,BENCH.x,0,BENCH.z);
{const g=benchG;box(8,.5,2.4,0x8a5a30,.1,0,2.0,0,g);box(8,2.4,.35,0x7a4a24,.1,0,3.3,-1.1,g);for(const x of[-3.4,3.4]){box(.5,2,2.2,0x3a2630,.05,x,1,0,g)}}
// ---------- Schacht (Strata) fuer "je tiefer, desto seltener" ----------
const SX=-700;const shaft=group(town,SX,0,0);const gems=[];
{const layers=[[0,-2,0x4fd048],[-2,-26,0x8a5a34],[-26,-48,0x7d8396],[-48,-70,0x3d4560],[-70,-96,0x6a2ad0]];
 seed=21;
 for(const[y0,y1,c]of layers){const h=y0-y1,cy=(y0+y1)/2;
  box(16,h,1,c,0,0,cy,-9,shaft);box(1,h,18,tn(c,-.04),0,-8.5,cy,0,shaft);box(1,h,18,tn(c,-.04),0,8.5,cy,0,shaft);
  for(let i=0;i<Math.floor(h*1.6);i++){const w=rnd()*.9+.5;const side=rnd()*3|0;const px=side===0?(rnd()-.5)*14:(side===1?-8:8),pz=side===0?-8.5:(rnd()-.5)*16;const py=y1+rnd()*h;box(side?1.2:w,w,side?w:1.2,tn(c,(rnd()-.5)*.14),.05,px+(side===1?.45:side===2?-.45:0),py,pz+(side===0?.35:0),shaft)}}
 // Schichtgrenzen-Streifen
 for(const y of[-2,-26,-48,-70])for(const[w,d,x,z]of[[16,.5,0,-8.4],[.5,17,-8.4,0],[.5,17,8.4,0]])box(w,.7,d,0x201a2e,.05,x,y,z,shaft);
 // Edelsteine: nach unten seltener/leuchtender
 const gc=[0xff7a4a,0x40f0e8,0xb058ff,0x40f0e8,0xff58d8];
 for(let i=0;i<56;i++){const y=-30-i*1.25-rnd()*1.2;const t=Math.min(1,(-y-30)/66);const side=rnd()*3|0;const px=side===0?(rnd()-.5)*13:(side===1?-7.6:7.6),pz=side===0?-8.1:(rnd()-.5)*15;
  const col=gc[Math.min(4,(t*5)|0)];const s=.5+t*1.1+rnd()*.5;const m=new THREE.Mesh(new THREE.OctahedronGeometry(s),new THREE.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:.8+t*2.2,roughness:.25}));m.scale.y=1.6;m.position.set(px,y,pz);shaft.add(m);gems.push(m)}
 // Riesen-Kristall am Ende
 const big=group(shaft,0,-94,-3);for(let i=0;i<7;i++){const col=i%2?0xb058ff:0x40f0e8;const m=new THREE.Mesh(new THREE.OctahedronGeometry(1.4+i%3*.6),new THREE.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:3,roughness:.2}));m.scale.y=2.2;m.position.set((i-3)*1.6,(i%3)*.5,(i%2)*1.6);m.rotation.z=(i-3)*.12;big.add(m)}
 shaft.userData.big=big;
 box(16,1,18,0x1a1226,0,0,-97,0,shaft);
 const sl=new THREE.PointLight(0xffffff,0,60,1.2);town.add(sl);shaft.userData.light=sl}

// ---------- Villa der Reichen ----------
const MAN=group(town,-19,0,-15);MAN.rotation.y=.5;
{const g=MAN;box(15,8,10,0xf2f0fa,.4,0,4,0,g);box(16.4,.9,11.4,0x5a2ac0,.3,0,8.4,0,g);box(12,4,8,0xf8f6ff,.4,0,10.8,0,g);box(13.2,.8,9.2,0x5a2ac0,.3,0,13,0,g);
 for(const x of[-5,-1.6,1.6,5]){box(1.8,2.6,.3,0x7ff8f0,.1,x,5.2,5.1,g);box(1.8,2.2,.3,0x7ff8f0,.1,x,10.6,4.1,g)}
 box(2.6,4,.4,0x3a2a6a,.1,0,2,5.1,g);box(7,.5,3,0xd8d6e8,.1,0,.25,6.4,g);
 for(const x of[-4,4]){cyl(.45,.45,7.6,0xffffff,x,3.8,5.6,g,14);ell(.6,.6,.6,0xffc81c,x,7.8,5.6,g)}
 for(let i=0;i<6;i++){box(.4,3,.4,0xd0d4e4,.05,-9+i*3.6,1.5,12,g)}box(18,.3,.3,0xd0d4e4,.05,0,3,12,g);
 const gh=ell(1.3,1.3,1.3,0x7ff8f0,0,16,0,g);}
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
// ---------- camera & overlays ----------
const cam=new THREE.PerspectiveCamera(48,1080/1920,.1,900);
const composer=new EffectComposer(renderer,new THREE.WebGLRenderTarget(1080,1920,{type:THREE.HalfFloatType,samples:4}));composer.setSize(1080,1920);composer.addPass(new RenderPass(town,cam));const bloom=new UnrealBloomPass(new THREE.Vector2(1080,1920),.24,.55,.9);composer.addPass(bloom);composer.addPass(new OutputPass());
function look(p,t,fov=48){cam.position.copy(p);cam.fov=fov;cam.updateProjectionMatrix();cam.lookAt(t)}
const $=id=>document.getElementById(id);
function hud(label,val,frac,col){$('hud').style.display='block';$('hl').textContent=label;$('hv').textContent=val;$('hv').style.color=col;$('fill').style.width=(cl(frac)*100)+'%';$('fill').style.background=col}
function proj(v){const p=v.clone().project(cam);return[(p.x*.5+.5)*1080,(-p.y*.5+.5)*1920]}
const Qd=[];function bubble(...a){Qd.push(()=>bubble_(...a))}function tag(...a){Qd.push(()=>tag_(...a))}
function bubble_(text,wp,u,rot=-4,dy=0){const b=$('bub');b.style.display='block';b.innerHTML=text;let[x,y]=proj(wp);x=cl(x,330,750);y=cl(y+dy,360,1040);
 const s=u<.18?.4+u/.18*.8:1.2-cl((u-.18)/.1)*.2;b.style.left=x+'px';b.style.top=y+'px';b.style.transform=`translate(-50%,-50%) rotate(${rot}deg) scale(${s})`}
function tag_(i,text,wp,col='#ffffff'){const e=$('tg'+i);e.style.display='block';e.textContent=text;e.style.color=col;const[x,y]=proj(wp);e.style.left=cl(x,120,960)+'px';e.style.top=cl(y,440,1500)+'px'}
const lx=$('lines').getContext('2d');
function speedLines(a,t,col='255,255,255'){if(a<=0)return;lx.strokeStyle=`rgba(${col},${a})`;seed=(Math.floor(t*30)%97)*131+11;for(let i=0;i<46;i++){const x=rnd()<.5?rnd()*300:780+rnd()*300,y=rnd()*1920,h=120+rnd()*360;lx.lineWidth=3+rnd()*6;lx.beginPath();lx.moveTo(x,y);lx.lineTo(x,y+h);lx.stroke()}}
function flash(c,a){$('flash').style.background=c;$('flash').style.opacity=cl(a)}
// ---------- captions ----------
const RED0=/^(must|nothing|kicks|dirt|rock|mayor|panics|glow|golden|trident|freezes|museum|coins|every|second|sleeps|rarer|deeper|relic|day)$/i;
const words=[];for(const l of T.lines)for(const w of l.words)words.push({s:w.w.replace(/[.,:!?]+$/,'').replace(/\.\.\.$/,''),a:w.s,b:w.e});
const chunks=[];for(const l of T.lines){let cur=[];const flush=()=>{if(cur.length){chunks.push({ws:cur,a:cur[0].a,b:cur[cur.length-1].b});cur=[]}};
 for(const w of l.words){cur.push({raw:w.w,s:w.w.replace(/[.,:!?]+$/,'').replace(/\.\.\.$/,''),a:w.s,b:w.e});if(/[.,!?]$/.test(w.w)||cur.length>=3||cur.map(c=>c.s).join(' ').length>=15)flush()}flush()}
function caption(t){const el=$('cap');let c=null;for(let i=0;i<chunks.length;i++){const q=chunks[i],n=chunks[i+1];if(t>=q.a-.03&&t<Math.min(n?n.a-.03:99,q.b+.35))c=q}
 if(!c){el.innerHTML='';return}let cur=-1;c.ws.forEach((w,i)=>{if(t>=w.a-.02)cur=i});
 const len=c.ws.map(w=>w.s).join(' ').length;el.style.fontSize=(len>13?100:116)+'px';
 el.innerHTML=c.ws.map((w,i)=>{const on=i===cur;const u=t-w.a;const sc=on?(u<.09?1+u/.09*.16:1.16-cl((u-.09)/.07)*.06):1;return`<span style="display:inline-block;margin:0 .1em;color:${on?'#ff2a6a':'#ffffff'};transform:scale(${sc})">${w.s.toUpperCase()}</span>`}).join('')}
function tint(c,a){$('tint').style.background=c;$('tint').style.opacity=cl(a)}
function rain(a,t){lx.strokeStyle=`rgba(190,220,255,${a})`;lx.lineWidth=3;seed=(Math.floor(t*30)%97)*77+5;for(let i=0;i<150;i++){const x=rnd()*1200-60,y=rnd()*1920,h=60+rnd()*70;lx.beginPath();lx.moveTo(x,y);lx.lineTo(x-h*.25,y+h);lx.stroke()}}
// ---------- timeline ----------
const B=T.beats;
const SBM={b:'r1',c:'r2',d:'r3',e:'r4',f:'r5',h:'r6'};
const S0=id=>L[SBM[id]||id].start,E0=id=>L[id].end;
const shots=[];{let last=-9;for(const c of chunks){if(c.a-last>=1.0){shots.push(c.a);last=c.a}}}
const YAW=[0,.55,-.5,.35,-.6,.7,-.35,.5,-.65,.3];const TINTS=['#ffb060','#60b0ff','#ff60b0','#60ffc0','#ffd040'];
const W=(id,i)=>L[id].words[i].s, WE=(id,i)=>L[id].words[i].e;
const seg=(t,a,b)=>cl((t-a)/(b-a));
const P0=(c,dx,dy,dz)=>c.g.position.clone().add(V(dx,dy,dz));
const faceTo=(x,z,tx=PIT.x,tz=PIT.z)=>Math.atan2(tx-x,tz-z);
const hemiL=town.children.find(o=>o.isHemisphereLight);
const MAXP=V(-1.9,0,-1.4),MAXR=1.15;
const strikeE=[];for(let s=S0('e')+.3;s<B.hit-.1;s+=.55)strikeE.push(+s.toFixed(3));strikeE.push(B.hit);
for(const s of B.strikeHook)burst(s,PIT.x,.5,PIT.z,10,6.5,1.0);
for(const s of B.strikeD)burst(s,PIT.x,.2,PIT.z,7,6,1.0);
for(const s of B.strikeC)burst(s,PIT.x,.5,PIT.z,10,7,1.0);
for(const s of strikeE)burst(s,PIT.x,.2,PIT.z,8,6,1.0);
for(let i=0;i<B.coinTicks.length;i++)coinBurst(B.coinTicks[i],i%2?3:5);
const RP=[[-9,2],[-11.8,.2],[-6.2,.3]],PP=[[5.2,2.4],[8.4,.8],[2.8,.8]];
coinBurst(W('a',14)+S0('a')*0,6,RP[0][0],3,RP[0][1]);coinBurst(W('a',16),8,RP[0][0],3,RP[0][1]);
function liftAt(t,S){let prev=-9,next=99;for(const s of S){if(s<=t)prev=s;else{next=s;break}}
 if(next===99){return .3*sm(seg(t,prev+.15,prev+.6))}
 const dn=next-.26;if(prev===-9)return t<dn?1:1-Math.pow(seg(t,dn,next),2);
 if(t<dn)return sm(seg(t,prev+.1,Math.max(dn-.02,prev+.12)));return 1-Math.pow(seg(t,dn,next),2)}
function applyDig(c,lift){const sh=tools.get(c);sh.visible=true;sh.position.set(0,mix(3.4,4.7,lift),mix(1.7,1.0,lift));sh.rotation.set(mix(-.45,-1.0,lift),0,0);c.pose(-1.18-.2*lift,-1.25-.2*lift,0,0,.05);c.body.rotation.x=.12-.2*lift}
function showTool(c){const sh=tools.get(c);sh.visible=true;sh.position.set(1.75,6.1,.55);sh.rotation.set(0,0,0);c.pose(0,-1.5,0,0,.1);c.body.rotation.x=0}
const punch=(t,S,amp,dec=9)=>{let k=0;for(const s of S){const u=t-s;if(u>=0&&u<.7)k+=amp*Math.exp(-u*dec)}return k};
const fl=(i,x,y,z,s,t)=>{const m=flt[i];m.visible=true;m.position.set(x,y,z);m.scale.setScalar(s);m.rotation.set(t*2,t*3,0)};
let kk=1.3;
window.renderFrame=function(t){
 windG.userData.hub.rotation.z=t*.9;balloon.position.set(-62+t*.5,30+Math.sin(t*.6)*1.2,-78);
 const CARD=B.card;
 for(const i of['hud','bub','tg0','tg1','hook','endA','endB','endC','shade'])$(i).style.display='none';lx.clearRect(0,0,1080,1920);flash('#fff',0);tint('#000',0);kk=1.3;
 let shake=0,cp=V(0,6,20),target=V(0,4,0),fov=48,pf=0;
 for(const c of ALL){c.rest();c.g.rotation.set(0,0,0);c.g.rotation.order='XYZ';c.g.visible=false;c.body.position.y=0;c.body.rotation.x=0;c.g.scale.setScalar(c.g.userData.sc||1);c.body.scale.setScalar(1);tools.get(c).visible=false}
 [...RARE,...JUNK].forEach(o=>o.visible=false);benchG.visible=false;iceBox.visible=false;trident.visible=false;tGlow.visible=false;rock.visible=false;
 hemiL.intensity=1.05;town.userData.sun.intensity=3.2;shaft.userData.light.intensity=0;
 pit.userData.gl.material.opacity=0;beamMat.opacity=0;beam2.material.opacity=0;rings.forEach(r=>r.material.opacity=0);pitLight.intensity=0;caseLight.intensity=0;
 const place=(c,x,z,ry,f='smile')=>{c.g.visible=true;c.g.position.set(x,0,z);c.g.rotation.y=ry;c.set(f)};
 const cheer=(v,ph=0,k=1)=>{v.set('smile');v.pose(-2.6,-2.6,Math.sin(t*14+ph)*.2,-Math.sin(t*14+ph)*.2,.5);v.body.position.y=k*Math.abs(Math.sin(t*9+ph))*1.3};
 const wave=(v,ph=0)=>{v.set('smile');v.pose(0,-2.5+Math.sin(t*12+ph)*.5,0,0,.1);v.body.position.y=Math.abs(Math.sin(t*5+ph))*.15};
 const nightFx=(a)=>{tint('#0a1840',a*.42);hemiL.intensity=1.05-.5*a;town.userData.sun.intensity=3.2-2.4*a};
 const inCard=t>=CARD;
 const vilPos=[[-8,-7],[-3.5,-9.5],[5.5,-9],[10,-5.5],[12.5,2.5],[3.8,-3.2]];
 const fam=(x,z)=>faceTo(x,z,x*.4,z+10);
 // ============ HOOK ============
 if(t<S0('a')){
  const tA=W('hook',6),tB=W('hook',12);
  if(t<tA){
   VIL.forEach((v,i)=>{const[x,z]=vilPos[i];place(v,x,z,faceTo(x,z),'worry');applyDig(v,liftAt(t,B.strikeHook.map(s=>s+i*.12-.3)))});
   place(max,MAXP.x,MAXP.z,MAXR,t<.3?'yell':'smile');applyDig(max,liftAt(t,B.strikeHook));
   const k=sm(seg(t,0,tA));cp=V(mix(3.6,-1.5,k),mix(3.4,7.5,k),mix(13.5,21,k));target=V(mix(-.7,0,k),mix(3,5.2,k),mix(-.5,-8,k));fov=mix(42,50,k);
   pf=punch(t,B.strikeHook,7,10);shake=punch(t,B.strikeHook,.16,12);
   if(t<.35)flash('#ffffff',.5-t*1.4);
   if(t<2.7){$('hook').style.display='block';$('hook').style.transform=`rotate(-3deg) scale(${t<.14?1.15-t:1.01})`}
  }else if(t<tB){
   RICH.forEach((c,i)=>{const[x,z]=RP[i];place(c,x,z,.35,'smile');const q=seg(t,tA,tA+.7);applyDig(c,liftAt(t,[tA+.5+i*.1,tA+1.2+i*.1,tA+2.0]));if(t>tA+1.9){c.pose(-2.7,-2.7,0,0,.4);c.body.position.y=Math.abs(Math.sin(t*8+i))*.4}});
   const u=t-(tA+1.6);if(u>0){for(let i=0;i<3;i++){show(RARE[i],RP[i][0]+.2,mix(5.4,7.4+i*.25,sm(seg(u,0,.7)))+Math.sin(t*4+i)*.2,RP[i][1]+1,1.2,t)}}
   const k=seg(t,tA,tB);cp=V(mix(-4.5,-6.5,k),5.2,mix(13.5,12.5,k));target=V(-9,4.6,1.2);fov=42;kk=1.7;
   if(t>=W('hook',10))tag(0,'LEGENDARY',V(RP[0][0],12.2,RP[0][1]),'#2ad0d8');
  }else{
   POOR.forEach((c,i)=>{const[x,z]=PP[i];place(c,x,z,-.3,'worry');c.pose(-.5,-.5,0,0,.1);c.body.position.y=0});
   const k=seg(t,tB,S0('a'));cp=V(mix(10,8,k),mix(4.2,3.6,k),mix(13,11,k));target=V(5.4,4.0,1.2);fov=mix(42,38,k);kk=1.65;
   const u=t-(tB+.4);if(u>0){const r=sm(seg(u,0,.6));show(JUNK[0],PP[0][0]-.4,mix(2.4,6.3,r),PP[0][1]+1.4,1,t*.3);show(JUNK[1],PP[1][0]-.3,mix(2.4,6.0,r),PP[1][1]+1.2,1,t*.2);show(JUNK[2],PP[2][0]+.2,mix(2.4,5.6,r),PP[2][1]+1.2,1,t*.25);show(JUNK[3],PP[0][0]+2.2,.7,PP[0][1]+3,1,.5)}
   if(t>=W('hook',16))tag(0,'GARBAGE',V(PP[0][0],9.4,PP[0][1]),'#ff2a6a');
   tint('#202040',.12*k);
  }
 }
 // ============ a: die Reichen ============
 else if(t<S0('b')){
  const a0=S0('a'),tG=W('a',4),tD=W('a',6),tM=W('a',8),tE=W('a',11);
  RICH.forEach((c,i)=>{const[x,z]=RP[i];place(c,x,z,.35,'smile');showTool(c);c.body.position.y=Math.abs(Math.sin(t*3+i))*.12});
  dr.userData.bit.rotation.y=t*30;
  if(t<tG){const k=seg(t,a0,tG);cp=V(mix(-6.5,-8,k),mix(2.6,3.2,k),mix(12,13.5,k));target=V(-9,mix(3.4,3.6,k),1.2);fov=46;kk=1.6}
  else if(t<tD){cp=P0(rd,2.2,3.6,6.5);target=P0(rd,.2,3.4,0);fov=36;kk=1;if(t<tG+.12)flash('#fff6d0',.4)}
  else if(t<tM){cp=P0(rm,-2.4,3.6,6.2);target=P0(rm,.2,3.6,0);fov=36;kk=1;if(t>=W('a',7)&&t<W('a',7)+.12)flash('#c8fffb',.45)}
  else if(t<tE){const k=sm(seg(t,tM,tE-.2));cp=V(mix(-9,-6,k),mix(3.6,7,k),mix(10,18,k));target=V(mix(-9,-19,k),mix(4,7,k),mix(1,-15,k));fov=mix(46,56,k);kk=1}
  else{const k=seg(t,tE,S0('b'));cp=V(mix(-5.5,-7,k),mix(4.4,5,k),mix(10,9,k));target=V(-9,4.8,1.2);fov=40;kk=1.6;
   show(RARE[0],RP[0][0]+.2,7.6+Math.sin(t*4)*.2,RP[0][1]+1,1.3,t);
   if(t>=W('a',14)&&t<W('a',14)+.8||t>=W('a',16)&&t<W('a',16)+.9)tag(0,'$ $ $',V(RP[0][0]-2.2,8.8,RP[0][1]),'#3ce86a')}
 }
 // ============ b: Max' Familie ============
 else if(t<S0('c')){
  const b0=S0('b'),tS=W('b',3),tM=W('b',6),tD=W('b',7),tE=W('b',8),tX=W('b',10);
  const px=[[-4.6,3],[-1.4,3],[1.8,3],[5,3]];
  const row=[max,pm,pd,pe];
  if(t<tS||t>=tX){px.forEach(([x,z],i)=>{place(row[i],x,z,0,'smile');wave(row[i],i*1.3)})}
  if(t<tS){const k=seg(t,b0,tS);cp=V(mix(3,.6,k),mix(4.4,4.6,k),mix(17,16,k));target=V(.4,3.0,3);fov=44;kk=1.45;if(t>=b0+1.9)tag(0,'MAX\'S FAMILY',V(.4,10.8,3),'#2ad0d8');if(t<b0+1.9){const q=seg(t,b0,b0+1.9);cp=V(mix(5,13,q),mix(5.6,4.2,q),mix(13,9,q));target=V(mix(19,27,q),3.2,mix(-5,-10,q));fov=48;kk=1}}
  else if(t<tM){place(max,px[0][0],px[0][1],0,'worry');showTool(max);cp=P0(max,1.2,4.8,7.4);target=P0(max,0,3.8,1.6);fov=36;kk=1;shake=.01}
  else if(t<tX){const who=t<tD?pm:t<tE?pd:t<tX-.7?pe:max;const nm=t<tD?'MOM':t<tE?'DAD':t<tX-.7?'EMMA':'MAX';
   place(who,0,3,0,'smile');wave(who,0);cp=V(0,4.6,12);target=V(0,3.6,3);fov=40;
   $('tg0').style.display='block';tag(0,nm,V(0,(who===pe?7.6:9.0),3),nm==='MAX'?'#2ad0d8':'#ff2a6a');
   if(who===max){max.set('smile');cp=V(0,4.8,10.5);}
   shake=punch(t,[tM,tD,tE,tX-.7,tX],.05,10)}
  else{const k=seg(t,tX,S0('c'));cp=V(mix(.6,-.5,k),4.6,mix(16,14,k));target=V(.4,3.4,3);fov=44}
 }
 // ============ c: sie lachen ============
 else if(t<S0('d')){
  const c0=S0('c'),tB=W('c',5),tN=W('c',8);
  if(t<tB){
   RICH.forEach((c,i)=>{const[x,z]=RP[i];place(c,x,z,faceTo(x,z,5,1),'smile');const ph=Math.sin(t*18+i)*.5;c.pose(-1.6+ph,-.3,0,0,.2);c.body.position.y=Math.abs(Math.sin(t*14+i))*.5;c.body.rotation.x=-.25+Math.sin(t*14+i)*.15});
   const k=seg(t,c0,tB);cp=V(mix(-3.5,-5.5,k),5,mix(12.5,11,k));target=V(-9,3.9,1.2);fov=42;kk=1.7;
   bubble('HA HA HA!',V(RP[0][0]+1,9.2,RP[0][1]),t-c0,-6,-10);shake=.05;
  }else if(t<tN){
   place(max,PIT.x-2.4,0,0,'worry');max.pose(.2,.2,0,0,.1);max.body.rotation.x=.12;
   place(pd,PIT.x+2.2,1,-.3,'worry');place(pm,PIT.x+4.6,1.2,-.3,'worry');
   const k=seg(t,tB,tN);cp=V(mix(-1.2,-.4,k),mix(4.4,4.8,k),mix(11.5,9.5,k));target=P0(max,0,mix(4.3,4.8,k),0);fov=mix(40,34,k);
   RICH.forEach((c,i)=>{if(i>0)return});
  }else{
   place(max,PIT.x-.6,0,faceTo(PIT.x-.6,0,PIT.x,-.2),'angry');applyDig(max,liftAt(t,B.strikeC));
   const k=seg(t,tN,S0('d'));cp=V(mix(2.4,.4,k),mix(3.8,4.6,k),mix(10,8,k));target=P0(max,.4,mix(3.6,4.6,k),0);fov=mix(46,34,k);
   pf=punch(t,B.strikeC,5,10);shake=punch(t,B.strikeC,.12,12)+.03;speedLines(.25,t);
  }
 }
 // ============ d: Zeitraffer ============
 else if(t<S0('e')){
  const d0=S0('d'),de=E0('d');const q=seg(t,d0,de+.6);const sink=sm(seg(t,d0+.5,de))*3.4;
  place(max,PIT.x,0,0,'smile');max.g.position.y=-sink;applyDig(max,liftAt(t,B.strikeD));
  max.set(t<W('d',4)?'smile':t<W('d',5)?'worry':'angry');
  const tSr=W('d',0),tSs=W('d',2),tBl=W('d',4),tRn=W('d',5),tDg=W('d',7);
  // Tageszeit
  if(t<W('d',1)){const k=seg(t,tSr,W('d',1));tint('#ff9a40',.34*(1-k*.5));hemiL.intensity=.8+.25*k;town.userData.sun.intensity=1.4+1.8*k}
  else if(t<tSs){tint('#ff9a40',0)}
  else if(t<W('d',3)){const k=seg(t,tSs,W('d',3));tint(k<.5?'#ff5a3a':'#6a2a8a',.38);hemiL.intensity=.8;town.userData.sun.intensity=1.4}
  else if(t<tRn){nightFx(sm(seg(t,W('d',3),tBl)))}
  else if(t<tDg){nightFx(1);tint('#2a4a7a',.42);rain(.55,t);if(t>tRn+.15&&t<tRn+.28)flash('#ffffff',.5)}
  else{const k=seg(t,tDg,de);nightFx(1-k*.4);tint('#ff9a40',.18*k);rain(.55*(1-k),t)}
  if(t>=tBl&&t<tRn)tag(0,'BLISTERS',V(PIT.x+2.2,6.2-sink,0),'#ff2a6a');
  {const k=seg(t,d0,de);cp=V(PIT.x+mix(3.4,-.6,k),mix(5.2,5.8,k),mix(15,13,k));target=V(PIT.x,mix(3.6,2.8,k)-sink*.55,0);fov=mix(40,44,k)}
  if(t>=W('d',7)&&t<W('d',11)){shake+=.04}
  pf=punch(t,B.strikeD,4,10);shake+=punch(t,B.strikeD,.08,12);
 }
 // ============ e: Fund ============
 else if(t<S0('f')){
  const e0=S0('e'),gS=B.glowStart,gl=B.glow,rs=B.rise;
  nightFx(1);
  const lift=sm(seg(t,gl,rs-.2))*3.4;
  place(max,PIT.x,0,0,t<B.hit?'angry':'shock');max.g.position.y=-3.4+lift;
  if(t<B.hit)applyDig(max,liftAt(t,strikeE));else{applyDig(max,.8);max.pose(-1.3+Math.sin(t*30)*.1,-1.3,0,0,.3)}
  const g1=sm(seg(t,gS,gl));const g2=t>=gl?1:0;
  pit.userData.gl.material.opacity=.4*g1+.12*g2;pitLight.intensity=250*g1+500*g2;
  for(let i=0;i<3;i++){const ph=((t-gS)*1.1+i/3)%1;const on=t>=gS&&t<rs+.6;rings[i].material.opacity=on?.6*(1-ph)*(g1*.8+.2):0;rings[i].scale.setScalar(.8+ph*5.5)}
  if(t>=gS-.3){for(let i=0;i<FN;i++){const h1=hash(i,1),h2=hash(i,2),h3=hash(i,3);const a=h1*6.28,r=.6+h2*3.2;const u=t-(gS-.3);const y=.6+u*(.5+h3*.9)*(1+g2);flt[i].visible=y<22;flt[i].position.set(PIT.x+Math.cos(a)*r*(1+u*.06),y,PIT.z+Math.sin(a)*r);flt[i].rotation.set(u*h1*3,u*h2*3,u*h3);flt[i].scale.setScalar(.7+h3*.9)}}
  if(t>=gl){beamMat.opacity=(.2+.04*Math.sin(t*30))*sm(seg(t,gl,gl+.18));beam2.material.opacity=.09*sm(seg(t,gl,gl+.18))}
  if(t>=rs){const u=t-rs;trident.visible=true;tGlow.visible=true;const y=1+8.4*sm(seg(t,rs,rs+.85));trident.position.set(PIT.x,y,PIT.z);trident.rotation.set(0,u*7,0);trident.scale.setScalar(1.25);tGlow.position.copy(trident.position);tGlow.position.y+=.6;tGlow.material.opacity=.14+.06*Math.sin(u*18);tGlow.scale.setScalar(1+.12*Math.sin(u*18));trident.userData.mat.emissiveIntensity=1.6+.9*Math.sin(u*18)}
  if(t<B.hit){const k=seg(t,e0,B.hit);cp=V(PIT.x+mix(-.6,.4,k),mix(5.6,4.4,k),mix(15,11.5,k));target=V(PIT.x,mix(3.2,2.4,k),0);fov=mix(42,36,k)}
  else if(t<gS){const k=seg(t,B.hit,gS);cp=V(PIT.x+.4,4.2,mix(11,10.4,k));target=V(PIT.x,2.4,0);fov=36;shake=.09*Math.exp(-(t-B.hit)*4)+.02;if(t<B.hit+.12)flash('#ffffff',.5)}
  else if(t<gl){const q=sm(seg(t,gS,gl));cp=V(mix(1.6,5.8,q),mix(4.2,1.6,q),mix(10.4,10.5,q));target=V(1.2,mix(2.4,4,q),0);fov=mix(40,52,q);shake=.03+.05*q}
  else if(t<rs){const q=seg(t,gl,rs);cp=V(mix(5.8,6.8,q),1.4,mix(10.5,12,q));target=V(1.2,mix(5,10,q),0);fov=mix(54,60,q);shake=.12*Math.exp(-(t-gl)*2)+.04}
  else{const q=sm(seg(t,rs,S0('f')));cp=V(mix(6.5,4.8,q),mix(2.5,6.5,q),mix(14,12,q));target=V(1.2,mix(6,9.6,q),0);fov=mix(52,44,q);shake=.09*Math.exp(-(t-rs)*3)+.02}
  if(t>=gl&&t<gl+.3)flash('#d8fffb',.55-(t-gl)*1.8);
  if(t>=rs&&t<rs+.35)flash('#fff0b8',.7-(t-rs)*2);
  if(t>=gl&&t<rs)speedLines(.45,t,'190,255,250');
  if(t>=rs)speedLines(.3,t,'255,235,170');
  if(t>=rs+.1)tag(0,'GOLDEN TRIDENT',V(PIT.x,trident.position.y+3.6,PIT.z),'#ffe040');
  pf=punch(t,strikeE,5,10);shake+=punch(t,strikeE,.1,12);
 }
 // ============ f: Reiche schockiert, Trident fliegt ins Museum ============
 else if(t<S0('g')){
  const fa=B.flyA,fb=B.flyB;nightFx(1-sm(seg(t,S0('f'),fa)));
  const tp=V(PIT.x,9.4,PIT.z);let ts=1.25;
  if(t>=fa){const p=sm(seg(t,fa,fb));tp.lerpVectors(V(PIT.x,9.4,PIT.z),V(CASE.x,CASE.y,CASE.z),p);tp.y+=Math.sin(p*Math.PI)*4.5;ts=mix(1.25,.55,p)}else tp.y+=Math.sin(t*2.5)*.35;
  trident.visible=true;tGlow.visible=true;trident.position.copy(tp);trident.scale.setScalar(ts);trident.rotation.set(0,t*(t>=fb?1.6:7),t>=fa&&t<fb?.5*Math.sin(seg(t,fa,fb)*Math.PI):0);
  tGlow.position.copy(tp);tGlow.position.y+=.35*ts;tGlow.scale.setScalar(ts*(.9+.12*Math.sin(t*18)));tGlow.material.opacity=.14+.06*Math.sin(t*18);trident.userData.mat.emissiveIntensity=1.6+.9*Math.sin(t*18);
  if(t>=fb)caseLight.intensity=90+40*Math.sin(t*10);
  beamMat.opacity=(t<fa?.3:0)*(1-sm(seg(t,fa-.4,fa)));
  if(t<fa){pit.userData.gl.material.opacity=.4*(1-sm(seg(t,fa,fa+.6)))}
  if(t<fb){
   const RR=[[-3.4,4.6],[-6.2,2.8],[-1.2,3.4]];
   RICH.forEach((c,i)=>{const[x,z]=RR[i];place(c,x,z,.35,'shock');c.pose(-2.2,-2.2,Math.sin(t*30)*.1,0,.3);c.body.position.y=0;c.body.rotation.x=-.12});
   place(max,PIT.x+2.4,0,faceTo(PIT.x+2.4,0,PIT.x,0),'smile');max.pose(-1,-1,0,0,.1);
   POOR.forEach((c,i)=>{const[x,z]=[[3.8,3.6],[6.2,2.4],[8.4,3.6]][i];place(c,x,z,faceTo(x,z,PIT.x,0),'shock');c.pose(-2.2,-2.2,0,0,.3)});
   if(t<fa){const k=seg(t,S0('f'),fa);cp=V(mix(-3,-1,k),mix(3.4,3.8,k),mix(16,15,k));target=V(mix(-2,0,k),mix(6.2,6.6,k),0);fov=mix(50,46,k);kk=1.1}
   else{const p=sm(seg(t,fa,fb));cp=tp.clone().add(V(mix(4.5,2.2,p),mix(-.8,2.0,p),13));target=tp.clone().add(V(0,.8,0));fov=mix(50,44,p);shake=.04;speedLines(.4*(1-p),t,'255,235,170')}
  }else{
   const q=seg(t,fb,S0('g'));cp=V(mix(5.5,-5.5,q),mix(8.2,7.2,q),9.5);target=V(0,5.6,MZ+10.4);fov=44;kk=1;
   place(rd,-9,-6,faceTo(-9,-6,0,MZ+10.4),'shock');place(rm,-11,-8,faceTo(-11,-8,0,MZ+10.4),'shock');place(rk,-7,-9,faceTo(-7,-9,0,MZ+10.4),'shock');
   [rd,rm,rk].forEach(c=>c.pose(-2.2,-2.2,0,0,.3));
   const fr=((t-B.coinTicks[0])%1+1)%1;hud('COINS EVERY SECOND','',t<B.coinTicks[0]?0:fr,'#2ad0d8');
   shake=punch(t,B.coinTicks.filter((_,i)=>i%2==0),.06,10);
  }
  if(t>=fb&&t<fb+.4)flash('#fff3c8',.6-(t-fb)*1.5);
 }
 // ============ g: Familie jubelt ============
 else if(t<S0('h')){
  caseLight.intensity=80+30*Math.sin(t*10);const g0=S0('g');
  trident.visible=true;tGlow.visible=true;trident.position.set(CASE.x,CASE.y+Math.sin(t*2)*.12,CASE.z);trident.scale.setScalar(.62);trident.rotation.set(0,t*1.6,0);tGlow.position.copy(trident.position);tGlow.scale.setScalar(.6);tGlow.material.opacity=.14+.06*Math.sin(t*10);trident.userData.mat.emissiveIntensity=1.6+.9*Math.sin(t*10);
  const fp=[[-4.6,-5.6],[-1.6,-7],[1.8,-7],[4.8,-5.6]],fm=[max,pm,pd,pe];
  fp.forEach(([x,z],i)=>{place(fm[i],x,z,faceTo(x,z,x*.3,z+10),'smile');cheer(fm[i],i*1.9,1)});
  [rd,rm,rk].forEach((c,i)=>{place(c,[-10,-12,-8][i],[-10,-12,-13][i],faceTo(-10,-10,0,MZ+10.4),'worry');c.pose(-.3,-.3,0,0,.15)});
  const q=seg(t,g0,E0('g'));cp=V(mix(-2,1.5,q),mix(6.4,5.6,q),mix(8,4.5,q));target=V(mix(-1,0,q),mix(5.2,5.8,q),-8);fov=mix(46,40,q);
  const fr=((t-B.coinTicks[0])%1+1)%1;hud('COINS EVERY SECOND','',fr,'#2ad0d8');
  shake=punch(t,B.coinTicks.filter((_,i)=>i%2==0),.05,10);
 }
 // ============ h: noch mehr darunter -> Dive -> Gem ============
 else if(!inCard){
  const h0=S0('h'),dv=B.dive,tcut=dv+.55,gem=B.gem;
  trident.visible=true;tGlow.visible=true;trident.position.set(CASE.x,CASE.y+Math.sin(t*2)*.12,CASE.z);trident.scale.setScalar(.62);trident.rotation.set(0,t*1.6,0);tGlow.position.copy(trident.position);tGlow.scale.setScalar(.6);tGlow.material.opacity=.14+.06*Math.sin(t*10);trident.userData.mat.emissiveIntensity=1.6+.9*Math.sin(t*10);caseLight.intensity=80+30*Math.sin(t*10);
  if(t<tcut){
   tint('#2a1a5a',.18);
   place(max,PIT.x-2.6,0,faceTo(PIT.x-2.6,0,PIT.x,0),t<W('h',4)?'smile':'worry');max.pose(-.5,-.5,0,0,.1);max.body.rotation.x=.1;
   if(t>=h0+W('h',4)*0)max.body.rotation.x=.1+.1*Math.sin(t*3);
   const hint=sm(seg(t,h0+2,dv));pit.userData.gl.material.opacity=.1+.35*hint*(.7+.3*Math.sin(t*9));pitLight.intensity=500*hint;beam2.material.opacity=.14*hint;beamMat.opacity=.1*hint;
   shake=.015+.05*hint*Math.abs(Math.sin(t*20));
   if(t<dv){const q=seg(t,h0,dv);cp=V(mix(PIT.x-1,PIT.x-.2,q),mix(5.4,4.8,q),mix(10,7.4,q));target=V(mix(PIT.x-2.6,PIT.x-.8,q),mix(4.6,1.0,q),0);fov=mix(40,36,q)}
   else{const q=sm(seg(t,dv,dv+.4)),q2=sm(seg(t,dv+.2,tcut));cp=V(mix(-.6,1.2,q),mix(3.8,16,q)*(1-q2)+q2*2.2,mix(8.2,5.5,q)*(1-q2)+q2*1.2);target=V(mix(PIT.x-.8,PIT.x,q),mix(1,0,q),0);fov=mix(36,62,q);shake=.06;speedLines(.5,t,'190,255,250')}
   flash('#000',sm(seg(t,tcut-.2,tcut)));kk=t<dv?1.6:1
  }else{
   kk=1;const p0=tcut,p1=gem;const q=seg(t,p0,p1);const ez=q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2;const eq=ez*.55+q*.45;
   const y=mix(-1.5,-90.5,eq);cp=V(SX+Math.sin(t*3)*.4,y,6.4);target=V(SX+Math.sin(t*2.2)*.5,y-.8,-9);fov=mix(74,60,sm(seg(t,gem-.45,gem)));
   hemiL.intensity=.95;town.userData.sun.intensity=0;const sl=shaft.userData.light;sl.position.set(SX,y+1,3.5);sl.intensity=28;
   shake=.05+.03*q;speedLines(.3*(1-sm(seg(t,gem-.4,gem))),t,'255,255,255');
   if(t>=gem){const u=t-gem;cp=V(SX+Math.sin(u*1.4)*2.4,-88.5,mix(9.2,5.8,sm(seg(t,gem,CARD))));target=V(SX,-92.6,-3);fov=50;shake=.14*Math.exp(-u*4)+.03}
   flash(t<gem?'#000':'#e8ddff',t<gem?(1-sm(seg(t,tcut,tcut+.18))):.95*Math.exp(-(t-gem)*5));
   if(t>=W('h',10)&&t<gem+.1)tag(0,'RARER',V(SX+Math.sin(t*2.2)*.5,y+2.8,-6),'#ff2a6a');
  }
 }
 // ============ Endkarte ============
 else{
  const u=t-CARD;kk=1;
  trident.visible=true;tGlow.visible=true;trident.position.set(CASE.x,CASE.y+Math.sin(t*2)*.12,CASE.z);trident.scale.setScalar(.62);trident.rotation.set(0,t*1.6,0);tGlow.position.copy(trident.position);tGlow.scale.setScalar(.6);tGlow.material.opacity=.14+.06*Math.sin(t*10);trident.userData.mat.emissiveIntensity=1.6+.9*Math.sin(t*10);caseLight.intensity=80+30*Math.sin(t*10);
  [max,pm,pd,pe].forEach((c,i)=>{const xs=[-5.6,5.6,9,-9][i],zs=[-6.4,-6.8,-4.6,-4.6][i];place(c,xs,zs,faceTo(xs,zs,0,MZ+10.4),'smile');cheer(c,i*1.7,.6)});
  const k=sm(seg(t,CARD,T.total));cp=V(mix(-2,3,k),mix(9,11,k),mix(27,21,k));target=V(0,7.4,-14);fov=46;
  $('shade').style.display='block';
  const pop=(id,a)=>{const e=$(id);if(t<a)return;const v=t-a;e.style.display='block';e.style.transform=`scale(${v<.12?.6+v/.12*.55:1.15-cl((v-.12)/.1)*.15})`};
  pop('endA',CARD+.12);pop('endB',CARD+.85);pop('endC',CARD+1.8);
  if(u<.18)flash('#ffffff',.6-u*3.3);
 }
 // ---------- Partikel ----------
 for(const e of DB){const u=t-e.t0;if(u<0||u>e.life){continue}for(let k=0;k<e.n;k++){const m=dirt[e.b+k];const a=hash(k,e.b)*6.283,vh=e.spd*(.25+hash(k,2+e.b)*.55),vy=e.spd*(.9+hash(k,3)*.9);const y=e.y+vy*u-9*u*u;if(y<0)continue;m.visible=true;m.position.set(e.x+Math.cos(a)*vh*u,y,e.z+Math.sin(a)*vh*u);m.rotation.set(u*(3+k%4),u*5,u*2);m.scale.setScalar(.35+hash(k,4)*.5)}}
 for(const e of CB){const u=t-e.t0;if(u<0||u>1.25)continue;for(let k=0;k<e.n;k++){const m=coins[e.b+k];const a=(hash(k,e.b)-.5)*1.9,vh=3.6+hash(k,5)*3;m.visible=true;m.position.set(e.ox+Math.sin(a)*vh*u,e.oy+8.5*u-8*u*u,e.oz+Math.cos(a)*vh*u*.9);m.rotation.set(u*9,u*6,Math.PI/2);m.scale.setScalar(.9+hash(k,6)*.5)}}
 if(t<B.dive-.3){
  let si=0;for(let i=0;i<shots.length;i++)if(t>=shots[i]-.02)si=i;
  const u=t-shots[si];const dir=si%2?1:-1;
  const yaw=YAW[si%YAW.length]*.85*(1-.35*sm(cl(u/1.1)))+dir*.12*u;
  const off=cp.clone().sub(target);const c0=Math.cos(yaw),s0=Math.sin(yaw);
  const ox=off.x*c0+off.z*s0,oz=-off.x*s0+off.z*c0;off.x=ox;off.z=oz;
  const push=1-.17*sm(cl(u/.9));off.multiplyScalar(push);cp.copy(target).add(off);
  pf+=Math.max(0,1-u/.16)*4;
  if(t<CARD&&$('tint').style.opacity==='0'){tint(TINTS[si%TINTS.length],.07*Math.max(0,1-u/.5))}
 }
 for(let i=0;i<7;i++){const u=t-B.rh[i];if(u>=0&&u<.45){flash('#ffffff',Math.max(0,.7-u*5));pf+=Math.max(0,1-u/.3)*9;shake+=.07*Math.exp(-u*9)}}
 if(kk!==1){cp.sub(target).multiplyScalar(kk).add(target);cp.y=Math.max(cp.y,1.3)}
 look(cp,target,fov-pf);cam.updateMatrixWorld();Qd.splice(0).forEach(f=>f());
 caption(t>=CARD?-1:t);
 if(shake){cam.position.x+=Math.sin(t*97)*shake*.55;cam.position.y+=Math.sin(t*83+1)*shake*.55;cam.rotation.z+=Math.sin(t*61)*shake*.025}
 const sun=town.userData.sun;sun.target.position.set(cam.position.x*.9+target.x*.1,0,target.z);sun.position.copy(sun.target.position).add(V(40,50,30));
 composer.render();
 dirt.forEach(m=>m.visible=false);coins.forEach(m=>m.visible=false);flt.forEach(m=>m.visible=false)}
window.ready=true;
