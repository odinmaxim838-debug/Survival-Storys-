// ---------- Haare v3: einzelne Straehnen mit Rillen, Ansatz dunkel, Licht auf den Laengen ----------
const HA=.72,HB=.79,HC=.70,HN=2.7;
const hsurf=(x,y,z,lift=0)=>{const l=Math.hypot(x,y,z)||1;x/=l;y/=l;z/=l;const k=Math.pow(Math.pow(Math.abs(x),HN)+Math.pow(Math.abs(y),HN)+Math.pow(Math.abs(z),HN),1/HN);let p=[x/k*HA,y/k*HB,z/k*HC];if(lift){const n=hnorm(p);p=[p[0]+n[0]*lift,p[1]+n[1]*lift,p[2]+n[2]*lift]}return p};
const hnorm=p=>{const f=(v,a)=>Math.sign(v)*Math.pow(Math.abs(v/a),HN-1)/a;const n=[f(p[0],HA),f(p[1],HB),f(p[2],HC)];const l=Math.hypot(...n)||1;return n.map(v=>v/l)};
const az=(a,y,lift=0)=>{// Punkt auf dem Kopf: Winkel a (0 = vorne, + = seine linke/rechte Bildseite), Hoehe y
 let lo=0,hi=Math.PI;for(let i=0;i<22;i++){const m=(lo+hi)/2;if(hsurf(Math.sin(m)*Math.sin(a),Math.cos(m),Math.sin(m)*Math.cos(a))[1]>y)lo=m;else hi=m}return hsurf(Math.sin(lo)*Math.sin(a),Math.cos(lo),Math.sin(lo)*Math.cos(a),lift)};
class Hair{constructor(c){this.c=new THREE.Color(c);const h={};this.c.getHSL(h);this.li=h.l;this.p=[];this.n=[];this.k=[];this.i=[];this.q=0}
 tone(d){const c=this.c.clone();c.offsetHSL(0,0,d);return c}
 // Straehne: Punkte, Breite w, Dicke h; Querschnitt mit Rillen, zur Spitze schmaler
 lock(pts,w=.16,h=.07,o={}){const seg=o.seg||14,R=12,cur=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)));const base=this.p.length/3,q=this.q++;const d=(pr(q,11)-.5)*.055*(this.li>.6?1.3:1)+(o.dl||0);
  const root=this.tone(d-.055-.05*this.li),mid=this.tone(d+.02),hi=this.tone(d+.075+.03*this.li),tip=this.tone(d+.015);const T=new THREE.Vector3(),N=new THREE.Vector3(),B=new THREE.Vector3(),P=new THREE.Vector3(),c=new THREE.Color();
  const tw=o.tw||0,end=o.end??.06,st=o.st??.62;
  for(let i=0;i<=seg;i++){const t=i/seg;cur.getPoint(t,P);cur.getTangent(t,T);const g=o.nrm?o.nrm:hnorm([P.x,P.y,P.z]);N.set(g[0],g[1],g[2]);N.addScaledVector(T,-N.dot(T));if(N.lengthSq()<1e-5)N.set(0,0,1);N.normalize();if(tw)N.applyAxisAngle(T,tw*(t-.2));B.crossVectors(T,N).normalize();
   const f=t<.3?st+(1-st)*Math.sin(t/.3*1.5708):end+(1-end)*Math.pow(Math.max(0,Math.cos((t-.3)/.7*1.5708)),o.pw||.8);
   for(let j=0;j<R;j++){const a=j/R*6.28318,gr=1+.17*(j%2?1:-1)*(Math.sin(a)>-.3?1:0);const cx=Math.cos(a)*w*f*(1+.03*(j%2)),cy=Math.sin(a)*h*(.45+.55*f)*gr;
    this.p.push(P.x+B.x*cx+N.x*cy,P.y+B.y*cx+N.y*cy,P.z+B.z*cx+N.z*cy);
    const s=Math.min(1,t/.35),gl=Math.exp(-Math.pow((t-.42)/.17,2));c.copy(root).lerp(mid,s).lerp(hi,gl*.8);if(t>.7)c.lerp(tip,(t-.7)/.3);if(j%2==0)c.multiplyScalar(.86);this.k.push(c.r,c.g,c.b)}}
  for(let i=0;i<seg;i++)for(let j=0;j<R;j++){const a=base+i*R+j,b=base+i*R+(j+1)%R;this.i.push(a,a+R,b,b,a+R,b+R)}
  for(const[s,f]of[[0,1],[seg,0]]){const o0=base+s*R;for(let j=1;j<R-1;j++)f?this.i.push(o0,o0+j,o0+j+1):this.i.push(o0,o0+j+1,o0+j)}}
 // Kopfhaut-Kappe unter den Straehnen, damit nie Haut durchscheint
 shell(line,T=.045,dl=-.015){const NU=72,NV=18,base=this.p.length/3,c=this.tone(dl);for(let i=0;i<=NU;i++){const th=-Math.PI+i/NU*6.28318,yl=line(th);let lo=0,hi=Math.PI;for(let k=0;k<22;k++){const m=(lo+hi)/2;if(hsurf(Math.sin(m)*Math.sin(th),Math.cos(m),Math.sin(m)*Math.cos(th))[1]>yl)lo=m;else hi=m}
   for(let j=0;j<=NV;j++){const t=j/NV,m=lo*t,e=t>.93?(1-t)/.07:1;const p=hsurf(Math.sin(m)*Math.sin(th),Math.cos(m),Math.sin(m)*Math.cos(th),T*e+.002+.008*Math.sin(th*60)*e);this.p.push(...p);const s=1+.1*Math.sin(th*60);this.k.push(c.r*s,c.g*s,c.b*s)}}
  for(let i=0;i<NU;i++)for(let j=0;j<NV;j++){const a=base+i*(NV+1)+j,b=a+NV+1;this.i.push(a,a+1,b,b,a+1,b+1)}}
 done(head){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(this.k,3));g.setIndex(this.i);g.computeVertexNormals();
  const m=new THREE.Mesh(g,HAIRM);m.castShadow=m.receiveShadow=true;head.add(m);return m}}
