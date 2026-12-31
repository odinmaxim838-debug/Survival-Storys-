// ---------- Figur v3: Blockfigur mit Gelenken (Ellbogen, Knie), Haenden, Naehten, echter Kleidung ----------
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const WEAVE={};function weave(type){return WEAVE[type]||(WEAVE[type]=(()=>{const S=128,d=new Uint8Array(S*S*4),h=(x,y)=>{x=(x+S)%S;y=(y+S)%S;
  if(type=='denim'){const v=((x+y)%8)/8;return .5+.5*Math.sin(v*6.283)+.25*pr(x+y*S,1)}
  if(type=='knit'){const u=(x%16)/16-.5,v=((y+Math.abs(u)*22)%16)/16;return Math.sin(v*3.1416)*.9*(1-Math.pow(Math.abs(Math.abs(u)-.25)*3.4,2))}
  return .5+.25*Math.sin(x/4*3.1416)*(((y>>2)&1)?1:-1)+.25*Math.sin(y/4*3.1416)};
 for(let y=0;y<S;y++)for(let x=0;x<S;x++){const i=(y*S+x)*4;d[i]=128+(h(x-1,y)-h(x+1,y))*70;d[i+1]=128+(h(x,y-1)-h(x,y+1))*70;d[i+2]=230;d[i+3]=255}
 const t=new THREE.DataTexture(d,S,S);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,3);t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t})())}
const FAB_={};function fab(c,type='cloth'){const k=c+type;return FAB_[k]||(FAB_[k]=new THREE.MeshStandardMaterial({color:c,roughness:type=='satin'?.35:.78,normalMap:weave(type=='satin'?'cloth':type),normalScale:new THREE.Vector2(1,1).multiplyScalar({cloth:.3,denim:.5,knit:.95,satin:.12}[type])}))}
const FP={};function fabP(c,kind){const k=c+kind;return FP[k]||(FP[k]=(()=>{const m=fab(c).clone();m.userData={};m.color.set(0xffffff);const css=v=>'#'+new THREE.Color(v).getHexString();m.map=canvasTex(512,512,x=>{x.fillStyle=css(c);x.fillRect(0,0,512,512);if(kind=='plaid'){for(let i=0;i<4;i++){const p=i*128;x.fillStyle='rgba(20,8,20,.42)';x.fillRect(p+30,0,52,512);x.fillRect(0,p+30,512,52);x.fillStyle='rgba(255,240,210,.85)';x.fillRect(p+104,0,7,512);x.fillRect(0,p+104,512,7);x.fillStyle='rgba(255,200,60,.6)';x.fillRect(p+54,0,4,512);x.fillRect(0,p+54,512,4)}}else{x.fillStyle='#fff8ec';for(let i=0;i<4;i++)x.fillRect(0,i*128+30,512,52);x.fillStyle=css(0xe8323a);for(let i=0;i<4;i++)x.fillRect(0,i*128+82,512,14)}});return m})())}
const SHINY={};const shiny=(c,r=.28,m=0)=>SHINY[c+'_'+r+m]||(SHINY[c+'_'+r+m]=new THREE.MeshPhysicalMaterial({color:c,roughness:r,metalness:m,clearcoat:.6,clearcoatRoughness:.2}));
const GOLDM=()=>shiny(0xffc02a,.25,.3),STEEL=()=>shiny(0xc8d0dc,.25,.4);
// gerundeter Block, der verformt werden kann (Woelbung, Taille, Schuhform)
function blk(w,h,d,r,c,x,y,z,p,fn){const g=new RoundedBoxGeometry(w,h,d,4,Math.min(r,w/2-.001,h/2-.001,d/2-.001));if(fn){const q=g.attributes.position;for(let i=0;i<q.count;i++){const v=fn(q.getX(i),q.getY(i),q.getZ(i));q.setXYZ(i,...v)}}const m=new THREE.Mesh(g,_mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m}
function ext(pts,depth,c,x,y,z,p,bev=.02){const s=new THREE.Shape(pts.map(a=>new THREE.Vector2(...a)));const g=new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:bev>0,bevelSize:bev,bevelThickness:bev,bevelSegments:3,curveSegments:8});const m=new THREE.Mesh(g,_mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m}
const star=(r,k=.45,n=5)=>Array.from({length:n*2},(_,i)=>{const a=Math.PI/2+i*Math.PI/n,q=i%2?r*k:r;return[Math.cos(a)*q,Math.sin(a)*q]});
const seam=(pts,c,p,r=.013)=>tube(pts,r,c,p,Math.max(8,pts.length*4));
const btn=(x,y,z,c,p,r=.06)=>{const m=cyl(r,r,.04,c,x,y,z,p,16);m.rotation.x=Math.PI/2;return m};
// alles Starre je Gelenk zu wenigen Netzen zusammenfassen (schneller, gleiches Bild)
function bake(g){g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),by=new Map(),rm=[];const walk=o=>{for(const c of o.children){if(c.userData.joint||c.userData.keep)continue;if(c.isMesh){if(!by.has(c.material))by.set(c.material,[]);by.get(c.material).push(c);rm.push(c)}walk(c)}};walk(g);
 for(const[mat,ms]of by){const gs=ms.map(m=>{let q=m.geometry.clone();if(q.index)q=q.toNonIndexed();for(const k of Object.keys(q.attributes))if(!['position','normal','uv','color'].includes(k))q.deleteAttribute(k);if(!mat.vertexColors)q.deleteAttribute('color');const n=q.attributes.position.count;if(!q.attributes.uv)q.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(n*2),2));q.clearGroups();q.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,m.matrixWorld));return q});
  const G=mergeGeometries(gs);const M_=new THREE.Mesh(G,mat);M_.castShadow=M_.receiveShadow=true;g.add(M_)}rm.forEach(m=>m.removeFromParent())}
