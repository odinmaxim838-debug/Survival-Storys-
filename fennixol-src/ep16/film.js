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
renderer.setSize(1080,1920,false);renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.02;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap; // 05 Soft Shadows (radius im Sonnenlicht)
const mats={},matm={};let MATTE=false,RS=1;const M=c=>MATTE?(matm[c]||(matm[c]=new THREE.MeshStandardMaterial({color:c,roughness:.92,metalness:0}))):(mats[c]||(mats[c]=new THREE.MeshPhysicalMaterial({color:c,roughness:.42,metalness:0,clearcoat:.35,clearcoatRoughness:.35})));
let OUTL=false;const outMat=new THREE.MeshBasicMaterial({color:0x1b1226,side:THREE.BackSide});
const geos={};
function box(w,h,d,c,r=0,x=0,y=0,z=0,p){r*=RS;const k=[w,h,d,r].join();const g=geos[k]||(geos[k]=r?new RoundedBoxGeometry(w,h,d,3,r):new THREE.BoxGeometry(w,h,d));
 const m=new THREE.Mesh(g,typeof c==='object'?c:M(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;if(OUTL&&!(typeof c==='object'&&c.isMeshBasicMaterial)){const o=new THREE.Mesh(g,outMat);const e=.085;o.scale.set(1+e/w*1.6,1+e/h*1.6,1+e/d*1.6);m.add(o)}p&&p.add(m);return m}
const group=(p,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);p&&p.add(g);return g};
function canvasTex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
// ---------- faces ----------

function rb2(x,kind,st){const ink='#14100e';x.lineCap='round';x.lineJoin='round';x.strokeStyle=x.fillStyle=ink;const bc=st.brow||ink,bw=st.bw||9;
 const brow=(a,b,c,d,w=bw)=>{x.strokeStyle=bc;x.lineWidth=w;x.beginPath();x.moveTo(a,b);x.quadraticCurveTo((a+c)/2,Math.min(b,d)-9,c,d);x.stroke();x.strokeStyle=ink};
 const eye=(cx,sd,rx=11,ry=16,cy=110)=>{x.fillStyle=ink;x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(cx+rx*.35,cy-ry*.35,rx*.32,0,7);x.fill();x.fillStyle=ink;
  if(st.lash){x.lineWidth=7;x.beginPath();x.moveTo(cx+sd*rx*.8,cy-ry*.55);x.lineTo(cx+sd*(rx+16),cy-ry-8);x.stroke();x.beginPath();x.moveTo(cx+sd*rx*.95,cy-ry*.1);x.lineTo(cx+sd*(rx+17),cy-ry*.35);x.stroke()}};
 const arcEye=(cx,up=1)=>{x.lineWidth=10;x.beginPath();x.arc(cx,up>0?118:104,15,up>0?Math.PI*1.1:Math.PI*.1,up>0?Math.PI*1.9:Math.PI*.9);x.stroke()};
 const blush=()=>{if(!st.blush)return;x.fillStyle='rgba(255,90,110,.5)';for(const sx of[46,210]){x.beginPath();x.ellipse(sx,154,22,12,0,0,7);x.fill()}x.fillStyle=ink};
 const hatch=()=>{x.strokeStyle='#ff6f8e';x.lineWidth=5;for(const sx of[-1,1])for(let i=0;i<3;i++){x.beginPath();x.moveTo(128+sx*80-6+i*10,142);x.lineTo(128+sx*80+4+i*10,166);x.stroke()}x.strokeStyle=ink};
 const grin=(w=56,top=156,bot=206)=>{x.beginPath();x.moveTo(128-w,top);x.quadraticCurveTo(128,top-8,128+w,top);x.quadraticCurveTo(128+w-8,bot,128,bot+2);x.quadraticCurveTo(128-w+8,bot,128-w,top);x.closePath();x.fillStyle='#fff';x.fill();x.lineWidth=8;x.strokeStyle=ink;x.stroke();x.lineWidth=4;x.beginPath();x.moveTo(128-w+8,top+13);x.lineTo(128+w-8,top+13);x.stroke();x.fillStyle=ink};
 const open=(w,h,cy)=>{x.fillStyle=ink;x.beginPath();x.ellipse(128,cy,w,h,0,0,7);x.fill();x.fillStyle='#f06a84';x.beginPath();x.ellipse(128,cy+h*.5,w*.62,h*.42,0,0,7);x.fill();x.fillStyle=ink};
 if(kind==='smile'){brow(56,74,104,64);brow(200,74,152,64);eye(84,-1);eye(172,1);grin();blush()}
 if(kind==='happy'){brow(56,70,104,62);brow(200,70,152,62);arcEye(84);arcEye(172);hatch();open(34,28,188);}
 if(kind==='ah'){arcEye(84);arcEye(172);brow(56,72,104,62);brow(200,72,152,62);open(38,24,176);x.fillStyle='#f4739a';x.strokeStyle=ink;x.lineWidth=6;x.beginPath();x.ellipse(128,206,24,34,0,0,7);x.fill();x.stroke();x.beginPath();x.moveTo(128,184);x.lineTo(128,216);x.lineWidth=3;x.stroke();x.fillStyle=ink;blush()}
 if(kind==='smug'){brow(56,80,104,66);brow(200,64,152,70);eye(84,-1,11,10,112);eye(172,1,11,10,112);x.lineWidth=9;x.beginPath();x.moveTo(84,176);x.quadraticCurveTo(140,200,184,162);x.stroke()}
 if(kind==='worry'){brow(54,86,104,60);brow(202,86,152,60);eye(84,-1);eye(172,1);x.lineWidth=9;x.beginPath();x.arc(128,226,26,3.7,5.7);x.stroke();blush()}
 if(kind==='shock'){brow(56,52,104,42);brow(200,52,152,42);for(const[cx,sd]of[[84,-1],[172,1]]){x.fillStyle='#fff';x.strokeStyle=ink;x.lineWidth=7;x.beginPath();x.ellipse(cx,110,18,23,0,0,7);x.fill();x.stroke();x.fillStyle=ink;x.beginPath();x.ellipse(cx,110,7,10,0,0,7);x.fill()}open(22,30,200);blush()}
 if(kind==='sneeze'){brow(56,74,104,64);brow(200,74,152,64);x.lineWidth=9;for(const cx of[84,172]){x.beginPath();x.moveTo(cx-15,98);x.lineTo(cx+10,110);x.lineTo(cx-15,122);x.stroke()}open(38,36,200)}
 if(kind==='angry'){brow(52,62,106,86);brow(204,62,150,86);eye(84,-1,11,11,116);eye(172,1,11,11,116);x.beginPath();x.roundRect?x.roundRect(80,176,96,32,10):x.rect(80,176,96,32);x.fillStyle='#fff';x.fill();x.lineWidth=8;x.stroke();x.lineWidth=4;x.beginPath();x.moveTo(80,192);x.lineTo(176,192);x.stroke();for(const px of[104,128,152]){x.beginPath();x.moveTo(px,176);x.lineTo(px,208);x.stroke()}x.fillStyle=ink}
 if(kind==='yell'){brow(52,62,106,86);brow(204,62,150,86);arcEye(84,-1);arcEye(172,-1);open(52,44,196)}
}
function faceTex(kind,st={}){return canvasTex(256,256,x=>{if(st.rb2){rb2(x,kind,st);return}x.lineCap='round';x.lineJoin='round';const ink='#14100e';x.strokeStyle=x.fillStyle=ink;x.lineWidth=11;
 const bc=st.brow||ink,bw=st.bw||11;
 const eye=(cx,r=19,sd=0)=>{if(st.anime){const ic=st.ic||'#6b3d1a',ic2=st.ic2||'#e0a45e';x.fillStyle='#fff';x.beginPath();x.ellipse(cx,106,r*.98,r*1.32,0,0,7);x.fill();
 const g=x.createLinearGradient(cx,106-r*1.2,cx,106+r*1.3);g.addColorStop(0,'#1a0e08');g.addColorStop(.4,ic);g.addColorStop(1,ic2);x.fillStyle=g;x.beginPath();x.ellipse(cx,109,r*.84,r*1.2,0,0,7);x.fill();
 x.fillStyle='#120a06';x.beginPath();x.ellipse(cx,109,r*.4,r*.58,0,0,7);x.fill();
 x.fillStyle='#fff';x.beginPath();x.ellipse(cx+r*.36,98,r*.3,r*.36,0,0,7);x.fill();x.beginPath();x.arc(cx-r*.32,121,r*.14,0,7);x.fill();
 x.strokeStyle=ink;x.lineWidth=9;x.beginPath();x.ellipse(cx,106,r*1.02,r*1.32,0,Math.PI*1.04,Math.PI*1.96);x.stroke();
 x.lineWidth=7;x.beginPath();x.moveTo(cx+sd*r*.98,99);x.lineTo(cx+sd*r*1.4,88);x.stroke();
 x.lineWidth=11;x.fillStyle=ink;return}if(st.rbx){x.fillStyle=ink;x.beginPath();x.ellipse(cx+sd*8,104,r*.5,r*.85,0,0,7);x.fill();return}if(st.iris){x.fillStyle='#fff';x.beginPath();x.ellipse(cx,104,r*1.05,r*1.2,0,0,7);x.fill();x.lineWidth=5;x.stroke();x.fillStyle=st.iris;x.beginPath();x.ellipse(cx,106,r*.72,r*.9,0,0,7);x.fill();x.fillStyle=ink;x.beginPath();x.ellipse(cx,107,r*.4,r*.52,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(cx+6,97,6.5,0,7);x.fill();x.beginPath();x.arc(cx-5,115,3.2,0,7);x.fill();x.lineWidth=11}
  else{x.beginPath();x.ellipse(cx,102,r*.8,r,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(cx+6,93,8,0,7);x.fill();x.beginPath();x.arc(cx-5,110,3.6,0,7);x.fill()}x.fillStyle=ink;
  if(st.lash){x.lineWidth=6;for(let i=0;i<3;i++){x.beginPath();x.moveTo(cx+sd*(r*.9),98-i*5);x.lineTo(cx+sd*(r*.9+14+i*2),88-i*10);x.stroke()}x.lineWidth=11}};
 const l=(a,b,c,d)=>{x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()};
 const bl=(a,b,c,d)=>{x.strokeStyle=bc;x.lineWidth=bw;if(st.anime){x.beginPath();x.moveTo(a,b);x.quadraticCurveTo((a+c)/2,(b+d)/2-9,c,d);x.stroke()}else l(a,b,c,d);x.strokeStyle=ink;x.lineWidth=11};
 const brows=()=>{if(!st.rbx){bl(56,70,104,60);bl(200,70,152,60)}};
 const mouthO=(w,h,y=196)=>{x.beginPath();x.ellipse(128,y,w,h,0,0,7);x.fill();x.fillStyle='#e8506a';x.beginPath();x.ellipse(128,y+h*.45,w*.6,h*.35,0,0,7);x.fill();x.fillStyle=ink};
 const smileM=()=>{if(st.anime){x.strokeStyle='#7a2a24';x.lineWidth=6;x.beginPath();x.arc(128,158,17,.25,Math.PI-.25);x.stroke();x.lineWidth=11;x.strokeStyle=ink;return}if(st.rbx){x.strokeStyle=ink;x.lineWidth=9;x.beginPath();x.arc(128,150,44,.35,Math.PI-.35);x.stroke();x.lineWidth=11;return}if(st.teeth){x.beginPath();x.arc(128,158,42,.12,Math.PI-.12);x.closePath();x.fillStyle='#fff';x.fill();x.lineWidth=8;x.strokeStyle=ink;x.stroke();x.lineWidth=11;if(st.gap){x.fillStyle=ink;x.fillRect(120,186,12,16);}x.beginPath();x.moveTo(128,160);x.lineTo(128,198);x.lineWidth=3;x.stroke();x.lineWidth=11;x.fillStyle=ink}
  else{x.strokeStyle=st.lip||ink;x.lineWidth=st.lip?13:11;x.beginPath();x.arc(128,170,38,.25,2.9);x.stroke();x.strokeStyle=ink;x.lineWidth=11}};
 const flat=()=>{if(st.freck){x.fillStyle='rgba(150,80,40,.7)';for(const[px,py]of[[40,140],[56,150],[72,138],[184,138],[200,150],[216,140],[48,164],[208,164]]){x.beginPath();x.arc(px,py,4.5,0,7);x.fill()}x.fillStyle=ink}};
 if(kind==='smile'){brows();eye(82,19,-1);eye(174,19,1);smileM();if(st.anime){x.fillStyle='rgba(255,70,80,.65)';x.beginPath();x.ellipse(44,148,22,13,0,0,7);x.fill();x.beginPath();x.ellipse(212,148,22,13,0,0,7);x.fill();x.fillStyle=ink}if(!st.rbx&&!st.anime){x.fillStyle='rgba(255,110,130,.5)';x.beginPath();x.ellipse(44,152,20,12,0,0,7);x.fill();x.beginPath();x.ellipse(212,152,20,12,0,0,7);x.fill();x.fillStyle=ink}}
 if(kind==='worry'){eye(82,19,-1);eye(174,19,1);bl(56,68,104,52);bl(200,68,152,52);x.beginPath();x.arc(128,218,30,3.7,5.7);x.stroke()}
 if(kind==='shock'){eye(82,25,-1);eye(174,25,1);bl(60,50,104,40);bl(196,50,152,40);mouthO(28,34)}
 if(kind==='sneeze'){brows();l(58,88,102,106);l(102,106,58,120);l(198,88,154,106);l(154,106,198,120);mouthO(44,42,200)}
 if(kind==='ah'){brows();x.beginPath();x.arc(82,114,24,3.5,5.9);x.stroke();x.beginPath();x.arc(174,114,24,3.5,5.9);x.stroke();mouthO(24,28)}
 if(kind==='angry'){eye(82,16,-1);eye(174,16,1);bl(52,56,108,82);bl(204,56,148,82);x.beginPath();x.arc(128,222,34,3.8,5.6);x.stroke()}
 if(kind==='yell'){eye(82,16,-1);eye(174,16,1);bl(52,56,108,82);bl(204,56,148,82);mouthO(46,38,194)}
 flat();
 if(st.wrink){x.lineWidth=5;for(const sd of[-1,1]){for(let i=0;i<2;i++)l(128+sd*98,100+i*14,128+sd*118,92+i*18)}x.lineWidth=11}
 if(st.stache){x.fillStyle='#f4f4f8';x.strokeStyle=ink;x.lineWidth=5;for(const sd of[-1,1]){x.beginPath();x.ellipse(128+sd*32,150,36,15,sd*.28,0,7);x.fill();x.stroke()}x.lineWidth=11;x.fillStyle=ink}
 if(st.glasses){x.strokeStyle='#2a2a30';x.lineWidth=9;for(const cx of[82,174]){x.fillStyle='rgba(180,220,255,.22)';x.beginPath();x.arc(cx,104,40,0,7);x.fill();x.stroke()}l(122,100,134,100);l(42,98,16,92);l(214,98,240,92);x.fillStyle=ink;x.strokeStyle=ink}
})}
const FS={lily:{rb2:1,lash:1,blush:1,brow:'#1a1018',bw:7},hero:{rb2:1,brow:'#1b1109',bw:9},mia:{rb2:1,lash:1,blush:1,brow:'#3a2010',bw:7},mayor:{rb2:1,brow:'#c8c8d2',bw:10},kid:{rb2:1}};
const FC={};function facesFor(id){if(!id||!FS[id])return FACES;return FC[id]||(FC[id]=Object.fromEntries(['smile','worry','shock','sneeze','ah','angry','yell','happy','smug'].map(k=>[k,new THREE.MeshBasicMaterial({map:faceTex(k,FS[id]),transparent:true})])))}
const FACES=Object.fromEntries(['smile','worry','shock','sneeze','ah','angry','yell','happy','smug'].map(k=>[k,new THREE.MeshBasicMaterial({map:faceTex(k),transparent:true})]));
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

function superGeo(rx,ry,rz,n){const g=new THREE.SphereGeometry(1,64,40);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const k=Math.pow(Math.pow(Math.abs(x),n)+Math.pow(Math.abs(y),n)+Math.pow(Math.abs(z),n),1/n)||1;p.setXYZ(i,x/k*rx,y/k*ry,z/k*rz)}g.computeVertexNormals();return g}
function lock(head,c,pts,r0=.12,r1=.02,seg=14){const cur=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(p[0],p[1],p[2])));const RS_=7;const g=new THREE.TubeGeometry(cur,seg,r0,RS_,false);const pos=g.attributes.position;
 for(let i=0;i<=seg;i++){const t=i/seg,ctr=cur.getPointAt(t),k=1-Math.pow(t,1.25)*(1-r1/r0);for(let j=0;j<=RS_;j++){const idx=i*(RS_+1)+j;pos.setXYZ(idx,ctr.x+(pos.getX(idx)-ctr.x)*k,ctr.y+(pos.getY(idx)-ctr.y)*k,ctr.z+(pos.getZ(idx)-ctr.z)*k)}}
 g.computeVertexNormals();const m=new THREE.Mesh(g,M(c));m.castShadow=true;head.add(m);return m}