const HAIRM=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.5,metalness:0,side:THREE.DoubleSide});
const J=(q,k,s)=>(pr(q*1.7+3,k)-.5)*s;
const ss=(a,b,x)=>{const t=Math.min(Math.max((x-a)/(b-a),0),1);return t*t*(3-2*t)};
// Haaransatz: Stirn f, Schlaefe s, Kotelette k, Nacken n
const hline=(f=.46,s=.3,k=-.05,n=-.36)=>th=>{const a=Math.abs(th);let y=mix(f,f-.02,ss(0,.6,a));y=mix(y,s,ss(.62,.98,a));y=mix(y,k,ss(1.08,1.24,a));y=mix(y,.2,ss(1.36,1.5,a));return mix(y,n,ss(1.75,2.2,a))};
const HS={
 // Held: Seitenscheitel, Tolle nach vorn gekaemmt
 sweep(H){H.shell(hline(.47,.3,-.02));const X=-.3;
  for(let r=0;r<9;r++){const z=.5-r*.125;H.lock([hsurf(X+.02,.8,z,.05),hsurf(X+.3,.95,z+J(r,1,.05),.13),hsurf(.62,.62,z-.05,.13),hsurf(.95,.12+J(r,2,.12),z*.9-.12,.07)],.15,.075,{dl:(r%3-1)*.015})}
  for(let r=0;r<9;r++){const z=.46-r*.12;H.lock([hsurf(X-.02,.8,z,.05),hsurf(-.56,.62,z-.03,.1),hsurf(-.8,.3,z*.95-.08,.075),hsurf(-.95,-.02+J(r,3,.12),z*.9-.14,.045)],.13,.06)}
  for(let i=0;i<8;i++){const u=i/7,x0=-.3+u*.34;H.lock([hsurf(x0,.86,.34-u*.1,.06),[x0+.12,.98+.1*Math.sin(u*2.6),.5],[mix(-.12,.5,u)+.12,.92-.06*u,.68-u*.05],[mix(.0,.68,u)+.06,.58-u*.16+J(i,4,.06),.76-u*.13]],.13,.075,{dl:.012*(i%3)})}
  for(let i=0;i<7;i++){const u=i/6;H.lock([hsurf(-.31,.86,.42-u*.1,.05),[-.38-u*.12,.86,.66-u*.12],[-.42-u*.24,.68,.76-u*.2],[-.44-u*.3,.42-u*.1,.74-u*.26]],.1,.055,{end:.12})}
  for(let i=0;i<5;i++){const u=i/4;H.lock([[-.34+u*.06,.84,.26],[-.33+u*.16,.9-.02*u,.56],[-.32+u*.24,.72,.79],[-.3+u*.32,.46-u*.02,.77]],.1,.06,{end:.15})}
  for(let i=0;i<8;i++){const u=i/7;H.lock([[-.26+u*.7,.74,.62-u*.06],[-.22+u*.8,.68-u*.03,.74-u*.08],[-.12+u*.84,.5-u*.05,.77-u*.16],[-.02+u*.8,.43-u*.1,.74-u*.18]],.09,.045,{end:.15,dl:-.01})}
  for(let i=0;i<15;i++){const a=2.05+i*.155;H.lock([hsurf(J(i,5,.4),.9,-.3,.05),az(a,.5,.1),az(a,.1,.085),az(a+J(i,6,.1),-.3+J(i,7,.1),.04)],.13,.06)}
  for(let i=0;i<4;i++)H.lock([[.02+i*.05,.82,-.18],[.0+i*.09,.95+i*.012,-.24],[-.04+i*.13,1.0,-.33+i*.02]],.05,.035,{end:.03})},
 // zerzaust, alle Richtungen ab Wirbel
 messy(H){H.shell(hline(.47,.3,-.04));
  for(const[y,n,l,w,k]of[[.02,16,.16,.14,0],[.28,16,.2,.15,1],[.52,14,.24,.15,2]])for(let i=0;i<n;i++){const a=i/n*6.283+k*.2;const f=Math.abs(((a+3.1416)%6.283)-3.1416);if(f<.85)continue;const a2=a+J(i+k*20,1,.4);H.lock([az(a,Math.min(.74,y+.5),.05),az(a,y+.24,.12),az(a2,y,l*.8),az(a2+J(i,3,.3),y-.16+J(i+k*9,2,.1),l+.03)],w,.07)}
  for(let i=0;i<13;i++){const u=i/12-.5;H.lock([[u*.7,.8,.1],[u*1.0+.05,.98+J(i,4,.08),.42],[u*1.2+.1,.76,.72-Math.abs(u)*.2],[u*1.34+.12+J(i,5,.1),.44+J(i,6,.1),.78-Math.abs(u)*.34]],.12,.07,{dl:.01*(i%3)})}
  for(let i=0;i<16;i++){const a=i/16*6.283,r=.25+.12*(i%2);H.lock([[Math.sin(a)*r*.5,.8,Math.cos(a)*r*.5-.05],[Math.sin(a)*r,.98,Math.cos(a)*r],[Math.sin(a+.3)*r*1.7,1.04+J(i,7,.12),Math.cos(a+.3)*r*1.6]],.1,.06,{end:.03})}},
 // kurz geschnitten, nach vorn gekaemmt (Uniform)
 crop(H,o={}){H.shell(hline(.5,.34,-.02),.05);
  if(!o.cap){for(let r=0;r<7;r++)for(let i=0;i<9;i++){const x=(i-4)*.15+J(i+r*9,1,.05),z=-.6+r*.17,e=1-Math.abs(x)*.3;H.lock([hsurf(x,.86*e,z,.04),[x*1.02,.9*e+.02,z+.14],[x*1.04+J(i+r*9,2,.05),.97*e,z+.26],[x*1.05+J(i+r*9,3,.06),1.0*e+J(i+r*9,4,.05),z+.32]],.1,.065,{seg:8,end:.25,dl:.012*(r%2)})}
   for(let i=0;i<12;i++){const u=i/11-.5;H.lock([az(u*1.75,.45-Math.abs(u)*.08,.02),az(u*1.75,.58-Math.abs(u)*.08,.1),[u*1.22,.86-Math.abs(u)*.18,.72-Math.abs(u)*.26],[u*1.2+J(i,5,.05),1.02-Math.abs(u)*.26,.62-Math.abs(u)*.26]],.095,.06,{seg:10,end:.3})}}
  for(let r=0;r<4;r++)for(let i=0;i<26;i++){const a=1.02+i*.17;if(a>5.27)break;const y0=(o.cap?.44:.56)-r*.17;const bk=Math.abs(a-3.14)<1.2;if(!bk&&y0<.1&&Math.abs(Math.abs(a-3.14)-1.86)>.2)continue;H.lock([az(a,y0,.05),az(a,y0-.12,.065),az(a+J(i+r*30,3,.05),y0-.27,.04)],.085,.035,{seg:6,end:.3})}},
 // Locken
 curls(H){H.shell(hline(.48,.32,-.02),.12);let q=0;const N=330;for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996,x=r*Math.sin(a),z=r*Math.cos(a);const p=hsurf(x,y,z,.16);const th=Math.atan2(p[0],p[2]);if(p[1]<hline(.52,.36,.02,-.3)(th)+.02)continue;q++;const n=hnorm(p),t1=new THREE.Vector3(-n[2],0,n[0]).normalize(),N1=new THREE.Vector3(...n),t2=new THREE.Vector3().crossVectors(N1,t1);const R=.095+J(i,1,.03),pts=[];const ph=pr(i,2)*6.28;for(let k=0;k<=9;k++){const b=ph+k*.95,rr=R*(1-k*.05),L=k*.022-.05;pts.push([0,1,2].map(e=>p[e]+t1.getComponent(e)*Math.cos(b)*rr+t2.getComponent(e)*Math.sin(b)*rr+n[e]*L))}H.lock(pts,.048,.045,{seg:20,end:.4,st:.8})}},
 // schulterlang mit Mittelscheitel / Pony
 long(H,o={}){const bot=o.bot??-1.35,X=o.part??-.12;H.shell(hline(.5,.34,-.2,-.5));
  for(const s of[-1,1])for(let r=0;r<11;r++){const u=r/10,z=.44-u*.95;const w=1+pr(r,s+5)*.1;const flip=o.flip||0;H.lock([hsurf(X+s*.03,.85,z,.05),hsurf(s*.62,.7,z*.95,.12),[s*(.84*w),.12,z*.86-.06],[s*(.87*w+.02),-.55,z*.7-.1],[s*(.82*w+flip*.12),mix(-.9,bot,.45+u*.55)+J(r,s+2,.12),z*.62-.12+flip*.05]],.15,.075,{seg:20,dl:.012*(r%3-1),pw:.6})}
  for(let i=0;i<15;i++){const u=i/14-.5;H.lock([[u*.5,.82,-.3],[u*1.15,.55,-.76],[u*1.45,-.2,-.86],[u*1.4,-.8,-.84],[u*1.25+J(i,3,.1),bot-.12+J(i,4,.18),-.72]],.15,.08,{seg:20,nrm:[u*.6,.1,-1]})}
  if(o.bangs)for(let i=0;i<11;i++){const u=i/10-.5;H.lock([[u*.6,.84,.2],[u*.95,.9,.56],[u*1.2,.68,.79-Math.abs(u)*.24],[u*1.26,.37+Math.abs(u)*.05+J(i,5,.04),.77-Math.abs(u)*.3]],.1,.05,{pw:.5,end:.2})}
  else for(const s of[-1,1])for(let i=0;i<5;i++)H.lock([hsurf(X+s*.02,.84,.5,.05),[X+s*(.28+i*.05),.82,.72-i*.03],[s*(.6+i*.05),.45,.68-i*.05],[s*(.76+i*.04),-.1,.5-i*.03],[s*(.8+i*.03),-.62-i*.1,.44]],.1,.055,{seg:18})},
 // zurueckgekaemmt mit Dutt oder Zopf
 back(H,o={}){H.shell(hline(.49,.36,0,-.36));const Q=o.pony?[0,.42,-.86]:[0,.86,-.5];
  for(let i=0;i<34;i++){const a=-Math.PI+(i+.5)/34*6.283,yl=hline(.5,.38,.04,-.32)(a);const p0=az(a,yl+.01,.02),p1=az(a,yl+.1,.085);const m=hsurf(p0[0]*.55+Q[0]*.45,p0[1]*.45+Q[1]*.6+.12,p0[2]*.5+Q[2]*.5,.11);H.lock([p0,p1,m,Q],.12,.06,{seg:14,end:.45,st:.7,dl:.012*(i%3-1)})}
  if(o.pony){for(let i=0;i<16;i++){const b=i/16*6.283,r=.13;H.lock([[Math.cos(b)*.07,.42+Math.sin(b)*.07,-.84],[Math.cos(b)*r*1.5,.5+Math.sin(b)*r,-1.15],[Math.cos(b)*r*1.9,-.1+Math.sin(b)*r,-1.32+Math.sin(b)*.1],[Math.cos(b)*r*1.6+J(i,2,.1),-1.0+J(i,1,.25),-1.12]],.13,.09,{seg:20,nrm:[Math.cos(b),.1,Math.sin(b)-.4]})}}
  else for(let k=0;k<3;k++)for(let i=0;i<7;i++){const b0=i/7*6.283+k*.4,pts=[];for(let e=0;e<=7;e++){const b=b0+e*.26,l=-.9+e*.27+k*.0,r=.36*Math.cos(l*.95);pts.push([Q[0]+Math.sin(b)*r*(1-k*.02),Q[1]+.2+Math.sin(l)*.33,Q[2]-.02+Math.cos(b)*r])}if(k==0)H.lock(pts,.13,.075,{seg:14,st:.8,end:.3,nrm:[Math.sin(b0+.9),.25,Math.cos(b0+.9)]})}
  if(o.wisp)for(const s of[-1,1])for(let i=0;i<2;i++)H.lock([az(s*(1.0+i*.12),.36,.05),[s*(.8+i*.03),.15,.42-i*.1],[s*(.76+i*.05),-.12,.46-i*.1],[s*(.84+i*.03),-.36-i*.08,.42-i*.1]],.045,.035,{seg:14})},
 // Buergermeister: Peruecke mit Rollen
 wig(H){H.shell(hline(.5,.3,-.3,-.5),.09,-.02);
  for(let i=0;i<17;i++){const u=i/16-.5;H.lock([az(u*2.1,.5-Math.abs(u)*.24,.05),[u*1.35,.93-Math.abs(u)*.2,.55-Math.abs(u)*.35],[u*1.2,1.02-Math.abs(u)*.12,.05],[u*1.1,.72,-.62],[u*.9,.1,-.86]],.12,.095,{seg:18,end:.3,dl:.01*(i%2)})}
  for(let i=0;i<13;i++){const u=i/12-.5;H.lock([[u*1.2,.35,-.76],[u*1.3,-.2,-.82],[u*.9,-.62,-.78],[u*.25,-.85,-.72]],.13,.07,{nrm:[u,.1,-1]})}
  for(const s of[-1,1])for(let k=0;k<4;k++){const y=.34-k*.27,cx=s*(.87-(k==0?.03:0)),r0=.165-k*.006;for(let q=0;q<9;q++){const pts=[],b0=q/9*6.283;for(let e=0;e<=6;e++){const b=b0+e*.32;pts.push([cx+Math.cos(b)*r0,y+Math.sin(b)*r0,.36-e*.12-k*.03])}H.lock(pts,.07,.045,{seg:9,st:.85,end:.55,nrm:[Math.cos(b0+.9),Math.sin(b0+.9),.0]})}
   const sp=[];for(let e=0;e<=22;e++){const b=e*.62,r=r0*1.02*(1-e/24);sp.push([cx+Math.cos(b)*r*s,y+Math.sin(b)*r,.37-k*.03+e*.0022])}H.lock(sp,.03,.035,{seg:44,st:.9,end:.5,nrm:[0,0,1]})}}
};
function hair3(head,style,c,o){const H=new Hair(c);HS[style](H,o);return H.done(head)}