let AVN=0;
function avatar(o={}){OUTL=false;MATTE=true;RS=1;const A=_avatar(o);MATTE=false;return A}
function _avatar(o){const no=AVN++;const skin=o.skin??0xedbb8a,shirt=o.shirt??0x1238d8,pants=o.pants??0x20232e,hair=o.hair??0x17110f,fit=o.fit||(o.id=='hero'?'zip':o.id=='mayor'?'mayor':'tee');
 const sk=M(skin),skd=M(tn(skin,-.07)),dkS=tn(shirt,-.08),ltS=tn(shirt,.07);
 const type={zip:'cloth',mayor:'satin',tee:'cloth',hoodie:'cloth',knit:'knit',cardi:'knit',cop:'cloth',waiter:'cloth',plaid:'cloth',jacket:'denim'}[fit];const S1=fit=='plaid'||(fit=='tee'&&o.print==1)?fabP(shirt,fit):fab(shirt,type),S2=fab(dkS,type),P1=fab(pants,o.dress||['mayor','cop','waiter'].includes(fit)?'cloth':'denim'),P2=fab(tn(pants,-.06),'cloth'),stitch=M(tn(pants,.2));
 const J_=(p,x,y,z=0)=>{const g=group(p,x,y,z);g.userData.joint=1;return g};
 const g=new THREE.Group(),body=group(g);
 // --- Rumpf: Brust gewoelbt, Taille schmaler, Huefte eigenes Teil
 const open=['zip','mayor','cardi','jacket'].includes(fit);
 blk(2,1.62,1.02,.17,S1,0,3.2,0,body,(x,y,z)=>{const k=ss(-.8,.5,y);return[x*(.945+.055*k),y,z*(.95+.05*k)+(z>0?.05*Math.sin(cl((y+.8)/1.6)*3.14)*(1-x*x*.7):0)]});
 blk(1.9,.52,.98,.14,S1,0,2.3,0,body);
 // Stofffalten in der Taille
 if(fit!='zip')for(const[y,a,b,s]of[[2.5,-.92,-.35,1],[2.44,.92,.3,1],[2.62,.94,.55,1]])seam([[a,y+.05,.47],[(a+b)/2,y,.515],[b,y+.03,.51]],S2,body,.022);
 blk(1.92,.44,1,.12,P1,0,1.98,0,body);
 const collarY=4.0;
 cyl(.4,.44,.34,sk,0,4.06,0,body,24);// Hals
 // --- Arme mit Ellbogen und Hand
 const bare=['tee'].includes(fit);const arm=s=>{const p=J_(body,s*1.5,3.85),f=J_(p,0,-.93);
  blk(.94,1.12,.98,.2,S1,0,-.4,0,p,(x,y,z)=>[x*(.94+.06*ss(-.5,.4,y)),y,z*(.93+.05*ss(-.5,.4,y))]);
  if(bare){blk(.8,.56,.82,.17,sk,0,-.82,0,p);blk(.96,.1,.98,.04,S2,0,-.72,0,p);blk(.78,.86,.8,.17,sk,0,-.28,0,f)}
  else{ell(.41,.36,.42,S1,0,-.0,0,f);blk(.86,.74,.88,.17,S1,0,-.22,0,f);for(const y of[.02,-.13])seam([[-.36,y,.4],[0,y-.05,.455],[.36,y+.02,.4]],S2,f,.022);blk(.9,.17,.92,.06,fit=='zip'?0xf4f6fc:fit=='mayor'?fab(0xffffff):S2,0,-.6,0,f);blk(.74,.2,.76,.09,sk,0,-.72,0,f)}
  // Hand: Handflaeche, vier Finger, Daumen
  const h=group(f,0,-.72,0);blk(.6,.36,.7,.15,sk,0,-.17,0,h);for(let i=0;i<4;i++){const e=i==0?-.05:i==3?.0:.02,z=(i-1.5)*.163;const a=blk(.4,.26,.158,.072,sk,s*.05,-.37-e,z,h);a.rotation.z=-s*.12;const b=blk(.34,.22,.15,.07,sk,-s*.02,-.52-e,z,h);b.rotation.z=-s*.38}const th=blk(.24,.36,.19,.09,sk,-s*.2,-.27,.33,h);th.rotation.set(-.28,0,-s*.12);
  p.userData.f=f;p.userData.h=h;return p};
 const aL=arm(-1),aR=arm(1);
 // --- Beine mit Knie, Naht, Tasche, Umschlag, Turnschuh
 const dress=['mayor','cop','waiter'].includes(fit),shoe=o.shoe??(dress?0x17151c:[0xf4f4f8,0xe8323a,0x2a6cf0,0x22252e][no%4]);const shoeM=shiny(shoe,dress?.18:.42),soleM=M(dress?0x0c0b10:0xf6f6f2);
 const leg=s=>{const p=J_(body,s*.5,1.85),f=J_(p,0,-.86);
  blk(.93,1.12,.96,.16,P1,0,-.38,0,p,(x,y,z)=>[x*(.95+.05*ss(-.5,.4,y)),y,z*(.95+.03*ss(-.5,.4,y))]);
  if(!dress){seam([[s*.452,.1,.05],[s*.455,-.4,.05],[s*.44,-.9,.05]],stitch,p,.011);seam([[s*.44,-.02,.32],[s*.3,-.2,.47],[s*.1,.02,.49]],stitch,p,.011)}else seam([[0,.1,.485],[0,-.4,.48],[0,-.88,.46]],P2,p,.014);
  ell(.42,.34,.43,P1,0,0,0,f);blk(.87,.82,.9,.15,P1,0,-.3,0,f);for(const y of[.06,-.08])seam([[-.36,y,.41],[0,y-.06,.47],[.36,y,.41]],P2,f,.02);
  if(!dress){blk(.92,.17,.95,.055,fab(tn(pants,.09),'denim'),0,-.62,0,f)}else{seam([[0,0,.46],[0,-.4,.46],[0,-.68,.45]],P2,f,.014)}
  const q=group(f,0,-.99,0);// Schuh
  blk(.94,.13,1.42,.06,soleM,0,.05,.2,q,(x,y,z)=>[x*(1-.12*ss(.3,.75,z)),y+.03*ss(.45,.75,z),z]);if(!dress)blk(.955,.035,1.435,.017,shoe==0xf4f4f8?M(0xe8323a):shoeM,0,.075,.2,q,(x,y,z)=>[x*(1-.12*ss(.3,.75,z)),y+.03*ss(.45,.75,z),z]);
  blk(.88,.4,1.34,.17,shoeM,0,.28,.2,q,(x,y,z)=>[x*(1-.13*ss(.25,.7,z)),y>0?y*(1-.52*ss(-.05,.6,z)):y,z]);
  if(!dress){blk(.76,.17,.36,.08,soleM,0,.19,.7,q);for(let i=0;i<4;i++){const z=.24+i*.105,y=.475-i*.045;blk(.44-i*.02,.045,.05,.02,0xffffff,0,y,z,q)}blk(.4,.3,.1,.05,shoeM,0,.5,.16,q);blk(.26,.2,.05,.02,soleM,0,.4,-.47,q)}
  p.userData.f=f;return p};
 const lL=leg(-1),lR=leg(1);
 // --- Kopf
 const head=J_(body,0,4.72,0);{const hm=new THREE.Mesh(gk('head',()=>superGeo(.72,.79,.70,2.7)),sk);hm.castShadow=hm.receiveShadow=true;head.add(hm)}
 for(const s of[-1,1]){const e=ell(.09,.17,.13,sk,s*.735,-.02,-.02,head);ell(.04,.1,.075,skd,s*.8,-.02,.01,head)}
 ell(.078,.062,.07,sk,0,-.075,.705,head);
 const fid=o.id&&['hero','mayor'].includes(o.id)?o.id:'x'+no;const dark=new THREE.Color(skin).getHSL({}).l<.45;const css=c=>'#'+new THREE.Color(c).getHexString();
 const IR=[['#5a3216','#b87a3c'],['#2a5a9a','#7ac0f0'],['#2f6a3a','#8ac878'],['#4a2a14','#9a6030'],['#4a4f6a','#a0b0d0']][o.eye??(no*2%5)];
 FS[fid]={brow:css(new THREE.Color(hair).getHSL({}).l>.7?0xb8b8c4:tn(hair,-.02)),bw:o.fem?7:10,iris:IR[0],iris2:IR[1],lash:o.fem,dark,skin:css(skin),lip:dark?'#3a1410':o.fem?'#b03a4a':'#7a3024',wrink:o.old,freck:o.freck,stubble:o.stubble,...(o.face||{})};
 const FA=facesFor(fid);const fgeo=gk('facegeo',()=>{const q=new THREE.PlaneGeometry(1.12,1.12,24,24),p=q.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,.70*Math.pow(Math.max(1-Math.pow(Math.abs(x)/.72,2.7)-Math.pow(Math.abs(y)/.79,2.7),0),1/2.7)+.006)}q.computeVertexNormals();return q});const face=new THREE.Mesh(fgeo,FA.smile);face.userData.keep=1;head.add(face);
 const HD={hero:['sweep'],mayor:['wig']}[o.id]||o.style||['messy'];hair3(head,HD[0],o.id=='hero'?0x4a2c1a:hair,HD[1]);
 // --- Kleidung im Detail
 const F=.55,white=fab(0xfafbff),W3=0xffffff;
 const tie3=(c)=>{ext([[-.09,.1],[.09,.1],[.06,-.06],[-.06,-.06]],.05,fab(c,'satin'),0,3.86,F-.01,body);ext([[-.055,0],[.055,0],[.13,-.95],[0,-1.12],[-.13,-.95]],.04,fab(c,'satin'),0,3.8,F-.005,body)};
 const bow=(c,y=3.92)=>{for(const s of[-1,1])ext([[0,.05],[s*.27,.15],[s*.27,-.15],[0,-.05]],.07,fab(c,'satin'),0,y,F+.0,body,.03);blk(.13,.15,.13,.05,fab(tn(c,-.06),'satin'),0,y,F+.05,body)};
 const points=(c,w=.42)=>{for(const s of[-1,1])ext([[0,.14],[s*w,.2],[s*(w+.02),-.02],[s*.2,-.2]],.045,c,0,3.93,F-.03,body,.015);torus(.45,.075,c,0,4.03,0,body).rotation.x=Math.PI/2};
 const pocket=(x,y,w,h,c,p=body,flap=1)=>{blk(w,h,.05,.02,c,x,y,F-.005,p);if(flap){blk(w+.03,h*.32,.06,.02,c,x,y+h*.4,F+.012,p);btn(x,y+h*.36,F+.05,GOLDM(),p,.028)}};
 const belt=(c=0x3a2214,b=GOLDM())=>{blk(1.98,.17,1.06,.05,shiny(c,.4),0,2.1,0,body);ext([[-.17,-.12],[.17,-.12],[.17,.12],[-.17,.12]],.05,b,0,2.1,.53,body);blk(.2,.12,.05,.01,shiny(c,.4),0,2.1,.59,body);for(const x of[-.72,-.4,.4,.72])blk(.07,.24,.03,.012,P1,x,2.1,.545,body)};
 if(fit=='zip'){// Trainingsjacke mit Kapuze, Reissverschluss, Stern-Abzeichen
  const Y=fab(o.stripe||0xffb400,'cloth');ext([[-.3,.32],[.3,.32],[0,-.32]],.03,white,0,3.82,F-.05,body);
  torus(.55,.14,S1,0,4.03,-.06,body).rotation.x=Math.PI/2-.12;blk(1.05,.62,.34,.16,S1,0,3.78,-.62,body);blk(.8,.4,.3,.14,S2,0,3.92,-.6,body);
  blk(.06,1.5,.04,.01,STEEL(),0,2.86,F+.005,body);for(let i=0;i<20;i++)blk(.1,.028,.045,.01,STEEL(),0,2.16+i*.072,F+.01,body);blk(.08,.17,.05,.02,STEEL(),0,3.5,F+.045,body);
  for(const s of[-1,1]){tube([[s*.2,3.94,F-.02],[s*.23,3.7,F+.06],[s*.22,3.42,F+.05]],.026,W3,body);cyl(.036,.036,.1,STEEL(),s*.22,3.38,F+.05,body,10);{const m=blk(.055,.4,.05,.02,W3,s*.6,2.93,F-.035,body);m.rotation.z=-s*.42}}
  blk(2.02,.2,1.045,.06,Y,0,2.62,0,body);blk(1.94,.17,1.02,.05,S2,0,2.12,0,body);
  ext(star(.23),.05,GOLDM(),.55,3.42,F-.01,body,.02);
  for(const a of[aL,aR]){const s=a==aL?-1:1;blk(.97,.15,1.0,.05,Y,0,-.52,0,a);blk(.05,.42,.16,.02,W3,s*.47,-.12,0,a)}}
 if(fit=='mayor'){// Frack: Revers, Rueschen, Schaerpe, Orden, Epauletten
  ext([[-.42,.3],[.42,.3],[.1,-1.05],[-.1,-1.05]],.03,white,0,3.78,F-.045,body);for(let i=0;i<5;i++)for(const s of[-1,1])ell(.13-.012*i,.055,.05,white,s*.09,3.66-i*.17,F+.02,body);
  for(const s of[-1,1]){ext([[s*.3,.34],[s*.72,.3],[s*.78,-.02],[s*.6,-.06],[s*.64,-.2],[s*.1,-1.08],[s*.06,-.95]],.05,fab(tn(shirt,-.1),'satin'),0,3.74,F-.005,body);seam([[s*.7,4.0,F+.06],[s*.75,3.73,F+.07],[s*.6,3.55,F+.07],[s*.12,2.68,F+.07]],GOLDM(),body,.018)}
  torus(.47,.09,white,0,4.03,0,body).rotation.x=Math.PI/2;bow(0xe8222e,3.98);
  {const sa=new THREE.Group();body.add(sa);const R=fab(0xffc020,'satin');const m=blk(2.35,.25,.045,.015,R,0,0,0,sa);sa.position.set(0,3.15,F+.055);sa.rotation.z=-.62;for(const y of[-.1,.1])blk(2.35,.03,.055,.01,0xe8222e,0,y,.0,sa);}
  for(const[x,y,c]of[[.62,3.12,0xe8222e],[.4,2.92,0x2a6cf0]]){blk(.12,.2,.04,.01,fab(c,'satin'),x,y+.17,F+.07,body);ext(star(.13,.55,6),.04,GOLDM(),x,y,F+.06,body,.012);ell(.045,.045,.03,shiny(c,.15),x,y,F+.125,body)}
  for(const s of[-1,1])for(const y of[2.62,2.4])btn(s*.3,y,F+.03,GOLDM(),body,.065);
  for(const a of[aL,aR]){blk(1.04,.12,1.06,.05,GOLDM(),0,.17,0,a);for(let i=0;i<8;i++)for(const z of[-1,1])cap(.035,.16,GOLDM(),-.44+i*.125,.04,z*.5,a);const s=a==aL?-1:1;for(let i=0;i<8;i++)cap(.035,.16,GOLDM(),s*.5,.04,-.42+i*.12,a);const f=a.userData.f;blk(.95,.09,.97,.03,GOLDM(),0,-.42,0,f);for(const y of[-.2,-.05])btn(s*.0,y,.47,GOLDM(),f,.05)}
  belt(0x17151c);for(const s of[-1,1])blk(.8,1.0,.1,.05,S1,s*.48,1.62,-.56,body)}
 if(fit=='tee'){torus(.47,.07,S2,0,4.02,0,body).rotation.x=Math.PI/2-.06;seam([[-.95,2.12,F-.05],[0,2.1,F-.03],[.95,2.12,F-.05]],S2,body,.022);
  const c=[0xffd21c,0xffffff,0x20232e][no%3],E=fab(c==shirt?0x20232e:(new THREE.Color(shirt).getHSL({}).l>.8?0xe8323a:c));const k3=o.print??no%3;if(k3==0)ext(star(.38,.5),.02,E,0,3.2,F+.005,body,.015);else if(k3==1){}else{torus(.27,.06,E,0,3.2,F+.03,body);ell(.12,.12,.04,E,0,3.2,F+.03,body)}belt()}
 if(fit=='hoodie'){torus(.55,.15,S1,0,4.02,-.05,body).rotation.x=Math.PI/2-.12;blk(1.05,.62,.34,.16,S1,0,3.76,-.62,body);blk(.8,.42,.3,.14,S2,0,3.9,-.6,body);for(const s of[-1,1]){tube([[s*.2,3.9,F],[s*.24,3.66,F+.07],[s*.22,3.36,F+.06]],.028,W3,body);cyl(.038,.038,.1,STEEL(),s*.22,3.32,F+.06,body,10)}
  ext([[-.55,-.3],[.55,-.3],[.55,-.08],[.36,.22],[-.36,.22],[-.55,-.08]],.05,S1,0,2.68,F-.02,body,.025);seam([[-.56,2.6,F+.055],[-.37,2.9,F+.055],[.37,2.9,F+.055],[.56,2.6,F+.055]],S2,body,.018);blk(1.96,.2,1.04,.07,S2,0,2.14,0,body);for(let i=0;i<22;i++)blk(.03,.17,.02,.008,S1,-.86+i*.082,2.14,.516,body)}
 if(fit=='knit'){torus(.47,.11,S2,0,4.02,0,body).rotation.x=Math.PI/2;blk(1.97,.22,1.05,.07,S2,0,2.14,0,body);for(let i=0;i<22;i++)blk(.035,.2,.02,.01,S1,-.86+i*.082,2.14,.53,body);const E=fab(ltS==shirt?0xffffff:0xfff2d8,'knit');for(let r=0;r<2;r++)for(let i=0;i<9;i++){const e=ext([[0,.1],[.09,0],[0,-.1],[-.09,0]],.015,E,-.82+i*.205,3.3-r*.24,F-.01-.035*Math.abs(i-4)/4,body,.01)}}
 if(fit=='cardi'){ext([[-.36,.3],[.36,.3],[.06,-.75],[-.06,-.75]],.03,white,0,3.8,F-.045,body);for(const s of[-1,1]){tube([[s*.42,4.02,F-.12],[s*.36,3.75,F+.02],[s*.1,3.0,F+.035],[s*.07,2.1,F+.02]],.055,S2,body);pocket(s*.58,2.5,.46,.36,S1,body,0);blk(.48,.08,.07,.03,S2,s*.58,2.7,F+.005,body)}for(const y of[2.24,2.5,2.76,3.02])btn(.0,y,F+.075,shiny(0xfff2d8,.2),body,.055);points(white,.36);
  if(o.pearls)for(let i=0;i<13;i++){const a=(i/12-.5)*2.5;ell(.052,.052,.052,shiny(0xfff6ea,.12),Math.sin(a)*.44,3.86-Math.cos(a)*.17,F-.02+Math.cos(a)*.05-.05*Math.abs(a),body)}}
 if(fit=='jacket'){ext([[-.4,.3],[.4,.3],[.3,-1.6],[-.3,-1.6]],.02,white,0,3.75,F-.03,body);for(const s of[-1,1]){tube([[s*.36,3.95,F],[s*.32,3.2,F+.03],[s*.32,2.12,F-.01]],.035,S2,body);ext([[s*.1,.2],[s*.56,.22],[s*.62,-.08],[s*.34,-.24]],.05,S1,0,3.9,F-.01,body,.02);pocket(s*.63,3.22,.42,.36,S1);seam([[s*.33,3.5,F+.02],[s*.95,3.5,F-.05]],M(0xf0b060),body,.012);seam([[s*.75,2.95,F],[s*.55,2.15,F]],M(0xf0b060),body,.012);for(const y of[2.3,2.6,2.9])btn(s*.33+(s<0?.0:.0),y,F+.05,shiny(0xd8903a,.3,.3),body,.035)}torus(.47,.08,S1,0,4.03,-.02,body).rotation.x=Math.PI/2;belt()}
 if(fit=='plaid'){points(S1);blk(.17,1.75,.05,.015,S1,0,3.0,F+.01,body);for(let i=0;i<6;i++)btn(0,2.24+i*.3,F+.05,0xffffff,body,.042);pocket(.58,3.3,.44,.42,S2);belt();}
 if(fit=='cop'){points(S2);tie3(0x0c1230);blk(.05,.05,.04,.01,GOLDM(),0,3.3,F+.05,body);pocket(-.6,3.26,.5,.46,S1);pocket(.6,3.14,.5,.42,S1);
  ext([[0,.24],[.1,.17],[.21,.2],[.2,-.04],[0,-.24],[-.2,-.04],[-.21,.2],[-.1,.17]],.05,GOLDM(),.6,3.62,F-.0,body,.02);ext(star(.1),.03,STEEL(),.6,3.63,F+.06,body,.008);blk(.42,.12,.04,.02,GOLDM(),-.6,3.64,F+.01,body);
  for(const s of[-1,1]){blk(.62,.06,.4,.03,S2,s*.72,4.02,0,body);for(const x of[.55,.75])blk(.06,.08,.34,.02,GOLDM(),s*x,4.03,0,body)}
  blk(.24,.36,.14,.04,0x15151c,-.86,3.86,.5,body);tube([[-.86,3.68,.55],[-.98,3.2,.5],[-.92,2.3,.52]],.028,0x15151c,body);
  belt(0x111118,GOLDM());for(const[x,w]of[[-.7,.3],[.68,.34]]){blk(w,.32,.16,.05,shiny(0x15151c,.4),x,2.02,.56,body);btn(x,2.0,.66,STEEL(),body,.03)}blk(.22,.7,.2,.06,shiny(0x15151c,.4),1.03,1.95,0,body);
  for(const a of[aL,aR]){const s=a==aL?-1:1;ext([[0,.2],[.17,.12],[.15,-.12],[0,-.22],[-.15,-.12],[-.17,.12]],.02,GOLDM(),0,0,0,a,.012).rotation.set(0,s*Math.PI/2,0);const e=a.children[a.children.length-1];e.position.set(s*.475,-.12,0)}}
 if(fit=='waiter'){const V1=fab(0x23212c,'satin');points(white);bow(0x15151c);for(const s of[-1,1])ext([[s*.22,.55],[s*.99,.5],[s*.99,-1.15],[s*.0,-1.15],[s*.0,-.35]],.045,V1,0,3.5,F-.045,body,.015);blk(2.03,1.62,.3,.08,V1,0,3.15,-.4,body);for(const y of[2.45,2.72,2.99])btn(.05,y,F+.05,GOLDM(),body,.05);
  ext([[-.95,.0],[.95,.0],[.92,-1.0],[.8,-1.12],[-.8,-1.12],[-.92,-1.0]],.05,fab(0xe8222e),0,2.24,F+.03,body,.02);blk(1.96,.16,1.12,.05,fab(0xb8141e),0,2.24,.02,body);ext([[-.4,.2],[.4,.2],[.36,-.22],[-.36,-.22]],.03,fab(0xc81824),0,1.68,F+.09,body,.015);blk(.05,.4,.05,.015,0xffffff,.16,1.92,F+.12,body);blk(.3,.62,.08,.04,white,-.82,1.95,F+.1,body)}
 if(o.skirt){const Q=fab(pants,'cloth');blk(2.02,1.02,1.12,.12,Q,0,1.62,0,body,(x,y,z)=>{const k=ss(.5,-.5,y);const w=1+.13*k;return[x*w+.03*k*Math.sin(z*14),y,z*w+.035*k*Math.sin(x*13)]});blk(2.32,.07,1.32,.03,fab(0xffffff),0,1.15,0,body)}
 if(o.flower){for(let i=0;i<6;i++){const a=i/6*6.283;ell(.1,.1,.05,shiny(0xffd21c,.4),.62+Math.cos(a)*.12,3.5+Math.sin(a)*.12,F+.02,body)}ell(.08,.08,.06,0xff7a1c,.62,3.5,F+.05,body)}
 if(o.glasses){const G=shiny(o.glasses,.2);for(const s of[-1,1]){torus(.225,.032,G,s*.215,.085,.755,head);tube([[s*.44,.1,.73],[s*.66,.12,.55],[s*.77,.08,.05]],.026,G,head);const l=new THREE.Mesh(gk('lens',()=>new THREE.CircleGeometry(.215,28)),LENS);l.position.set(s*.215,.085,.75);l.userData.keep=1;head.add(l)}tube([[-.03,.12,.765],[0,.14,.78],[.03,.12,.765]],.026,G,head)}
 if(o.ears)for(const s of[-1,1])ell(.055,.055,.055,shiny(0xfff6ea,.12),s*.79,-.2,.02,head);
 if(o.id=='hero'||o.watch){const f=aL.userData.f;blk(.8,.1,.82,.04,0x15151c,0,-.71,0,f);blk(.06,.2,.24,.03,shiny(0x20c8ff,.15),-.41,-.71,0,f)}
 for(const p of[aL,aR,lL,lR]){bake(p.userData.f);bake(p)}bake(head);bake(body);
 // Angehaengtes (Handy, Hammer) sitzt in der Hand und geht mit dem Unterarm mit
 for(const p of[aL,aR]){const f=p.userData.f,ad=p.add.bind(p);p.add=(...os)=>{for(const q of os){q.position.y+=.93;f.add(q)}return p}}
 const bend=()=>{for(const p of[aL,aR]){const r=p.rotation.x,f=p.userData.f;f.rotation.x=r<-2?-.2:r<-.6?-.18:r>.25?-.35:-.22-Math.max(0,-r)*.5}for(const p of[lL,lR]){const r=p.rotation.x;p.userData.f.rotation.x=r<-1.2?1.4:r>0?.1+r*.95:Math.max(0,-r)*.28}};
 const a={g,body,head,face,nose:null,aL,aR,lL,lR,
  set(f){face.material=FA[f]},
  pose(al=0,ar=0,ll=0,lr=0,spread=0){aL.rotation.set(al,0,-spread);aR.rotation.set(ar,0,spread);lL.rotation.set(ll,0,-spread*.15);lR.rotation.set(lr,0,spread*.15);bend()},
  flail(t,ph=0,s=1){a.pose(Math.sin(t*5+ph)*.7*s-.4,Math.sin(t*5.6+ph+2)*.7*s-.4,Math.sin(t*4+ph)*.5*s,Math.sin(t*4.4+ph+3)*.5*s,1.5+Math.sin(t*3+ph)*.5*s)},
  rest(){a.pose();body.rotation.set(0,0,0);head.rotation.set(0,0,0)}};a.pose();
 return a}