function rbHair(head,c){
 const V=globalThis.HV||'A',NU=V=='C'?22:200,NV=V=='C'?7:90,A=.72,B=.79,C=.70,n=2.7,PX=-.30;
 const sm=(a,b,x)=>{const t=Math.min(Math.max((x-a)/(b-a),0),1);return t*t*(3-2*t)};
 const lerp=(a,b,t)=>a+(b-a)*t;
 const surf=(th,ph)=>{const d=[Math.sin(ph)*Math.sin(th),Math.cos(ph),Math.sin(ph)*Math.cos(th)];const k=Math.pow(Math.pow(Math.abs(d[0]),n)+Math.pow(Math.abs(d[1]),n)+Math.pow(Math.abs(d[2]),n),1/n);return[d[0]/k*A,d[1]/k*B,d[2]/k*C]};
 // Haaransatz (Hoehe y) je nach Blickrichtung
 const line=th=>{const a=Math.abs(th);const front=th<-.33?lerp(.50,.56,sm(-.33,-.55,th)):lerp(.56,.44,sm(-.33,.75,th));
  let y=lerp(front,.30,sm(.72,1.05,a));y=lerp(y,-.08,sm(1.12,1.30,a));y=lerp(y,.16,sm(1.42,1.60,a));y=lerp(y,-.34,sm(1.85,2.35,a));return y};
 const pos=[],col=[],idx=[],base=new THREE.Color(c),hi=new THREE.Color(tn(c,.09)),lo=new THREE.Color(tn(c,-.05));
 for(let i=0;i<=NU;i++){const th=-Math.PI+i/NU*Math.PI*2;const yl=line(th);let l=0,h=Math.PI;for(let k=0;k<30;k++){const m=(l+h)/2;if(surf(th,m)[1]>yl)l=m;else h=m}
  for(let j=0;j<=NV;j++){const t=j/NV,p=surf(th,l*t),[x,y,z]=p;
   let g=[Math.sign(x)*Math.pow(Math.abs(x/A),n-1)/A,Math.sign(y)*Math.pow(Math.abs(y/B),n-1)/B,Math.sign(z)*Math.pow(Math.abs(z/C),n-1)/C];const gl=Math.hypot(...g)||1;g=g.map(v=>v/gl);
   const top=sm(.28,.66,y),right=sm(PX-.02,PX+.14,x);
   const quiff=Math.exp(-(((x-.14)/.44)**2)-(((z-.42)/.44)**2))*top*right;
   const groove=Math.exp(-(((x-PX)/.038)**2))*sm(.45,.62,y)*sm(-.45,-.1,z);
   const flow=top>.5?(x<PX?Math.sin((z+x*.9)*34):Math.sin((z-x*.75)*30)):Math.sin((y+z*.35)*34);
   const edge=1-.72*sm(.86,1,t);
   const q=V=='B'?.05:V=='C'?.2:.11;const T=(.065+.03*top+q*quiff)*(1-.72*groove)*edge;
   pos.push(x+g[0]*T,y+g[1]*T+(V=='B'?0:.04)*quiff*edge,z+g[2]*T);
   const cc=base.clone().lerp(hi,.35*top);if(groove>.35)cc.lerp(lo,groove);col.push(cc.r,cc.g,cc.b)}}
 for(let i=0;i<NU;i++)for(let j=0;j<NV;j++){const a0=i*(NV+1)+j,b0=a0+NV+1;idx.push(a0,a0+1,b0,b0,a0+1,b0+1)}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(col,3));geo.setIndex(idx);geo.computeVertexNormals();
 const mat=M(c).clone();mat.color.set(0xffffff);mat.vertexColors=true;mat.side=THREE.DoubleSide;mat.roughness=.95;mat.metalness=0;if(V=='C')mat.flatShading=true;const m=new THREE.Mesh(geo,mat);m.castShadow=true;head.add(m);
}
function ladyHair(head,c){hemi(.8,.58,.78,tn(c,-.03),0,.3,-.04,head);ell(.76,.7,.42,tn(c,-.04),0,0,-.4,head);
 const L=(pts,dl,r0=.13,r1=.02)=>lock(head,tn(c,dl),pts,r0,r1);
 for(let i=0;i<7;i++){const u=-.55+i*.17,sg=u<.12?-1:1;L([[.12,.78,.1],[u*.8+.08,.88,.4],[u*1.15+sg*.06,.36-(i%2)*.06,.62]],(i%3)*.025,.15,.02)}
 for(let i=0;i<14;i++){const u=-.62+i*.095;L([[u,.55,-.4],[u*1.2,-.3,-.92],[u*1.1,-1.9-(i%3)*.12,-.78]],-.02+(i%4)*.015,.15,.03,18)}
 for(const sx of[-1,1])for(let k=0;k<3;k++){L([[sx*(.68),.4-k*.04,.2],[sx*(.9+k*.05),-.5,.42],[sx*(.84+k*.05),-1.6-k*.1,.52]],k*.02,.13,.03,16)}
 {const e=ell(.16,.18,.12,0xff7ac8,.6,.7,.5,head);ell(.1,.12,.1,0xffc0e4,.6,.72,.58,head)}}
