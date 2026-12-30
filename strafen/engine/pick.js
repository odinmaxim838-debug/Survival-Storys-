const m=require('./model_chars');const {THREE,mat,M,at,rb,cyl,sph,canvas}=m;const kk=require('./kit');const {h,cl,lerp,p01,eo,eio,back}=kk;const hud=require('./hud');
const W=1080,H=1920;const B=60/77;const STOP=20.0,BACK=26.12;
const R=new THREE.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=THREE.BasicShadowMap;R.outputColorSpace=THREE.LinearSRGBColorSpace;R.autoClear=true;
const RT=new THREE.WebGLRenderTarget(W,H,{count:2,type:THREE.HalfFloatType,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter});
const cam=new THREE.PerspectiveCamera(30,W/H,.05,60);
const post=new THREE.ShaderMaterial({uniforms:{c:{value:RT.textures[0]},n:{value:RT.textures[1]},grey:{value:0},vig:{value:.4},T:{value:0},fl:{value:0},dark:{value:0}},vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`precision highp float;uniform sampler2D c,n;uniform float grey,vig,T,fl,dark;
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
void main(){ivec2 q=ivec2(gl_FragCoord.xy);ivec2 mxx=ivec2(${W-1},${H-1});vec4 a=texelFetch(c,q,0),g=texelFetch(n,q,0);float e=0.;
 for(int i=0;i<12;i++){float an=float(i)*.5235988;float r=i%2==0?2.9:1.7;ivec2 o=clamp(q+ivec2(floor(vec2(cos(an),sin(an))*r+.5)),ivec2(0),mxx);vec4 k=texelFetch(n,o,0);float d=(k.z-g.z)/max(.2,min(k.z,g.z));float nz=sqrt(max(0.,1.-dot(g.xy,g.xy)));float z=step(.03+.05*(1.-nz),abs(d))*.9;z=max(z,step(.5,abs(k.w-g.w)));vec2 dn=k.xy-g.xy;z=max(z,smoothstep(.42,.75,length(dn))*.85);e+=z;}
 e=smoothstep(1.2,4.6,e);
 float tone=a.a;vec2 fc=gl_FragCoord.xy;float per=9.2;float wob=ns(fc*.03+floor(T*7.))*1.6;float s=abs(fract((fc.x*.72-fc.y*.72+wob)/per)-.5)*2.;float w=(1.-tone)*.74;float ht=tone>.97?0.:1.-smoothstep(w-.16,w+.16,s+.02);
 vec3 col=a.rgb*mix(.80,1.,smoothstep(.15,.8,tone));
 float keep=step(1000.,g.w);float l=dot(col,vec3(.35,.5,.15));vec3 gr=vec3(.43,.41,.46)*l*1.6+vec3(.015,.01,.03);col=mix(col,mix(gr,col,keep),grey);
 vec3 ink=vec3(.085,.06,.065);col=mix(col,ink,ht*.88);col=mix(col,ink,e);
 float gn=ns(fc*.55)*.5+ns(fc*.09)*.5;col*=.955+.09*gn;col+=(hs(fc+floor(T*12.))-.5)*.028;
 vec2 u=(fc/vec2(${W}.,${H}.)-vec2(.5,.54))*vec2(1.,1.15);float v=smoothstep(.28,.80,length(u));float dh=1.-smoothstep(v*vig*.7-.1,v*vig*.7+.1,s);col=mix(col,ink,v*vig*.72);col*=1.-dark;
 col=mix(col,vec3(1.),fl);gl_FragColor=vec4(col,1.);}`,depthTest:false,depthWrite:false});