const LENS=new THREE.MeshBasicMaterial({color:0xbfe6ff,transparent:true,opacity:.16,depthWrite:false});
function copHat(head){const B=fab(0x16309a,'cloth'),K=shiny(0x0c1230,.22);cyl(.8,.77,.24,fab(0x0c1a5a),0,.68,0,head,40);const t=cyl(1.02,.83,.32,B,0,.94,0,head,40);ell(1.02,.14,1.02,B,0,1.09,0,head);torus(1.02,.03,GOLDM(),0,1.09,0,head).rotation.x=Math.PI/2;torus(.8,.028,GOLDM(),0,.78,0,head).rotation.x=Math.PI/2;
 const v=blk(1.36,.07,.62,.03,K,0,.56,.86,head,(x,y,z)=>[x*(1-.28*ss(0,.31,z)),y-.16*ss(-.1,.31,z)-.12*x*x,z]);ext([[0,.2],[.08,.13],[.18,.16],[.17,-.04],[0,-.2],[-.17,-.04],[-.18,.16],[-.08,.13]],.04,GOLDM(),0,.93,.93,head,.015)}

function crown3(){const g=new THREE.Group(),Gm=GOLDM();cyl(.6,.56,.26,Gm,0,-.02,0,g,40);torus(.585,.05,Gm,0,-.14,0,g).rotation.x=Math.PI/2;torus(.61,.04,Gm,0,.1,0,g).rotation.x=Math.PI/2;for(let i=0;i<18;i++){const a=i/18*6.283;ell(.11,.1,.1,fab(0xffffff,'knit'),Math.sin(a)*.58,-.18,Math.cos(a)*.58,g)}
 for(let i=0;i<8;i++){const a=i/8*6.283;const m=ext([[-.2,0],[.2,0],[.07,.3],[0,.46],[-.07,.3]],.05,Gm,Math.sin(a)*.57,.08,Math.cos(a)*.57,g,.02);m.rotation.y=a;ell(.07,.07,.07,shiny(0xfff6ea,.12),Math.sin(a)*.6,.6,Math.cos(a)*.6,g);ell(.085,.1,.05,shiny([0xe8102a,0x1a6cff,0x12b050][i%3],.08),Math.sin(a)*.62,-.02,Math.cos(a)*.62,g).rotation.y=a}
 ell(.5,.34,.5,fab(0xb8102a,'satin'),0,.08,0,g);bake(g);return g}