function softHair(head,c){hemi(.84,.62,.8,tn(c,-.02),0,.3,-.04,head);ell(.76,.66,.4,tn(c,-.03),0,0,-.4,head);
 // Pony: weiche Straehnen, die zur Seite fallen
 const bang=(x,y,z,rx,ry,rz,rot,dl)=>{const e=ell(rx,ry,rz,tn(c,dl),x,y,z,head);e.rotation.z=rot;return e};
 bang(-.42,.5,.62,.3,.26,.13,.55,.02);bang(-.08,.54,.66,.3,.28,.13,.25,.04);bang(.28,.52,.63,.3,.26,.13,-.2,.02);bang(.58,.44,.52,.24,.24,.14,-.6,.04);
 // Seiten und Nacken
 for(const sx of[-1,1])ell(.14,.26,.4,tn(c,-.01),sx*.74,.2,-.06,head);
 {const u=ell(.5,.16,.42,tn(c,.04),.04,.8,.2,head);u.rotation.z=-.12}
 // Haarwirbel oben
 }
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
function avatar(o={}){OUTL=false;MATTE=true;RS=.18;const A=_avatar(o);MATTE=false;RS=1;return A}
function _avatar(o={}){const skin=o.skin??0xedbb8a,shirt=o.shirt??0x1238d8,pants=o.pants??0x20232e;
 const g=new THREE.Group(),body=group(g);box(2,2,1,shirt,.16,0,3,0,body);o.stripe&&box(2.03,.28,1.03,o.stripe,.05,0,2.55,0,body);
 const limb=(x,y,c,c2)=>{const p=group(body,x,y,0);box(.96,2,.98,c,.16,0,-.85,0,p);c2&&box(.98,.55,1,c2,.12,0,-1.6,0,p);!c2&&box(1.02,.34,1.2,0x1a1a22,.14,0,-1.72,.1,p);return p};
 const aL=limb(-1.5,3.85,shirt,skin),aR=limb(1.5,3.85,shirt,skin),lL=limb(-.5,1.85,pants),lR=limb(.5,1.85,pants);
 const head=group(body,0,4.72,0);{const hg=gk('head',()=>superGeo(.72,.79,.70,2.7));const hm=new THREE.Mesh(hg,M(skin));hm.castShadow=hm.receiveShadow=true;head.add(hm)}
 const FA=facesFor(o.id);const fgeo=gk('facegeo',()=>{const q=new THREE.PlaneGeometry(1.12,1.12,24,24),p=q.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,.70*Math.pow(Math.max(1-Math.pow(Math.abs(x)/.72,2.7)-Math.pow(Math.abs(y)/.79,2.7),0),1/2.7)+.006)}q.computeVertexNormals();return q});const face=new THREE.Mesh(fgeo,FA.smile);head.add(face);
 let nose=null;if(o.nose){nose=box(.24,.22,.2,0xe8222e,.08,0,.0,.72,head)}
 const hair=o.hair??0x17110f;const id=o.id;
 if(!id){box(1.5,.46,1.42,hair,.2,0,.72,0,head);box(1.5,.8,.4,hair,.16,0,.4,-.58,head);
  if(o.bun){box(.8,.7,.8,hair,.34,0,1.15,-.3,head)}else for(let i=0;i<5;i++)box(.5,.34,.55,hair,.16,-.5+i*.25,.98+(i%2)*.1,(i%3-1)*.2,head);o.band&&box(1.56,.24,1.48,o.band,.08,0,.54,0,head)}
 const chest=(fn)=>{const t=canvasTex(256,256,(x,w,h)=>{x.lineCap='round';x.lineJoin='round';fn(x)});const m=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.MeshBasicMaterial({map:t,transparent:true}));m.position.set(0,3,.505);body.add(m);return m};
 const belt=(c=0x2a1a10,b=0xffc81c)=>{box(2.06,.22,1.06,c,.04,0,2.12,0,body);box(.4,.28,.1,b,.05,0,2.12,.55,body)};
 const sole=()=>{for(const p of[lL,lR])box(1.04,.18,1.24,0xf4f4f4,.07,0,-1.82,.1,p)};
 if(id==='hero'){
  // neuer Look: kurze weiche Haare mit Pony, kein Stirnband, keine rote Nase
  rbHair(head,0x2a1b13);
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
 if(id==='mayor'){
  ell(.78,.42,.74,hair,0,.62,-.1,head);ell(.76,.8,.34,hair,0,.0,-.52,head);for(const sx of[-1,1]){ell(.24,.5,.55,hair,sx*.72,.1,-.05,head);ell(.3,.22,.28,hair,sx*.66,.58,.2,head)}
  for(let i=0;i<7;i++){ell(.3,.26,.3,tn(hair,(i%2)*.04),-.66+i*.22,.86+Math.sin(i*1.4)*.08,.1,head)}
  for(const sx of[-1,1])for(let k=0;k<3;k++)ell(.26,.26,.26,tn(hair,k*.02),sx*(.78),.3-k*.28,-.05-k*.1,head);
  chest(x=>{x.fillStyle='#fff';x.beginPath();x.moveTo(88,0);x.lineTo(128,120);x.lineTo(168,0);x.closePath();x.fill();
   x.fillStyle='#0f6a38';x.strokeStyle='#073a1c';x.lineWidth=6;x.beginPath();x.moveTo(70,0);x.lineTo(112,150);x.lineTo(88,160);x.lineTo(34,20);x.closePath();x.fill();x.stroke();x.beginPath();x.moveTo(186,0);x.lineTo(144,150);x.lineTo(168,160);x.lineTo(222,20);x.closePath();x.fill();x.stroke();
   x.fillStyle='#e8222e';x.beginPath();x.moveTo(128,22);x.lineTo(98,6);x.lineTo(98,40);x.closePath();x.fill();x.beginPath();x.moveTo(128,22);x.lineTo(158,6);x.lineTo(158,40);x.closePath();x.fill();x.fillStyle='#b01020';x.beginPath();x.arc(128,22,8,0,7);x.fill();
   x.fillStyle='#ffc81c';for(const yy of[170,206]){x.beginPath();x.arc(128,yy,8,0,7);x.fill()}
   x.strokeStyle='#ffc81c';x.lineWidth=14;x.beginPath();x.moveTo(30,30);x.lineTo(226,150);x.stroke();x.fillStyle='#ffd84a';x.strokeStyle='#8a6000';x.lineWidth=5;x.beginPath();x.arc(60,164,24,0,7);x.fill();x.stroke();x.fillStyle='#e8222e';x.beginPath();x.arc(60,164,10,0,7);x.fill()});
  for(const p of[aL,aR])box(1.0,.2,1.02,0xffc81c,.05,0,-.62,0,p);
  belt(0x1a1a1a,0xffc81c);sole();for(const p of[lL,lR])box(.12,1.3,1.02,0x1a1a22,0,0,-.7,.0,p).visible=false;
 }

 if(id==='lily'){
  ladyHair(head,hair);
  chest(x=>{x.fillStyle='#fff';x.beginPath();x.moveTo(84,0);x.lineTo(128,92);x.lineTo(172,0);x.closePath();x.fill();
   x.fillStyle='#16161c';x.strokeStyle='#000';x.lineWidth=4;x.beginPath();x.moveTo(110,26);x.lineTo(146,26);x.lineTo(140,180);x.lineTo(128,196);x.lineTo(116,180);x.closePath();x.fill();x.stroke();
   x.fillStyle='#0c0c10';x.beginPath();x.moveTo(60,0);x.lineTo(112,150);x.lineTo(90,170);x.lineTo(20,30);x.closePath();x.fill();x.beginPath();x.moveTo(196,0);x.lineTo(144,150);x.lineTo(166,170);x.lineTo(236,30);x.closePath();x.fill()});
  for(const p of[aL,aR])box(1.0,.14,1.02,0xd8884a,.02,0,-.6,0,p);
  box(2.1,.5,1.1,0x15151c,.03,0,2.25,0,body);for(let i=0;i<10;i++)box(.18,.5,1.12,0x0c0c10,0,-.9+i*.2,2.0,0,body);
  for(const p of[lL,lR]){box(1.04,.9,1.04,0xf2f2f6,.03,0,-1.0,0,p);box(1.06,1.3,.95,0xd8884a,0,0,-.05,0,p).position.y=-.1;box(1.06,.5,1.06,0x1a1a22,.03,0,-1.6,.02,p)}
 }
 if(id==='kid'){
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
 const d=new THREE.DirectionalLight(0xffc27a,3.6);d.position.set(25,60,35);d.castShadow=true;d.shadow.mapSize.set(2048,2048);Object.assign(d.shadow.camera,{left:-70,right:70,top:60,bottom:-60,far:320});d.shadow.bias=-.0008;d.shadow.radius=4.5;d.shadow.normalBias=.03;s.add(d,d.target);s.userData.sun=d;return s}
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
const LILY={id:'lily',shirt:0x15151c,pants:0xe0a878,skin:0xd9a272,hair:0x26161d};
const hero=avatar({id:'hero',shirt:0x1238d8,stripe:0xf0a81c,hair:0x3a2214,pack:0x2a8a4a}),mia=avatar({id:'mia',shirt:0xe83b9c,pants:0x4a3a8a,hair:0x4a2a14,bun:true,skin:0xf0c090,pack:0xffd21c}),
 mayor=avatar({id:'mayor',shirt:0x1b9a52,stripe:0xffc81c,hair:0xd8d8e0,glasses:true,stache:true}),lily=avatar(LILY);
const mCrown=crown();mCrown.position.set(0,1.05,-.05);mayor.head.add(mCrown);
town.add(hero.g,mia.g,mayor.g,lily.g);
const gary=elephant();town.add(gary);
const cH=cloudP(),cL=cloudP(),cM=cloudP(),umb=brolly(),blow=blowerP(),bolt=boltP();
const HN=90;const hearts=[];for(let i=0;i<HN;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:heartTex,transparent:true,depthWrite:false,fog:false}));m.visible=false;m.renderOrder=6;town.add(m);hearts.push(m)}
const HE=[];let hb=0;function addHearts(t0,x,y,z,n,dur=2.2,spread=3){HE.push({t0,x,y,z,n,dur,spread,b:hb});hb+=n}
// ================= FX: 12 Render-Effekte, Pflicht in JEDER Folge (siehe fennixol-src/RENDER.md) =================
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {Reflector} from 'three/addons/objects/Reflector.js';
const FXT={value:0};
const FXQ=Object.assign({msaa:2,depth:1,mirror:1},globalThis.FXQ||{});
// 01 Procedural Noise -> kachelbare Textur: RG = 02 Normal Map, B = 03 Roughness Map, A = Albedo-Sprenkel
function noiseMap(S=256){
 const h=(x,y,p,s)=>{const v=Math.sin((((x%p)+p)%p)*127.1+(((y%p)+p)%p)*311.7+s*74.7)*43758.5453;return v-Math.floor(v)};
 const vn=(u,v,p,s)=>{const x=u*p,y=v*p,i=Math.floor(x),j=Math.floor(y);let a=x-i,b=y-j;a=a*a*(3-2*a);b=b*b*(3-2*b);
  return (h(i,j,p,s)*(1-a)+h(i+1,j,p,s)*a)*(1-b)+(h(i,j+1,p,s)*(1-a)+h(i+1,j+1,p,s)*a)*b};
 const fbm=(u,v,s)=>vn(u,v,8,s)*.5+vn(u,v,16,s)*.3+vn(u,v,48,s)*.2;
 const H=new Float32Array(S*S);for(let y=0;y<S;y++)for(let x=0;x<S;x++)H[y*S+x]=fbm(x/S,y/S,1);
 const d=new Uint8Array(S*S*4),at=(x,y)=>H[((y+S)%S)*S+((x+S)%S)],c=v=>Math.max(0,Math.min(255,v*255));
 for(let y=0;y<S;y++)for(let x=0;x<S;x++){const i=(y*S+x)*4;d[i]=c(.5+(at(x-1,y)-at(x+1,y))*5);d[i+1]=c(.5+(at(x,y-1)-at(x,y+1))*5);d[i+2]=c(fbm(x/S,y/S,7));d[i+3]=c(fbm(x/S,y/S,13))}
 const t=new THREE.DataTexture(d,S,S);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=2;t.needsUpdate=true;return t}