const qs=new THREE.Scene();qs.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),post));const qc=new THREE.Camera();
function light(sc,x,y,z,s,tx=0,ty=.9,tz=0){const L=new THREE.DirectionalLight(0xffffff,1);L.position.set(x,y,z);L.target.position.set(tx,ty,tz);L.castShadow=true;L.shadow.mapSize.set(2048,2048);Object.assign(L.shadow.camera,{left:-s,right:s,top:s,bottom:-s,near:.1,far:20});L.shadow.bias=-.0015;L.shadow.normalBias=.012;sc.add(L,L.target);return L}
const blue='#7fd0ea';const dg=m.dropG();const drp=(s)=>{const x=M(dg,mat(blue),false);x.scale.setScalar(s);return x};
// === RAUM
const CH=require('./chars');m.setC({});
const S1=new THREE.Scene();light(S1,-2.6,4.2,4.4,2.6);const man=m.seated();const ch=m.chair();S1.add(ch,man);
const wall=canvas(2048,2048,c=>{c.fillStyle='#e7e3ca';c.fillRect(0,0,2048,2048);c.lineCap='round';c.scale(2,2);for(let j=0;j<8;j++)for(let i=-1;i<5;i++){const x=i*256+(j%2)*128,y=j*128;c.fillStyle=`rgba(${h(i*9+j)>.5?'120,110,70':'255,255,240'},${.03+h(i+j*7)*.07})`;c.fillRect(x+4,y+4,248,120);c.strokeStyle='#5c5a4a';c.lineWidth=3.2;c.strokeRect(x,y,256,128);c.strokeStyle='rgba(23,17,15,.65)';c.lineWidth=1.8;for(let q=0;q<30;q++){c.beginPath();c.moveTo(x+250-q*2-(q>14?0:0),y+124);c.moveTo(x+12+q*8,y+122);c.lineTo(x+18+q*8,y+114-(h(q+i)*6));c.stroke()}if(h(i*3+j*5)>.8){c.lineWidth=2.2;c.beginPath();c.moveTo(x+60,y+20);c.lineTo(x+90,y+50);c.lineTo(x+78,y+76);c.lineTo(x+112,y+100);c.stroke()}}});
wall.wrapS=wall.wrapT=THREE.RepeatWrapping;wall.repeat.set(2,2);S1.add(at(M(new THREE.PlaneGeometry(7,7),mat('#fff',{map:wall}),false),0,2.6,-.95));
const teal=mat('#3f8f86');S1.add(at(M(rb(7,.07,.05,.01),teal),0,.86,-.92));S1.add(at(M(rb(7,.2,.06,.01),mat('#8d8a78')),0,.1,-.92));
const flo=canvas(1024,1024,c=>{c.fillStyle='#d0a56f';c.fillRect(0,0,1024,1024);for(let i=0;i<8;i++){c.fillStyle=`rgba(90,50,10,${h(i)*.13})`;c.fillRect(i*128,0,128,1024);c.strokeStyle='#2a1c12';c.lineWidth=6;c.beginPath();c.moveTo(i*128,0);c.lineTo(i*128,1024);c.stroke();c.lineWidth=2.4;for(let q=0;q<5;q++){const y=h(i*7+q)*1024,x=i*128+20+h(q+i)*80;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+6,y+60,x,y+130);c.stroke()}}});flo.wrapS=flo.wrapT=THREE.RepeatWrapping;flo.repeat.set(3,3);S1.add(at(M(new THREE.PlaneGeometry(7,7),mat('#fff',{map:flo}),false),0,0,2,-Math.PI/2));
const steel=mat('#9aa3a4'),brs=mat('#c98f3a'),red=mat('#b8352f');const TX=0,TZ=.09,TY=2.42;S1.add(at(M(cyl(.045,.045,3),steel),TX,TY+1.72,TZ));S1.add(at(M(cyl(.066,.066,.06),brs),TX,TY+.24,TZ));S1.add(at(M(cyl(.058,.058,.13),brs),TX,TY+.15,TZ));S1.add(at(M(cyl(.056,.034,.1),brs),TX,TY+.04,TZ));S1.add(at(M(cyl(.036,.036,.02),brs),TX,TY-.02,TZ));
const vent=new THREE.Group();vent.position.set(TX,TY+.15,TZ+.05);const vg=new THREE.Group();vent.add(vg);vg.add(at(M(cyl(.016,.016,.08),brs),0,0,.03,Math.PI/2));vg.add(at(M(rb(.26,.036,.028,.014),red),0,0,.075));vg.add(at(M(rb(.036,.26,.028,.014),red),0,0,.075));vg.add(at(M(sph(.026),brs),0,0,.09));S1.add(vent);
const glove=new THREE.Group();{const gm=mat('#3a3540'),sl=mat('#26222c');const f=p=>{const Sx=m.S;let d=Sx.ell(p,[.05,0,0],[.075,.055,.05]);for(let i=0;i<4;i++){const y=-.045+i*.03;d=Sx.u(d,Sx.cap(p,[.0,y,.03],[-.055,y*.9,.045],.0185),.012);d=Sx.u(d,Sx.cap(p,[-.055,y*.9,.045],[-.07,y*.9,-.0],.0175),.01)}return Sx.u(d,Sx.cap(p,[.03,.05,.02],[-.03,.06,-.02],.02),.015)};glove.add(M(m.mesh(f,[-.12,-.1,-.09],[.15,.11,.1],.008),gm));glove.add(at(M(cyl(.062,.07,.06),gm),.14,.01,0,0,0,Math.PI/2));glove.add(at(M(cyl(.075,.1,.9),sl),.58,.07,.02,0,0,Math.PI/2+.12))}S1.add(glove);
const fd=drp(.024);S1.add(fd);const hang=drp(.02);S1.add(hang);const spl=[];for(let i=0;i<14;i++){const d=drp(.01);S1.add(d);spl.push(d)}
// Ringe auf der Stirn, Schweiß
const rings=[];for(const r of[.022,.045,.068]){const t=M(new THREE.TorusGeometry(r,.0042,8,40),mat('#d42a3c',{flat:1}),false);man.u.hd.parent.add(t);rings.push(t)}
const ray=new THREE.Raycaster();const sw=[];S1.updateMatrixWorld(true);{const P=[[-.34,.55],[.1,.72],[.38,.5],[-.05,.5],[-.5,.1],[.52,-.05],[.34,-.42],[-.4,-.45],[.2,.62]];for(const [x,y] of P){const hd=man.u.hd;ray.set(new THREE.Vector3(x,y,3).applyMatrix4(hd.matrixWorld),new THREE.Vector3(0,0,-1));const i=ray.intersectObject(hd.u.H)[0];if(!i)continue;const p=hd.worldToLocal(i.point.clone());const d=drp(.05);d.scale.set(.04,.045,.03);d.position.copy(p);d.position.z+=.01;hd.add(d);sw.push(d)}}
let FH;{const hd=man.u.hd;ray.set(new THREE.Vector3(0,.66,4).applyMatrix4(hd.matrixWorld),new THREE.Vector3(0,0,-1));const i=ray.intersectObject(hd.u.H)[0];FH=hd.worldToLocal(i.point.clone())}
// === GARTEN
const S2=new THREE.Scene();light(S2,-2.4,4,3.4,2.4,0,.5,0);S2.background=null;const sky=M(new THREE.PlaneGeometry(30,20),mat('#bfe4dc',{flat:1}),false);S2.add(at(sky,0,4,-8));const hill=M(sph(1),mat('#8fbf62'),false);hill.scale.set(7,1.5,2);S2.add(at(hill,-3,-.4,-6));const hill2=M(sph(1),mat('#7fb158'),false);hill2.scale.set(6,1.1,2);S2.add(at(hill2,4,-.3,-5.4));
S2.add(at(M(new THREE.PlaneGeometry(24,18),mat('#a9cf62'),false),0,0,0,-Math.PI/2));
{const bl=[],fl1=[],fl2=[];for(let i=0;i<230;i++){const x=(h(i)-.5)*4.4,z=-2.6+h(i+400)*4.6;if(Math.abs(x+.18)<.4&&Math.abs(z)<.42)continue;for(let k=-1;k<2;k++){const g=new THREE.ConeGeometry(.012,.09+h(i+k)*.05,4);g.translate(0,.045,0);g.rotateZ(-k*.42);g.translate(x+k*.012,0,z);bl.push(g)}if(i%6===0){const y=.12;for(let k=0;k<7;k++){const g=new THREE.SphereGeometry(.018,8,6);g.scale(1,.5,1);g.translate(x+.05+Math.cos(k*.9)*.03,y,z+Math.sin(k*.9)*.03);fl1.push(g)}const g=new THREE.SphereGeometry(.016,8,6);g.translate(x+.05,y+.008,z);fl2.push(g)}}
S2.add(M(m.mergeGeometries(bl),mat('#5f8f38')),M(m.mergeGeometries(fl1),mat('#fffaf0')),M(m.mergeGeometries(fl2),mat('#f0b92e')))}
{const wd=mat('#f0d9a2');for(let i=0;i<16;i++)S2.add(at(M(rb(2.6,.2,.05,.008),wd),1.72,.13+i*.19,-1.0+0,.06));const tr=mat('#fbf3e2');S2.add(at(M(rb(.1,3.4,.12,.01),tr),.42,1.6,-.95));S2.add(at(M(rb(.72,1.62,.08,.01),tr),.92,.86,-.92));S2.add(at(M(rb(.58,1.5,.08,.01),mat('#c6503c')),.92,.82,-.885));for(const y of[.48,1.12])S2.add(at(M(rb(.4,.46,.04,.02),mat('#b04534')),.92,y,-.85));S2.add(at(M(sph(.035),mat('#e9bf4b')),.71,.8,-.82));S2.add(at(M(rb(.9,.1,.4,.01),mat('#c9b994')),.92,.05,-.72));
const fe=mat('#6f8f88');for(let i=0;i<14;i++){S2.add(at(M(rb(.1,.62,.03,.008),fe),-2.3+i*.19,.31,-1.7));}S2.add(at(M(rb(2.8,.05,.03,.005),fe),-1.05,.45,-1.73),at(M(rb(2.8,.05,.03,.005),fe),-1.05,.2,-1.73))}
const dog=m.dog();dog.position.set(-.18,0,0);dog.rotation.y=.16;S2.add(dog);
// === SPOT
const S3=new THREE.Scene();light(S3,-2.2,3.2,4,2.6,0,1,0);S3.add(at(M(new THREE.PlaneGeometry(20,20),mat('#120d18',{flat:1}),false),0,1,-3));S3.add(at(M(new THREE.CircleGeometry(1.25,60),mat('#e8e4ee'),false),.1,1.25,-2.9));S3.add(at(M(new THREE.PlaneGeometry(20,8),mat('#5a5264'),false),0,-.13,1,-Math.PI/2));const st=m.standing();S3.add(st);const spark=M(new THREE.ShapeGeometry((()=>{const s=new THREE.Shape();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?.09:.5;i?s.lineTo(Math.cos(a)*r,Math.sin(a)*r):s.moveTo(r,0)}return s})()),mat('#fffbe0',{flat:1,keep:1}),false);st.u.hd.add(spark);spark.position.set(.14,-.55,1.0);
// === TROPFEN GROSS
const S4=new THREE.Scene();light(S4,-2,3,4,2,0,0,0);const sb=canvas(1024,1024,c=>{c.translate(512,512);for(let i=0;i<24;i++){c.rotate(Math.PI/12);c.fillStyle=i%2?'#3f2a33':'#251922';c.beginPath();c.moveTo(0,0);c.lineTo(-100,-760);c.lineTo(100,-760);c.fill()}});const sbm=M(new THREE.PlaneGeometry(9,9),mat('#fff',{map:sb,flat:1}),false);S4.add(at(sbm,0,0,-1.5));const bd=drp(.42);S4.add(bd);const gl=M(sph(.05),mat('#ffffff',{flat:1}),false);gl.scale.set(.8,1.9,.4);S4.add(gl);
// ---- Takt
const beats=[];for(let i=0;i*B<STOP;i++)beats.push(i*B);for(let i=0;i<5;i++)beats.push(BACK+i*B);
const bt=t=>{let i=-1;for(let k=0;k<beats.length;k++)if(beats[k]<=t)i=k;if(i<0)return[9,0];return[t-beats[i],i]};
const HITS=beats.filter(b=>b>6.9);window.HITS=HITS;
let ENV=[];const tk=t=>cl(ENV[Math.round(t*30)]||0);
function set(px,py,pz,tx,ty,tz,f,roll=0,sh=0,t=0){cam.position.set(px+Math.sin(t*43)*sh,py+Math.cos(t*51)*sh,pz);cam.up.set(Math.sin(roll),Math.cos(roll),0);cam.lookAt(tx,ty,tz);cam.fov=f;cam.updateProjectionMatrix()}
function pose(t,o,amp=1){const [d,i]=bt(t);const on=t<STOP||t>=BACK;const k=on?Math.exp(-d*5.5)*amp:0;const sw2=on?Math.sin((t/B)*Math.PI)*amp:0;const u=man.u;u.hd.rotation.set(.0+k*.2+(o.nod||0),sw2*.13+(o.turn||0),(i%2?1:-1)*k*.1+(o.tilt||0));u.hd.position.set(sw2*.012,1.48-k*.022,.03+k*.01);u.up.rotation.set(k*.018,0,sw2*.018);u.up.scale.set(1+k*.012,1-k*.016,1+k*.012);u.feet.forEach((f,j)=>{f.rotation.x=on&&j===i%2?-.42*Math.max(0,1-d/.3)*0-.36*Math.pow(1-cl(d/B),1)*(d<.05?d/.05:1)*amp:0});m.face(u.hd,o)}
const TIP=new THREE.Vector3();
function water(t,{show=1,sweatOn=0,hangS=0,ring=0}={}){man.updateMatrixWorld(true);TIP.copy(FH);man.u.hd.localToWorld(TIP);let nx=HITS.find(x=>x>t),last=-9;for(const x of HITS)if(x<=t)last=x;const flowing=t<STOP||t>=BACK-.32;
 fd.visible=false;if(show&&flowing&&nx&&nx-t<.36){const u=1-(nx-t)/.36;fd.visible=true;fd.position.set(TX+(TIP.x-TX)*u,lerp(TY-.06,TIP.y+.02,u*u),lerp(TZ,TIP.z,u));fd.scale.set(.019,.024+.006*u,.019)}
 const a=t-last;spl.forEach((s,i)=>{s.visible=show&&a>=0&&a<.42;if(s.visible){const an=i/14*6.283+h(i)*.4,v=.45+h(i+3)*.5,up=.55+h(i+8)*.6;s.position.set(TIP.x+Math.cos(an)*v*a*.62,TIP.y+up*a-2.6*a*a,TIP.z+.02+Math.sin(an)*v*a*.45+a*.12);const q=(1-a/.42)*(.009+h(i)*.007);s.scale.set(q,q*1.15,q)}});
 hang.visible=hangS>0;hang.position.set(TX,TY-.045-hangS*.016,TZ);hang.scale.set(.018*hangS,(.018+.006*hangS)*hangS,.018*hangS);
 sw.forEach((s,i)=>{s.visible=i<sweatOn});rings.forEach((r,i)=>{r.visible=ring>i*.2;r.position.set(0,1.48+FH.y*.2+.002,.03+FH.z*.2+.012-i*.003);r.scale.setScalar(back(cl((ring-i*.2)/.35)))})}