const NOISE=noiseMap();
const SKIN=new Set([0xedbb8a,0xd9a272,0xf0c090,0xe8b078,0xd99a5b,0x8a5330,0xffd7ae,0xe0a878]);
const EMIT=new Map([[0xfff0b0,2.2],[0xfff36a,3],[0x66e0ff,1.6],[0x9fd4ff,1.35],[0xfff3b8,2]]);
function patch(mat,{skin,character}){
 if(mat.userData.fx)return;mat.userData.fx=1;
 const rim=character?.55:.16, bump=skin?.05:character?.09:.14, spk=skin?.04:character?.06:.09;
 mat.onBeforeCompile=sh=>{
  sh.uniforms.fxMap={value:NOISE};
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vFxP;varying vec3 vFxN;varying vec3 vFxX;varying vec3 vFxY;varying vec3 vFxZ;')
   .replace('#include <begin_vertex>','#include <begin_vertex>\n{vec3 s=vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));vFxP=position*s;vFxN=normal;vFxX=normalize(normalMatrix*vec3(1.,0.,0.));vFxY=normalize(normalMatrix*vec3(0.,1.,0.));vFxZ=normalize(normalMatrix*vec3(0.,0.,1.));}');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
   varying vec3 vFxP;varying vec3 vFxN;varying vec3 vFxX;varying vec3 vFxY;varying vec3 vFxZ;uniform sampler2D fxMap;
   vec2 fxUv(){vec3 a=abs(vFxN);return a.x>a.y&&a.x>a.z?vFxP.zy:(a.y>a.z?vFxP.xz:vFxP.xy);}`)
   .replace('#include <color_fragment>',`#include <color_fragment>
   vec4 fxS=texture2D(fxMap,fxUv()*.23);vec4 fxB=texture2D(fxMap,fxUv()*.055);
   diffuseColor.rgb*=1.+(fxS.a-.5)*${spk.toFixed(3)}*2.+(fxB.a-.5)*${spk.toFixed(3)}*1.5;`)
   .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor+(fxS.b-.5)*${skin?'.2':'.55'},.12,1.);`)
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   {vec3 q=abs(vFxN);vec2 n=texture2D(fxMap,fxUv()*.42).rg*2.-1.;
    vec3 d=q.x>q.y&&q.x>q.z?vFxZ*n.x+vFxY*n.y:(q.y>q.z?vFxX*n.x+vFxZ*n.y:vFxX*n.x+vFxY*n.y);
    normal=normalize(normal+d*${bump.toFixed(3)});}`)
   .replace('#include <opaque_fragment>',`
   {vec3 V=geometryViewDir;
    // 09 Fresnel Rim Light
    float fr=pow(1.-clamp(dot(normal,V),0.,1.),3.);
    outgoingLight+=fr*${rim.toFixed(2)}*vec3(.55,.72,1.)*(.35+diffuseColor.rgb);
    ${skin?`// 06 Subsurface Scattering (Wrap-Licht + Durchschein)
    #if NUM_DIR_LIGHTS>0
    for(int i=0;i<NUM_DIR_LIGHTS;i++){vec3 Ld=directionalLights[i].direction;float nl=dot(normal,Ld);
     float wrap=clamp((nl+.6)/1.6,0.,1.)-clamp(nl,0.,1.);float back=pow(clamp(dot(V,-Ld),0.,1.),3.);
     outgoingLight+=diffuseColor.rgb*vec3(1.,.32,.2)*directionalLights[i].color*(wrap*.2+back*.14);}
    #endif`:''}
   }
   #include <opaque_fragment>`);
 };
 mat.customProgramCacheKey=()=>'fx'+rim+'_'+bump+'_'+(skin?1:0);mat.needsUpdate=true}
function fxMaterials(scene,characters){
 const chars=new Set();characters.forEach(c=>c.traverse(o=>chars.add(o)));
 scene.traverse(o=>{if(!o.isMesh||!o.material||Array.isArray(o.material))return;const m=o.material,hex=m.color?m.color.getHex():-1;
  if(m.isMeshStandardMaterial){const skin=SKIN.has(hex);patch(m,{skin,character:skin||chars.has(o)})}
  // 11 Emissive Bloom: Lichtquellen ueber 1.0 heben
  else if(m.isMeshBasicMaterial&&!m.map&&EMIT.has(hex)&&!m.userData.fx){m.userData.fx=1;m.color.multiplyScalar(EMIT.get(hex))}})}
// 07 Planar Reflection + 08 Water Caustics
const caustic=`
 float fxCa(vec2 p,float t){vec2 i=p;float c=1.;for(int n=0;n<4;n++){float tt=t*(1.-3.5/float(n+1));i=p+vec2(cos(tt-i.x)+sin(tt+i.y),sin(tt-i.y)+cos(tt+i.x));c+=1./length(vec2(p.x/(sin(i.x+tt)/.005),p.y/(cos(i.y+tt)/.005)));}
  c/=4.;c=1.17-pow(c,1.4);return clamp(pow(abs(c),8.),0.,1.);}`;
function mirror(w,d,x,y,z,parent,strength=.3){
 const r=new Reflector(new THREE.PlaneGeometry(w,d),{textureWidth:360,textureHeight:640,clipBias:.003,shader:{name:'fxMirror',
  uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},fxT:{value:0},k:{value:strength}},
  vertexShader:`uniform mat4 textureMatrix;varying vec4 vUv;varying vec3 vW;void main(){vUv=textureMatrix*vec4(position,1.);vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform sampler2D tDiffuse;uniform float k;uniform float fxT;uniform vec3 color;varying vec4 vUv;varying vec3 vW;
   void main(){vec4 uv=vUv;uv.xy+=vec2(sin(vW.x*1.7+vW.z*.9),cos(vW.z*2.1-vW.x*.6))*.0035*uv.w;
    vec3 c=vec3(0.);for(int i=-2;i<=2;i++)c+=texture2DProj(tDiffuse,uv+vec4(float(i)*.0025*uv.w,float(i)*.004*uv.w,0.,0.)).rgb;c/=5.;
    vec3 V=normalize(cameraPosition-vW);float f=.35+.65*pow(1.-clamp(V.y,0.,1.),3.);gl_FragColor=vec4(c,k*f*1.6);}`}});
 r.visible=!!FXQ.mirror;r.rotation.x=-Math.PI/2;r.position.set(x,y,z);r.material.transparent=true;r.material.depthWrite=false;parent.add(r);return r}
const puddleMat=()=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{fxT:FXT},
 vertexShader:`varying vec2 vU;varying vec3 vW;void main(){vU=uv;vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform float fxT;varying vec2 vU;varying vec3 vW;${caustic}
  void main(){vec2 q=(vU-.5)*2.;float a=atan(q.y,q.x);float edge=.82+.1*sin(a*3.+1.)+.06*sin(a*7.);float m=1.-smoothstep(edge-.08,edge,length(q));if(m<.01)discard;
   float c=fxCa(vW.xz*1.25,fxT*.9);float rip=sin(length(q)*26.-fxT*9.)*.5+.5;
   vec3 col=vec3(.1,.36,.62)+vec3(.55,.95,1.)*c*1.5+vec3(.5,.7,.9)*pow(rip,12.)*.18;gl_FragColor=vec4(col,m*(.45+c*.5));}`});
const PUD=[];
function fxWater(scene,i,x,z,r){let p=PUD[i];if(!p){p=PUD[i]=new THREE.Mesh(new THREE.PlaneGeometry(2,2),puddleMat());p.rotation.x=-Math.PI/2;p.renderOrder=4;scene.add(p)}
 p.visible=r>.05;p.position.set(x,.2+i*.004,z);p.scale.set(r,r*.7,1);return p}