const cv=document.getElementById('cv'),c2=cv.getContext('2d');
window.draw=t=>{let sc=S1,g=0,vig=.35,fl=0,hd=null,dark=0;const [bd_,bi]=bt(t);const K=bd_<.14&&(t<STOP||t>=BACK)?(1-bd_/.14):0;const imp=t>=7.01?K:0;glove.visible=false;vg.rotation.z=t<5.65?0:lerp(0,-2.6,eio(p01(t,5.65,6.15)));if(t>19.2)vg.rotation.z=lerp(-2.6,0,eio(p01(t,19.3,19.98)));
 const D={};const bl=t%2.7<.1?1:0;
 if(t<2.2){sc=S2;const rn=t>=.47;g=rn?1:0;vig=rn?.75:.2;if(rn&&t<.6)fl=.85*(1-p01(t,.47,.6));const u=dog.u;const k=Math.exp(-bd_*5);u.hd.rotation.set(rn?.16+k*.05:-.05+Math.sin(t*9)*.03,rn?Math.sin(t*40)*.02:.05,rn?.05:Math.sin(t*7)*.07);u.tn.visible=!rn;u.tail.rotation.z=rn?-.9:Math.sin(t*24)*.4;u.ears.forEach((e,i)=>e.rotation.z=(i?1:-1)*(rn?-.12:.12+Math.sin(t*12)*.06));u.br.forEach((b,i)=>{const q=i?1:-1;b.rotation.z=Math.PI/2+(rn?-q*.48:q*.1)});
  if(t<1.2)set(-.25,.75,3.0-t*.18,.0,.6,0,33,0,rn&&t<.8?.012:0,t);else set(-.32,.66,1.75-(t-1.2)*.14,-.17,.62,.05,33,.03,.002,t)}
 else if(t<3.7){sc=S3;g=1;vig=.5;const k=Math.exp(-bd_*5.5);st.u.hd.rotation.set(k*.12,Math.sin(t/B*Math.PI)*.1,(bi%2?1:-1)*k*.07);m.face(st.u.hd,{mood:'smug',look:[.05,0]});spark.visible=t>3.0&&t<3.5;const ss=Math.sin(p01(t,3.0,3.5)*Math.PI);spark.scale.setScalar(ss*.9);spark.rotation.z=t*2;
  if(t<2.95)set(.2,.85,6.0-(t-2.2)*.3,.1,1.12,0,30,0,0,t);else set(.12,1.4,2.5-(t-2.95)*.25,.05,1.42,0,30,-.03,0,t)}
 else if(t<4.5){pose(t,{mood:'smug'});water(t,{show:0});set(-.95,1.1,1.75-(t-3.7)*.1,-.3,.82,.2,28,.05,t>4.0&&t<4.2?.012:.001,t)}
 else if(t<5.5){pose(t,{mood:'smug',look:[.2,0],blink:t>5.1&&t<5.2?1:0});water(t,{show:0});const u=eo(p01(t,4.5,5.4));set(lerp(-.2,.15,u),lerp(1.35,1.3,u),lerp(3.6,5.4,u),0,lerp(1.2,1.2,u),0,31,0,0,t)}
 else if(t<6.23){pose(t,{mood:'smug'});glove.visible=true;const u=p01(t,5.65,6.15);glove.position.set(TX+.13*Math.cos(eio(u)*1.0),TY+.15-.12*Math.sin(eio(u)*1.0),TZ+.11);glove.rotation.z=-eio(u)*.8;water(t,{show:0,hangS:p01(t,5.95,6.23)});set(-.35,TY+.05,1.5,0,TY+.08,TZ,30,0,.001,t);vig=.5}
 else if(t<7.01||(t>=25.74&&t<BACK)){sc=S4;const u=t<7.01?p01(t,6.23,7.01):p01(t,25.74,BACK);sbm.rotation.z=t*.5;const s=t<7.01?.42:.42+u*.25;bd.scale.set(s*.94,s*(1.05+u*.1),s*.94);bd.position.set(0,Math.sin(t*18)*.02,0);bd.rotation.y=t;gl.position.set(-.17*s/.42,-.12*s/.42,.37*s/.42);set(0,.02,3.6,0,.08,0,30,0,0,t);vig=.6}
 else if(t<8.05){pose(t,{mood:'smug',look:[0,.75],blink:bd_<.12?1:0});water(t);set(-.12,1.66,1.75,0,1.51,.05,30,0,imp*.006,t)}
 else if(t<8.86){pose(t,{mood:'smug',look:[0,1]},.7);water(t,{ring:p01(t,8.1,8.7)*1.4});set(.12,1.68,1.05-(t-8.05)*.1,0,1.585,.05,30,.04,imp*.004,t)}
 else if(t<9.9){pose(t,{mood:'smug'});water(t);set(0,1.3,5.2,0,1.28,0,31,0,0,t)}
 else if(t<11.3){pose(t,{mood:'smug',talk:Math.max(.16,tk(t)),look:[.3,0],blink:bd_<.1?1:0});water(t);set(-.28,1.5,2.5-(t-9.9)*.08,0,1.38,0,30,0,imp*.005,t);hd=['MINUTE 1',.06,0]}
 else if(t<12.5){pose(t,{mood:'smug',talk:tk(t),look:[-.35,0],blink:bd_<.1?1:0});water(t);set(.3,1.46,1.95-(t-11.3)*.06,0,1.42,0,30,.05,imp*.005,t);hd=['MINUTE 1',.08,1]}
 else if(t<13.75){pose(t,{mood:'shiver',look:[0,1]},.8);water(t,{sweatOn:4});set(.5,1.35,5.0-(t-12.5)*.15,0,1.25,0,31,0,0,t);vig=.55}
 else if(t<15.25){pose(t,{mood:'shiver',look:[0,1],blink:bd_<.12?1:0},1.05);water(t,{sweatOn:5});set(-.55,1.42,2.35,0,1.38,0,30,-.05,imp*.006,t);vig=.6;hd=['STUNDE 1',.3,4]}
 else if(t<17.14){pose(t,{mood:'shock',talk:tk(t),look:[Math.sin(t*7)*.5,.3],blink:bd_<.1?1:0},1.15);water(t,{sweatOn:7});set(.22,1.5,1.95-(t-15.25)*.08,0,1.42,0,30,.03,imp*.007,t);vig=.7;hd=['STUNDE 1',.36,5,411]}
 else if(t<18.75){pose(t,{mood:'shock',talk:tk(t),look:[Math.sin(t*13)*.7,.1],blink:bd_<.1?1:0},1.3);water(t,{sweatOn:9});set(-.2,1.4,1.5-(t-17.14)*.08,0,1.37,0,30,-.07,.0015+imp*.007,t);vig=.85;hd=['STUNDE 1',.42,7,412]}
 else if(t<20.3){pose(t,{mood:'shock'});glove.visible=true;const u=1-eio(p01(t,19.3,19.98));glove.position.set(TX+.13*Math.cos(u),TY+.15-.12*Math.sin(u),TZ+.11);glove.rotation.z=-u*.8;water(t,{hangS:.5+p01(t,19.5,20.2)*.5});set(.3,TY-.02,1.45,0,TY+.06,TZ,30,0,.001,t);vig=.7;hd=['STUNDE 1',.45,7]}
 else if(t<21.45){pose(t,{mood:'shock'});water(t,{hangS:1+Math.sin(t*34)*.03});set(-.12,TY-.16,.62-(t-20.3)*.08,0,TY-.03,TZ,30,0,0,t);vig=.95;hd=['STUNDE 1',.47,7]}
 else if(t<22.45){pose(t,{mood:'shiver',look:[0,1],nod:-.12});water(t,{sweatOn:7,hangS:1});set(-.4,1.15,4.6-(t-21.45)*.2,0,1.42,0,32,0,0,t);vig=.95;hd=['STUNDE 1',.49,8]}
 else if(t<23.6){pose(t,{mood:'shock',look:[0,1],nod:-.1});water(t,{sweatOn:9,hangS:1});set(0,1.42,1.25-(t-22.45)*.1,0,1.5,.05,30,.03,.0015,t);vig=1;hd=['STUNDE 1',.5,9]}
 else if(t<25.74){pose(t,{mood:'shock',talk:tk(t)*.7,look:[Math.sin(t*8)*.6,.8],nod:-.06,tilt:Math.sin(t*2.2)*.05});water(t,{sweatOn:9,hangS:1});const u=eio(p01(t,23.6,25.74));set(lerp(.35,.1,u),1.4,lerp(2.1,1.35,u),0,1.43,0,30,Math.sin(t*2)*.03,.002,t);vig=1.05;hd=['STUNDE 1',.52,9]}
 else{pose(t,{mood:'scream',talk:.75+.25*Math.exp(-bd_*6),look:[0,.1]},1.6);water(t,{sweatOn:9});if(t<26.22)fl=.8*(1-p01(t,BACK,26.22));const w=t>=BACK+2*B;if(w)set(.35,1.35,3.4-(t-27.7)*.12,0,1.28,0,31,Math.sin(t/B*Math.PI)*.05,K*.012,t);else set(0,1.45,1.8-(t-BACK)*.05,0,1.41,0,30,0,K*.014,t);vig=.85;hd=['STUNDE 1',.53,10];}
 const P=post.uniforms;P.grey.value=g;P.vig.value=vig;P.T.value=t;P.fl.value=fl;P.dark.value=dark;
 R.setRenderTarget(RT);R.setClearColor(0x000000,1);R.render(sc,cam);R.setRenderTarget(null);R.render(qs,qc);
 c2.globalAlpha=1;c2.drawImage(R.domElement,0,0);
 if(sc===S2&&g){c2.save();c2.strokeStyle='#dff2f8';c2.lineCap='round';for(let i=0;i<190;i++){const v=((h(i)+t*(2.1+h(i+9)*.9))%1),z=.5+h(i+77);const x=-60+h(i+200)*1300-v*170,y=-250+v*2400;c2.lineWidth=2.5+z*4;c2.globalAlpha=.35+z*.35;c2.beginPath();c2.moveTo(x,y);c2.lineTo(x-9*z,y+95*z);c2.stroke()}c2.restore()}
 if(t>=8.86&&t<9.9)hud.big(c2,t,8.88,'MINUTE 1',.04);if(t>=12.7&&t<13.75)hud.big(c2,t,12.72,'STUNDE 1',.28);
 if(hd){hud.clock(c2,190,300,1,hd[1],hd[0],t);const ks=1+K*.06;c2.save();c2.translate(890,290);c2.scale(ks,ks);c2.translate(-890,-290);hud.gauge(c2,890,290,hd[2],t);c2.restore();if(hd[3]){const n=hd[3],a=n===411?15.35:17.27,s=1+.35*(1-p01(t,a,a+.2));c2.save();c2.translate(540,300);c2.scale(s,s);kk.ink(c2,kk.rr(-128,-48,256,112,20),'#17110f',0);c2.textAlign='center';c2.textBaseline='middle';c2.fillStyle='#fff6df';c2.font='900 28px Montserrat';c2.fillText('TROPFEN',0,-22);c2.fillStyle='#ffd23e';c2.font='900 58px Montserrat';c2.fillText(String(n),0,28);c2.restore()}}
 hud.caption(c2,t)};
fetch('env.json').then(r=>r.json()).then(e=>{ENV=e;return document.fonts.load('900 60px Montserrat')}).then(()=>{window.READY=1});

const G=CH.map((c,i)=>{m.setC(c);const g=m.seated();g.visible=false;S1.add(g);return g});
window.pick=(i,o,cm,t)=>{man.visible=false;G.forEach((g,j)=>g.visible=j===i);[fd,hang,glove,...spl].forEach(x=>x.visible=false);const g=G[i];m.face(g.u.hd,o);g.u.hd.rotation.set(o.nod||0,o.turn||0,o.tilt||0);
 set(...cm,0,0,0);const P=post.uniforms;P.grey.value=0;P.vig.value=.4;P.T.value=1;P.fl.value=0;P.dark.value=0;R.setRenderTarget(RT);R.setClearColor(0,1);R.render(S1,cam);R.setRenderTarget(null);R.render(qs,qc);c2.drawImage(R.domElement,0,0);return cv.toDataURL('image/jpeg',.93).split(',')[1]};