// 04 Ambient Occlusion + 10 Volumetric Fog (ein Pass ueber den Tiefenpuffer)
const DepthFX={name:'fxDepth',uniforms:{tDiffuse:{value:null},tDepth:{value:null},ipm:{value:new THREE.Matrix4()},pm:{value:new THREE.Matrix4()},vmi:{value:new THREE.Matrix4()},camP:{value:new THREE.Vector3()},sun:{value:new THREE.Vector3(40,50,30).normalize()},res:{value:new THREE.Vector2(1080,1920)},fxT:FXT,fogAmt:{value:1},aoAmt:{value:1}},
 vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform sampler2D tDiffuse,tDepth;uniform mat4 ipm,pm,vmi;uniform vec3 camP,sun;uniform vec2 res;uniform float fxT,fogAmt,aoAmt;varying vec2 vUv;
  vec3 vpos(vec2 u){float d=texture2D(tDepth,u).x;vec4 p=ipm*vec4(u*2.-1.,d*2.-1.,1.);return p.xyz/p.w;}
  float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float n=i.x+i.y*57.+i.z*113.;
   vec4 a=fract(sin(vec4(n,n+1.,n+57.,n+58.))*43758.5453),b=fract(sin(vec4(n+113.,n+114.,n+170.,n+171.))*43758.5453);
   vec4 c=mix(a,b,f.z);vec2 e=mix(c.xz,c.yw,f.x);return mix(e.x,e.y,f.y);}
  void main(){vec3 col=texture2D(tDiffuse,vUv).rgb;float d=texture2D(tDepth,vUv).x;vec3 P=vpos(vUv);float rnd=hs(vUv*res);
   if(d<.99999&&-P.z<140.){
    vec2 px=1./res;vec3 a=vpos(vUv+vec2(px.x,0.))-P,b=P-vpos(vUv-vec2(px.x,0.)),c=vpos(vUv+vec2(0.,px.y))-P,e=P-vpos(vUv-vec2(0.,px.y));
    vec3 N=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(e.z)?c:e));
    float R=1.3,occ=0.;float sr=R*pm[1][1]/(-P.z)*.5;
    for(int i=0;i<9;i++){float t=(float(i)+.5)/9.,an=float(i)*2.39996+rnd*6.283;vec2 o=vec2(cos(an),sin(an))*sr*t*vec2(res.y/res.x,1.);
     vec3 v=vpos(vUv+o)-P;float l=length(v)+1e-4;occ+=max(0.,dot(N,v/l)-.08)*(1.-smoothstep(R*.6,R*1.6,l));}
    col*=1.-clamp(occ/9.*2.1,0.,.62)*aoAmt;}
   // Raymarch: Bodennebel + Lichtschaechte entlang der Sonne
   vec3 W=(vmi*vec4(P,1.)).xyz;vec3 ro=camP,rd=W-ro;float len=min(length(rd),90.);rd=normalize(rd);
   vec3 s1=normalize(cross(sun,vec3(0.,1.,0.))),s2=cross(sun,s1);float ds=len/8.,acc=0.,shaft=0.,tr=1.;
   for(int i=0;i<8;i++){vec3 p=ro+rd*ds*(float(i)+rnd);
    float h=exp(-max(p.y,0.)*.34);float nz=n3(p*.22+vec3(fxT*.12,0.,fxT*.07));
    float dens=(.0034*h*(.35+1.3*nz))*fogAmt;
    float beam=smoothstep(.56,.82,n3(vec3(dot(p,s1)*.3,dot(p,s2)*.3,fxT*.1)))*smoothstep(-1.,6.,p.y)*(1.-smoothstep(16.,30.,p.y));
    acc+=dens*ds*tr;tr*=exp(-dens*ds);shaft+=beam*ds;}
   col=col*tr+vec3(.95,.76,.66)*acc;
   col+=vec3(1.,.72,.4)*shaft*.0036*(.55+.45*pow(max(dot(rd,sun),0.)+.3,2.))*fogAmt;
   gl_FragColor=vec4(col,1.);}`};
function makeFX(scene,cam,characters){
 const rt=new THREE.WebGLRenderTarget(1080,1920,{type:THREE.HalfFloatType,samples:FXQ.msaa});rt.depthTexture=new THREE.DepthTexture(1080,1920);
 const composer=new EffectComposer(renderer,rt);composer.setSize(1080,1920);
 composer.addPass(new RenderPass(scene,cam));
 const dp=new ShaderPass(DepthFX);const r0=dp.render.bind(dp);
 dp.render=(rn,wb,rb,dt,mask)=>{dp.uniforms.tDepth.value=rb.depthTexture;r0(rn,wb,rb,dt,mask)};
 if(FXQ.depth)composer.addPass(dp);
 composer.addPass(new UnrealBloomPass(new THREE.Vector2(1080,1920),.42,.6,.86));   // 11 Emissive Bloom
 composer.addPass(new OutputPass());                                               // 12 ACES Tone Mapping
 fxMaterials(scene,characters);
 const frame=t=>{FXT.value=t;const u=dp.uniforms;cam.updateMatrixWorld();u.ipm.value.copy(cam.projectionMatrixInverse);u.pm.value.copy(cam.projectionMatrix);u.vmi.value.copy(cam.matrixWorld);u.camP.value.copy(cam.position)};
 return{composer,render(t){frame(t);composer.render()}}}
// ---------- camera & overlays ----------
const cam=new THREE.PerspectiveCamera(48,1080/1920,.1,900);
const FXR=makeFX(town,cam,[hero.g,mia.g,mayor.g,lily.g,gary]);
mirror(130,17,HX,.16,1.5,town,.22); mirror(88,30,HMX,.14,5,town,.14);
function look(p,t,fov=48){cam.position.copy(p);cam.fov=fov;cam.updateProjectionMatrix();cam.lookAt(t)}
const $=id=>document.getElementById(id);
function hud(label,val,frac,col){$('hud').style.display='block';$('hl').textContent=label;$('hv').textContent=val;$('hv').style.color=col;$('fill').style.width=(cl(frac)*100)+'%';$('fill').style.background=col}
function proj(v){const p=v.clone().project(cam);return[(p.x*.5+.5)*1080,(-p.y*.5+.5)*1920]}
const Qd=[];function bubble(...a){Qd.push(()=>bubble_(...a))}function tag(...a){Qd.push(()=>tag_(...a))}
function bubble_(text,wp,u,rot=-4,dy=0){const b=$('bub');b.style.display='block';b.innerHTML=text;let[x,y]=proj(wp);x=cl(x,330,750);y=cl(y+dy,500,1040);
 const s=u<.18?.4+u/.18*.8:1.2-cl((u-.18)/.1)*.2;b.style.left=x+'px';b.style.top=y+'px';b.style.transform=`translate(-50%,-50%) rotate(${rot}deg) scale(${s})`}
function tag_(i,text,wp,col='#ffffff'){const e=$('tg'+i);e.style.display='block';e.textContent=text;e.style.color=col;const[x,y]=proj(wp);e.style.left=cl(x,120,960)+'px';e.style.top=cl(y,440,1500)+'px'}
const lx=$('lines').getContext('2d');
function speedLines(a,t){if(a<=0)return;lx.strokeStyle=`rgba(255,255,255,${a})`;seed=(Math.floor(t*30)%97)*131+11;for(let i=0;i<46;i++){const x=rnd()<.5?rnd()*300:780+rnd()*300,y=rnd()*1920,h=120+rnd()*360;lx.lineWidth=3+rnd()*6;lx.beginPath();lx.moveTo(x,y);lx.lineTo(x,y+h);lx.stroke()}}
function flash(c,a){$('flash').style.background=c;$('flash').style.opacity=cl(a)}
// ---------- captions ----------
const RED=/^(rain|raining|cloud|storm|lightning|umbrella|crush|lily|lily's|mia|gary|angry|no|bigger|first|like|dry|boom|zap)$/i;
const words=[];for(const l of T.lines)for(const w of l.words)words.push({s:w.w.replace(/[.,:!?]+$/,'').replace(/\.\.\.$/,''),a:w.s,b:w.e});
function caption(t){const el=$('cap');let w=null;for(let i=0;i<words.length;i++){const q=words[i],n=words[i+1];if(t>=q.a-.02&&t<Math.min(n?n.a:99,q.b+.28))w=q}
 if(!w){el.textContent='';return}el.textContent=w.s.toUpperCase();const u=t-w.a;el.style.transform=`scale(${u<.09?.7+u/.09*.42:1.12-cl((u-.09)/.07)*.12})`;el.style.color=RED.test(w.s)?'#ff2a3c':'#ffe81f';el.style.fontSize=(w.s.length>9?104:128)+'px'}
// ---------- timeline ----------
const IDS=['hook','a','b','c','d','e','f','g','h','i','j','l1','k','m','n','l2','o','p','q'];
const W=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)].s;
const S=id=>L[id].start;
const BACKCUT=T.total-.8;
const hand=(c,side,up=3.6,fwd=1.3)=>{const a=c.g.rotation.y,x=side*1.5;return c.g.position.clone().add(V(x*Math.cos(a)+fwd*Math.sin(a),up+c.body.position.y,-x*Math.sin(a)+fwd*Math.cos(a)))};
const P0=(c,dx,dy,dz)=>c.g.position.clone().add(V(dx,dy,dz));
const step=(c,w,amp=.75)=>{c.pose(Math.sin(w)*amp,-Math.sin(w)*amp,-Math.sin(w)*amp*.9,Math.sin(w)*amp*.9,.08);c.body.position.y=Math.abs(Math.sin(w))*.35};
const HK=[[S('c'),60],[S('d'),48],[S('e'),41],[S('f'),34],[S('g'),28],[S('i'),20],[S('j'),9],[S('k'),0]];
function hudVal(t){for(let i=1;i<HK.length;i++){const[a,va]=HK[i-1],[b,vb]=HK[i];if(t<=b)return va+(vb-va)*cl((t-a)/(b-a))}return 0}
function rain(c,t,amt,floor=0,spreadX=2){const{drops}=c.userData;const n=c.visible?Math.round(cl(amt)*drops.length):0;const h=c.position.y-.7-floor;
 drops.forEach((d,i)=>{d.visible=i<n;if(i>=n)return;const sp=1.6+hash(i,3)*.8;const u=(t*sp+hash(i,1))%1;d.position.set(c.position.x+(hash(i,2)-.5)*2*spreadX*c.scale.x,c.position.y-.7-u*h,c.position.z+(hash(i,4)-.5)*1.6*c.scale.z)})}
function cloud(c,pos,s=1,dark=0,t=0){c.visible=true;c.position.copy(pos);c.position.y+=Math.sin(t*3+pos.x)*.18;c.scale.setScalar(s);c.userData.m.color.setHex(0x9aa3b8).lerp(new THREE.Color(0x3a3d52),dark)}
function zap(x,y,z){bolt.visible=true;bolt.position.set(x,y,z)}
const Hx=HX,M0=HMX;
window.renderFrame=function(t0){
 const t=t0>=BACKCUT?.05+(t0-BACKCUT):t0;
 for(const i of['hud','bub','end','tg0','tg1','hook'])$(i).style.display='none';lx.clearRect(0,0,1080,1920);flash('#fff',0);
 const seg=(a,b)=>cl((t-a)/(b-a));let shake=0;
 for(const c of[hero,mia,mayor,lily]){c.rest();c.g.rotation.set(0,0,0);c.g.visible=false;c.body.position.y=0;c.g.scale.setScalar(1);c.body.scale.setScalar(1)}
 gary.visible=false;gary.scale.setScalar(.72);for(const c of[cH,cL,cM])c.visible=false;umb.visible=blow.visible=bolt.visible=false;umb.rotation.set(0,0,0);umb.scale.setScalar(.8);mCrown.visible=true;hearts.forEach(h=>h.visible=false);
 let cp=V(Hx,7,26),target=V(Hx,5.2,3),fov=50,rH=0,rL=0,rM=0,rHf=0;
 const sh=(c,x,z,ry,face)=>{c.g.visible=true;c.g.position.set(x,0,z);c.g.rotation.y=ry;c.set(face)};
 const hc=(dy=0,s=1,dark=0)=>cloud(cH,P0(hero,0,9.1+dy,0),s,dark,t);
 const holdUmb=(c=lily)=>{c.aL.rotation.set(-1.7,0,.25);c.g.updateMatrixWorld(true);umb.visible=true;umb.position.copy(hand(c,-1,3.9,1.2));umb.rotation.z=-.12};
 const cam_=(x,y,d,tx,ty,f=50,z=4)=>{cp=V(x,y,z+d);target=V(tx,ty,z);fov=f};
 const lilyDrip=()=>{cloud(cL,P0(lily,.3,6.75,.3),.42,.2,t);rL=.3};
 // ===== hook =====
 if(t<S('a')){const k=sm(seg(0,S('a')));
  sh(hero,Hx-2.6,4,.45,'worry');hero.pose(0,-.3,0,0,.1);hc(mix(2,0,sm(seg(0,.6))),1.05,.2);rH=.9;
  sh(lily,Hx+mix(5.2,3.4,k),4,-.6,'smile');step(lily,t*7,.4);holdUmb();
  cam_(Hx+.4,7.2,mix(29,25,k),Hx+.5,5.8,50);if(t>=W('hook',8))tag(0,'LILY',P0(lily,0,9.2,0),'#ff7ac8');
  if(t<3.4){$('hook').style.display='block';$('hook').style.transform=`rotate(-3deg) scale(${t<.14?1.15-t:1.01})`}}
 else if(t<S('b')){const k=sm(seg(S('a'),S('b')));sh(hero,Hx-2.6,4,.2,t<W('a',4)?'shock':'yell');hero.pose(0,-2.6,0,0,.3);hero.head.rotation.x=-.3;hc(0,1.15,.25);rH=1;
  cam_(Hx-2.6,mix(5.2,6.2,k),mix(17,21,k),Hx-2.6,6.6,48);if(t>=W('a',4))bubble('MY CLOUD?!',P0(hero,2.2,7.2,1),t-W('a',4),5,0)}
 else if(t<S('c')){const k=sm(seg(S('b'),W('b',3)));sh(hero,Hx-4,4,.9,'shock');hc(0,1,.25);rH=.8;
  sh(lily,Hx+mix(10,2.6,k),4,-1.0,'smile');if(k<1)step(lily,t*8,.5);holdUmb();lilyDrip();
  if(t<W('b',8))cam_(Hx+mix(.5,-.3,k),7,25,Hx+mix(.5,-.3,k),5.6);else{lily.set('worry');cam_(Hx+2.4,6,15,Hx+2.4,5.8,48);tag(0,'?',P0(lily,2.6,8,0),'#ffd21c')}
  if(t>=W('b',4)&&t<W('b',8))tag(0,'SAME OLD UMBRELLA',P0(lily,0,9.4,0),'#8cc4ff')}
 else if(t<S('d')){const k=sm(seg(S('c'),S('d')));sh(hero,Hx-2,4,.3,'shock');hero.pose(-.3,-.3,0,0,.9);hc(0,mix(1.1,1.6,k),mix(.3,.9,k));rH=1;shake=.06+.1*k;
  cam_(Hx-2,6.4,mix(23,18,k),Hx-2,6.6,50);if(t<S('c')+.5)flash('#ff2a3c',.35-(t-S('c'))*.6);if(t>=W('c',7)){zap(Hx+1,9.3,4.5);flash('#fff',.4-(t-W('c',7))*1.2)}}
 else if(t<S('e')){const b=W('d',9);sh(hero,Hx-3,4,.8,t<b?'worry':'shock');hc(0,1.3,.6);rH=1;
  sh(mia,Hx+2.6,4.6,-.8,Math.sin(t*20)>0&&t<W('d',4)?'yell':(t<b?'smile':'shock'));mia.pose(-.6,-1.2,0,0,.1);
  cam_(Hx-.4,6.8,24,Hx-.4,5.6);if(t<W('d',5))bubble('WHY ARE YOU WET?',P0(mia,-.6,8.6,0),t-S('d'),4,0);
  else if(t<b)bubble('JUST SWEATING!',P0(hero,1.4,7,1),t-W('d',5),-4,30);tag(0,'MIA',P0(mia,0,7.6,0),'#ff7ac8');
  if(t>=b){zap(hero.g.position.x+.3,8.6,4.6);shake=.3;flash('#fff',.75-(t-b)*1.6);hero.pose(-2.6,-2.6,-.4,.4,.8);hero.body.position.y=Math.abs(Math.sin(t*14))*.6;bubble('BOOM!',V(Hx+1,10,4),t-b,8,0)}}
 else if(t<S('f')){const c1=W('e',7);
  if(t<c1){const k=seg(S('e'),c1);sh(hero,Hx+mix(-10,8,k),4,1.5,'yell');step(hero,t*15);hc(.2,1.1,.6);cH.position.x-=1.8;rH=1;cam_(Hx+mix(-5,4,k),6.6,25,Hx+mix(-5,4,k),5.4);speedLines(.5,t)}
  else{const k=sm(seg(c1,S('f')));sh(hero,M0+1,-1.6,0,'worry');hero.g.position.y=.6;hero.pose(-.2,-.2,-1.55,-1.55,.1);hc(-.4,1.35,.5);rH=1;rHf=1.5;
   cam_(M0+1,7.4,mix(27,22,k),M0+1,5.4,50,-1);bubble('NOT THE COUCH!',P0(hero,0,11.6,1),t-W('e',9),-4,0)}}
 else if(t<S('g')){const bad=W('f',6),ang=W('f',10);sh(hero,M0-2.6,3,.3,t<bad?'smile':'shock');
  const mk=sm(seg(S('f'),S('f')+.9));sh(mayor,M0+mix(12,4.6,mk),4,-1.35,t<bad?'smile':'shock');if(mk<1)step(mayor,t*11,.6);else mayor.pose(-1.4,-1.4,0,0,.05);
  blow.visible=true;blow.position.copy(hand(mayor,0,3.4,1.8));blow.rotation.set(-.6,mayor.g.rotation.y,0);
  const gr=sm(seg(bad,ang+.4));hc(Math.sin(t*9)*.35*(t>bad?1:0),mix(1.1,1.75,gr),mix(.35,1,gr));cH.position.x+=Math.sin(t*14)*.4*(t>W('f',3)?1:0);rH=1;
  cam_(M0+.4,7,mix(26,23,gr),M0+.4,6);tag(0,'MAYOR',P0(mayor,0,8.2,0),'#ffd21c');if(t>=W('f',3)&&t<bad)bubble('VRRRRM!',P0(mayor,-2,8.4,1),t-W('f',3),6,-20);
  if(t>=bad&&t<ang)bubble('BAD IDEA',P0(hero,0,13,0),t-bad,-4,40);
  if(t>=ang){zap(M0+1,9,4);shake=.25;flash('#fff',.5-(t-ang)*1.3)}}
 else if(t<S('h')){const z=W('g',4),k=sm(seg(S('g'),z));sh(hero,M0-4.6,4,.8,t<z?'smile':'yell');hc(0,1.25,.8);rH=1;
  gary.visible=true;gary.position.set(M0+mix(18,4.2,k),0,-1.5);gary.rotation.y=-Math.PI/3;gary.userData.legs.forEach((l,j)=>l.rotation.x=k<1?Math.sin(t*12+j*Math.PI)*.45:0);
  if(t>=z){zap(M0+3.4,11.4,3);flash('#fff',.6-(t-z)*1.5);shake=.3;gary.position.y=Math.abs(Math.sin((t-z)*9))*1.4;gary.userData.trunk.rotation.x=-1.6}else gary.userData.trunk.rotation.x=-.3;
  if(t>=W('g',5)){const r=seg(W('g',5),S('h'));gary.position.x=M0+4.2-r*5;hero.g.position.x=M0-4.6-r*4;step(hero,t*15);hero.g.rotation.y=-1.4;cH.position.x=hero.g.position.x;speedLines(.4,t)}
  cam_(M0-.6,8,32,M0-.6,6);tag(0,'GARY',gary.position.clone().add(V(0,9.2,0)),'#ffffff');if(t>=z&&t<W('g',5))bubble('ZAP!',V(M0+1,12,2),t-z,-8,0)}
 else if(t<S('i')){const k=sm(seg(S('h'),S('i')));sh(hero,M0,4,0,t<W('h',8)?'worry':'angry');hc(.1,1.2,.8);rH=1;rHf=0;
  cam_(M0,6.2,mix(19,12.5,k),M0,mix(6,5.2,k),46);if(t>=W('h',8))bubble('TO HER FACE',P0(hero,0,7.6,1.4),t-W('h',8),-5,-10)}
 else if(t<S('j')){const slip=W('i',6),slide=W('i',8),k=seg(S('i'),slip),s2=sm(seg(slip,W('i',9)+.5));
  sh(hero,Hx+(t<slip?mix(-14,-4,k):mix(-4,1,s2)),4,1.4,t<slip?'yell':'shock');if(t<slip)step(hero,t*16);else{hero.body.rotation.x=-.9*sm(seg(slip,slip+.3))*(1-sm(seg(W('i',11),S('j'))));hero.pose(-2.8,-2.8,-.5,.5,.4)}
  hc(.2,1.15,.85);cH.position.x-=t<slip?1.6:.4;rH=1;
  sh(lily,Hx+4.4,4,-1.1,t<slip?'smile':'shock');holdUmb();lilyDrip();
  cam_(Hx+(t<slip?mix(-7,-1,k):mix(-1,1.8,s2)),6.6,25,Hx+(t<slip?mix(-7,-1,k):mix(-1,1.8,s2)),5.4);speedLines(t<W('i',11)?.5:0,t);
  if(t>=slide&&t<W('i',9))bubble('WHOOOA!',P0(hero,0,8,1),t-slide,-6,-20)}
 else if(t<S('l1')){const st=W('j',3),k=sm(seg(st,S('l1')));sh(hero,Hx-1.4,4,1.1,'worry');hero.pose(-1.2,-.1,0,0,.1);hc(0,1.2,.85);rH=1;
  sh(lily,Hx+2.4+k*2.6,4,-1.0,t<st?'smile':'worry');if(k>0&&k<1)step(lily,t*9,.35);holdUmb();lilyDrip();
  cam_(Hx+1,6.6,23,Hx+1,5.6);if(t<st)bubble('LILY, I...',P0(hero,0,7.6,1),t-S('j'),-4,-10);if(t>=W('j',4)){flash('#1238d8',.12)}}
 else if(t<S('k')){const k=sm(seg(S('l1'),S('k')));sh(lily,Hx+5,4,-.5,'worry');holdUmb();lilyDrip();rL=.5;
  cam_(Hx+4.4,6.2,mix(17,13.5,k),Hx+4.6,5.8,46);bubble("PLEASE DON'T SAY IT",P0(lily,-.4,9.6,0),t-S('l1'),-3,-30);tag(0,'LILY',P0(lily,-2.4,4.6,1),'#ff7ac8')}
 else if(t<S('m')){const ex=W('k',5),k=sm(seg(ex,ex+.6));sh(hero,Hx-1.4,4,.5,'worry');hero.pose(0,0,0,0,.1);hero.head.rotation.x=.3;hc(mix(-.4,.4,k),mix(1.1,1.9,k),1);rH=1;
  sh(lily,Hx+5,4,-.9,t<ex?'worry':'shock');holdUmb();lilyDrip();cam_(Hx+mix(-1.4,1.2,k),6.6,mix(17,28,k),Hx+mix(-1.4,1.2,k),6,50);
  if(t>=ex){zap(Hx-4,9.6,4.5);shake=.35;flash('#fff',.6-(t-ex)*1.2)}}
 else if(t<S('n')){const rip=W('m',3),k=seg(rip,S('n'));sh(hero,Hx-2.6,4,.9,'shock');hc(0,1.45,.9);rH=1;cH.position.x-=1;
  sh(lily,Hx+3,4,-.8,t<rip?'worry':'shock');if(t<rip){holdUmb();lilyDrip();umb.rotation.z+=Math.sin(t*30)*.15*seg(S('m'),rip)}else{lily.pose(-2.6,-2.6,0,0,.5);umb.visible=true;umb.position.set(Hx+1.8-k*9,3.9+Math.sin(k*2.6)*9,5.2);umb.rotation.z=-k*9;cloud(cL,P0(lily,.3,mix(6.75,8.6,sm(k*1.6)),0),mix(.42,1.2,sm(k*1.6)),.5,t);rL=sm(k*2)}
  cam_(Hx+.4,7,25,Hx+.4,6);speedLines(.6,t);shake=.05}
 else if(t<S('l2')){const big=W('n',8),k=sm(seg(S('n'),big+.5));sh(lily,Hx+3,4,-.6,'worry');cloud(cL,P0(lily,0,8.8,0),mix(1.2,1.75,k),mix(.4,.95,k),t);rL=1;
  sh(hero,Hx-3.4,4,.7,'shock');hc(-.4,1.1,.6);rH=.8;
  if(t<W('n',5))cam_(Hx+3,6.4,mix(17,20,seg(S('n'),W('n',5))),Hx+3,6.8,48);else cam_(Hx-.2,7,26,Hx-.2,6.4);
  if(t>=big){flash('#fff6d0',.45-(t-big)*1.1);tag(0,'HERS',P0(lily,0,11.6,0),'#ff7ac8');tag(1,'MINE',P0(hero,0,11.2,0),'#8cc4ff')}}
 else if(t<S('o')){const u=W('l2',5),k=sm(seg(S('l2'),S('o')));sh(lily,Hx+2.4,4,-.7,t<u?'worry':'smile');lily.pose(0,-.5,0,0,.1);cloud(cL,P0(lily,0,8.8,0),1.5,.6,t);rL=.8;
  sh(hero,Hx-2.8,4,.7,t<u?'worry':'shock');hc(0,1.2,.6);rH=.6;
  if(t<W('l2',3))cam_(Hx+2,6.4,mix(19,15,k*2),Hx+2,6,46);else if(t<u)cam_(Hx-.2,6.8,24,Hx-.2,5.8);else{lily.aL.rotation.set(-1.7,0,.25);umb.visible=true;umb.position.copy(hand(lily,-1,3.9,1.2));umb.rotation.z=-.12;cL.visible=false;cloud(cL,P0(lily,0,10.6,0),1.3,.6,t);cam_(Hx+1.4,6.6,20,Hx+1.4,5.8,48);tag(0,'YOUR UMBRELLA',P0(lily,.6,9.4,1),'#ffd21c')}}
 else if(t<S('p')){const l=W('o',3),c=sm(seg(S('o'),l));sh(hero,Hx-2.8+1.4*c,4,1.0,'yell');sh(lily,Hx+2.4-1.0*sm(seg(l,l+.6)),4,-1.0,t<l?'shock':'smile');
  hc(0,1.1,.4);rH=.5;cloud(cL,P0(lily,0,9,0),1.2,.4,t);rL=.5;if(t>=l){hero.set('smile');lily.head.rotation.z=-.15}
  cam_(Hx,6.6,mix(22,19,seg(S('o'),S('p'))),Hx,5.8);if(t<l)bubble('I LIKE YOU!',P0(hero,0,9.6,1),t-S('o'),-5,-20);else bubble('I LIKED YOU FIRST',P0(lily,-.6,9.8,1),t-l,4,-30)}
 else if(t<S('q')){const k=sm(seg(S('p'),W('p',2)+.6));sh(hero,Hx-1.4,4,.55,'smile');sh(lily,Hx+1.4,4,-.55,'smile');hero.pose(0,-.9,0,0,.1);lily.pose(-.9,0,0,0,.1);
  if(k<1){hc(k*2,1-k,.1);cloud(cL,P0(lily,0,9+k*2,0),1-k,.1,t)}
  cam_(Hx,6.4,mix(21,18,seg(S('p'),S('q'))),Hx,5.4,48)}
 else{const m=W('q',4),k=sm(seg(S('q'),m));sh(hero,Hx-4.4,4,.6,'shock');sh(lily,Hx-1.8,4,-.2,'shock');hero.pose(0,-.9,0,0,.1);lily.pose(-.9,0,0,0,.1);
  sh(mia,Hx+mix(12,3.6,k),4,-.7,'worry');if(k<1)step(mia,t*9,.5);
  cloud(cM,P0(mia,0,9,0),mix(.3,1.3,sm(seg(W('q',2),W('q',6)))),.5,t);rM=1;
  if(t<W('q',8))cam_(Hx+mix(-2,0,k),6.8,27,Hx+mix(-2,0,k),5.8);else cam_(Hx+3.4,6.4,17,Hx+3.4,6.2,48);
  tag(0,'MIA',P0(mia,0,7.3,1),'#ff7ac8');if(t>=W('q',8)){$('end').style.display='block'}}
 if(t>=S('c')&&t<S('m')&&t0<BACKCUT){const v=hudVal(t);hud('STORM IN',Math.ceil(v)+'s',v/60,v>20?'#2bff7a':'#ff2a3c')}
 rain(cH,t,rH,rHf);rain(cL,t,rL,0,cL.scale.x<.6?3.2:2);rain(cM,t,rM);
 for(const e of HE){const u=(t-e.t0)/e.dur;if(u<0||u>1)continue;for(let k=0;k<e.n;k++){const m=hearts[e.b+k],ph=hash(k,e.b),uu=cl(u-ph*.35);if(uu<=0)continue;m.visible=true;m.position.set(e.x+(hash(k,7)-.5)*e.spread*2+Math.sin(uu*6+k)*.4,e.y+uu*7+hash(k,3)*2,e.z+(hash(k,5)-.5)*2);const s=(.7+hash(k,9)*.7)*Math.sin(Math.min(1,uu*3)*Math.PI/2)*(1-cl((uu-.75)/.25));m.scale.setScalar(Math.max(.01,s))}}
 {const LS=IDS.map(i=>L[i].start),li=LS.filter(x=>x<=t).length,u=t-LS[Math.max(li-1,0)],k=Math.max(0,Math.floor(u/1.2+1e-6)+li*2);
  const M=[[1,0,0],[.62,0,-.3],[.8,.5,0],[.55,-.45,-.8],[.7,.05,1.1],[.9,-.6,.3]][k%6];
  const d=cp.clone().sub(target);let len=Math.max(d.length()*M[0],13);const ang=Math.atan2(d.x,d.z)+M[1];const hz=Math.hypot(d.x,d.z)||1;const ratio=len/d.length();
  const hd=hz*ratio;cp=V(target.x+Math.sin(ang)*hd,cp.y*Math.max(ratio,.8)+M[2],target.z+Math.cos(ang)*hd);fov=fov*(M[0]<.7?.92:1)}
 look(cp,target,fov);cam.updateMatrixWorld();hearts.forEach(m=>{if(m.visible)m.quaternion.copy(cam.quaternion)});Qd.splice(0).forEach(f=>f());
 caption(t0>=BACKCUT?-1:t0);
 if(shake){cam.position.x+=Math.sin(t*97)*shake*.55;cam.position.y+=Math.sin(t*83+1)*shake*.55;cam.rotation.z+=Math.sin(t*61)*shake*.025}
 const sun=town.userData.sun;sun.target.position.set(cam.position.x,0,target.z);sun.position.copy(sun.target.position).add(V(40,50,30));
 [cH,cL,cM].forEach((c,i)=>fxWater(town,i,c.position.x,c.visible?Math.min(c.position.z+.3,7):0,c.visible?(1.7+i*.05)*c.scale.x*cl(.35+t*.04,0,1.25):0));
 FXR.render(t)}
addHearts(W('o',3),Hx,6,5,16,3,3);addHearts(S('p')+.6,Hx,5,5,22,3.5,3);
window.dbg=()=>1;window.ready=true;
